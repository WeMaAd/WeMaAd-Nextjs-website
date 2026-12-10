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
    res.status(429).json({
      error: "limit",
      message: "Voice is busy. You can still type, or book a 30-minute call.",
    });
    return;
  }

  let transcript = "";
  try {
    transcript = (await transcribeClip(clip)).slice(0, 500);
  } catch (error) {
    logCount({ event: "error", route: "voice", step: "transcribe", status: error.status || 0, inBytes: clip.bytes });
    res.status(502).json({
      error: "voice",
      message: "Voice didn't catch that. You can still type.",
    });
    return;
  }

  const parsed = normalizeMessages([
    ...(Array.isArray(req.body.messages) ? req.body.messages : []),
    { role: "user", content: transcript },
  ]);
  if (parsed.error) {
    logCount({ event: "reject", route: "voice", inBytes: clip.bytes, transcriptChars: transcript.length });
    res.status(400).json({ error: "input", message: parsed.error });
    return;
  }

  let reply = "";
  try {
    const result = await completeText({
      system: clinicSystemPrompt(),
      contents: toGeminiContents(parsed.messages),
    });
    reply = screenOutput("clinic", result.text).text;
  } catch (error) {
    logCount({
      event: "error",
      route: "voice",
      step: "reply",
      status: error.status || 0,
      inBytes: clip.bytes,
      transcriptChars: transcript.length,
    });
    res.status(502).json({
      error: "voice",
      message: "Voice didn't catch that. You can still type.",
    });
    return;
  }

  let audio = null;
  let mimeType = null;
  let voiceError = null;
  try {
    const spoken = await speakReply(reply);
    audio = spoken.audio;
    mimeType = spoken.mimeType;
  } catch (error) {
    voiceError = "Voice playback is unavailable. You can still read the reply and type.";
    logCount({ event: "error", route: "voice", step: "tts", status: error.status || 0, outChars: reply.length });
  }

  logCount({
    event: "ok",
    route: "voice",
    inBytes: clip.bytes,
    transcriptChars: transcript.length,
    outChars: reply.length,
    audio: audio ? 1 : 0,
  });
  res.status(200).json({ transcript, reply, audio, mimeType, voiceError });
}
