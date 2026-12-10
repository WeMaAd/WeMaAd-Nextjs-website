import {
  SITE_SAFE,
  allowedOrigin,
  checkRateLimit,
  clinicSystemPrompt,
  hashIp,
  loadKnowledge,
  normalizeMessages,
  scopeSystemPrompt,
  screenOutput,
  siteSystemPrompt,
  toGeminiContents,
  tutorSystemPrompt,
} from "../lib/guard.js";
import { streamWithFallback } from "../lib/gemini.js";

const knowledge = loadKnowledge();

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded.length) {
    return forwarded.split(",")[0].trim();
  }
  return req.socket?.remoteAddress || "unknown";
}

function logCount(fields) {
  console.log(JSON.stringify({ scope: "assistant", ...fields }));
}

function applyCors(req, res) {
  const origin = req.headers.origin;
  if (origin && allowedOrigin(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }
  res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  res.setHeader("Access-Control-Max-Age", "86400");
}

export default async function handler(req, res) {
  applyCors(req, res);
  if (req.method === "OPTIONS") {
    res.status(204).end();
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "method" });
    return;
  }
  const origin = req.headers.origin;
  if (origin && !allowedOrigin(origin)) {
    logCount({ event: "cors", blocked: 1 });
    res.status(403).json({ error: "origin" });
    return;
  }

  const requested = req.body?.mode;
  const mode = ["clinic", "tutor", "scope"].includes(requested) ? requested : "site";
  const parsed = normalizeMessages(req.body?.messages);
  if (parsed.error) {
    logCount({ event: "reject", mode, inChars: 0 });
    res.status(400).json({ error: "input", message: parsed.error });
    return;
  }

  const limit = checkRateLimit(hashIp(clientIp(req)));
  if (limit) {
    logCount({ event: "limit", mode, limit, turns: parsed.messages.length });
    res.status(429).json({
      error: "limit",
      message: "The assistant is busy. Book a 30-minute call or email hello@wemaad.net.",
    });
    return;
  }

  const system =
    mode === "clinic"
      ? clinicSystemPrompt()
      : mode === "tutor"
        ? tutorSystemPrompt()
        : mode === "scope"
          ? scopeSystemPrompt()
          : siteSystemPrompt(knowledge);
  const inChars = parsed.messages.reduce((sum, item) => sum + item.content.length, 0);

  res.status(200);
  res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache, no-transform");
  res.setHeader("Connection", "keep-alive");

  const send = (payload) => {
    res.write(`data: ${JSON.stringify(payload)}\n\n`);
  };

  let full = "";
  let sent = 0;
  let stopped = false;
  let model = "";

  const pump = (flush) => {
    if (stopped) return;
    let end = flush ? full.length : Math.max(sent, full.length - 24);
    if (!flush) {
      const cut = full.slice(0, end).search(/https?:\/\/\S*$/);
      if (cut >= 0) end = cut;
    }
    if (end <= sent && !flush) return;
    const slice = full.slice(0, end);
    const screened = screenOutput(mode, slice);
    if (screened.blocked || screened.text !== slice) {
      stopped = true;
      send({ type: "replace", text: screened.text });
      return;
    }
    if (end > sent) {
      send({ type: "delta", text: full.slice(sent, end) });
      sent = end;
    }
  };

  try {
    const result = await streamWithFallback({
      system,
      contents: toGeminiContents(parsed.messages),
      onDelta: (delta) => {
        full += delta;
        pump(false);
      },
    });
    model = result.model;
    if (!full) full = result.text || "";
  } catch (error) {
    logCount({
      event: "error",
      mode,
      status: error.status || 0,
      inChars,
      turns: parsed.messages.length,
    });
    send({ type: "replace", text: SITE_SAFE });
    send({ type: "done" });
    res.end();
    return;
  }

  if (!stopped) pump(true);
  const finalScreen = screenOutput(mode, full);
  if (!stopped && finalScreen.blocked) {
    stopped = true;
    send({ type: "replace", text: finalScreen.text });
  }
  logCount({
    event: stopped ? "blocked" : "ok",
    mode,
    model,
    inChars,
    outChars: full.length,
    turns: parsed.messages.length,
    blocked: stopped ? 1 : 0,
  });
  send({ type: "done" });
  res.end();
}
