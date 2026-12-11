import {
  allowedOrigin,
  checkVoiceRateLimit,
  clinicSystemPrompt,
  hashIp,
  normalizeMessages,
  parseVoiceBody,
  screenOutput,
  toGeminiContents,
} from "../lib/guard.js";
import { completeText, speakReply, transcribeClip } from "../lib/gemini.js";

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
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
  res.setHeader("Access-Control-Max-Age", "86400");
}

function limitMessage(limit) {
  if (limit === "minute") return "You've hit the voice demo limit. Try again in a minute.";
  if (limit === "day") return "You've hit today's voice demo limit. You can still type.";
  return "You've hit the voice demo limit. You can still type.";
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
    logCount({ event: "cors", blocked: 1, route: "voice" });
    res.status(403).json({ error: "origin" });
    return;
  }

  const clip = parseVoiceBody(req.body);
  if (clip.error) {
    logCount({ event: "reject", route: "voice", inBytes: 0 });
    res.status(400).json({ error: "input", message: clip.error });
    return;
  }

  const limit = checkVoiceRateLimit(hashIp(clientIp(req)));
  if (limit) {
    logCount({ event: "limit", route: "voice", limit, inBytes: clip.bytes });
    res.status(429).json({ error: "limit", message: limitMessage(limit) });
    return;
  }

  const wantsStream = String(req.headers.accept || "").includes("text/event-stream");
  let emit = null;
  if (wantsStream) {
    res.status(200);
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, no-transform");
    res.setHeader("Connection", "keep-alive");
    res.setHeader("X-Accel-Buffering", "no");
    if (typeof res.flushHeaders === "function") res.flushHeaders();
    emit = (payload) => {
      res.write(`data: ${JSON.stringify(payload)}\n\n`);
    };
  }

  const fail = (status, message, step) => {
    logCount({ event: "error", route: "voice", step, status, inBytes: clip.bytes });
    if (emit) {
      emit({ type: "error", message });
      emit({ type: "done" });
      res.end();
      return;
    }
    res.status(status).json({ error: "voice", message });
  };

  let transcript = "";
  try {
    transcript = (await transcribeClip(clip)).slice(0, 500);
  } catch (error) {
    fail(502, "I didn't catch that. Try again, or type instead.", "transcribe");
    return;
  }

  const parsed = normalizeMessages([
    ...(Array.isArray(req.body.messages) ? req.body.messages : []),
    { role: "user", content: transcript },
  ]);
  if (parsed.error) {
    logCount({ event: "reject", route: "voice", inBytes: clip.bytes, transcriptChars: transcript.length });
    fail(400, parsed.error, "input");
    return;
  }
  if (emit) emit({ type: "transcript", text: transcript });

  let reply = "";
  try {
    const result = await completeText({
      system: clinicSystemPrompt(),
      contents: toGeminiContents(parsed.messages),
      fast: true,
    });
    reply = screenOutput("clinic", result.text).text;
  } catch (error) {
    fail(502, "Voice is taking too long. Try again, or type instead.", "reply");
    return;
  }
  if (emit) {
    emit({ type: "reply", text: reply });
    if (typeof res.flush === "function") res.flush();
  }

  let audio = null;
  let mimeType = null;
  let voiceError = null;
  try {
    const spoken = await speakReply(reply);
    audio = spoken.audio;
    mimeType = spoken.mimeType;
    if (emit) emit({ type: "audio", audio, mimeType });
  } catch (error) {
    const slow = error && error.status === 408;
    if (!(error && error.status === 204)) {
      voiceError = slow
        ? "Voice is taking too long, so it will not play. You can still read the reply and type."
        : "Voice playback is unavailable. You can still read the reply and type.";
      logCount({ event: "error", route: "voice", step: "tts", status: error.status || 0, outChars: reply.length });
      if (emit) emit({ type: "voiceError", message: voiceError });
    }
  }

  logCount({
    event: "ok",
    route: "voice",
    inBytes: clip.bytes,
    transcriptChars: transcript.length,
    outChars: reply.length,
    audio: audio ? 1 : 0,
    audioChars: audio ? audio.length : 0,
  });
  if (emit) {
    emit({ type: "done" });
    res.end();
    return;
  }
  res.status(200).json({ transcript, reply, audio, mimeType, voiceError });
}
