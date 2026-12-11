import { ApiError, GoogleGenAI } from "@google/genai";
import { MAX_OUTPUT_TOKENS, spokenExcerpt } from "./guard.js";

const MAX_ATTEMPTS = 2;
const BASE_DELAY_MS = 300;
const MAX_DELAY_MS = 1500;
const REQUEST_TIMEOUT_MS = 20_000;
const SPEECH_TIMEOUT_MS = 8_000;
const RETRYABLE = new Set([408, 429, 500, 502, 503, 504]);

export function primaryModel() {
  return process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
}

export function fallbackModel() {
  return process.env.GEMINI_FALLBACK_MODEL || "gemini-3.8-flash";
}

export function transcribeModel() {
  return process.env.GEMINI_TRANSCRIBE_MODEL || "gemini-3.5-transcribe";
}

export function ttsModel() {
  return process.env.GEMINI_TTS_MODEL || "gemini-3.8-flash-lite-tts";
}

export function ttsVoice(language) {
  if (language === "ar") return process.env.GEMINI_TTS_VOICE_AR || "Kore";
  return process.env.GEMINI_TTS_VOICE_EN || "Kore";
}

let client;

function getClient() {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    const error = new Error("GEMINI_API_KEY is not set");
    error.status = 500;
    throw error;
  }
  if (!client) {
    client = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: { timeout: REQUEST_TIMEOUT_MS },
    });
  }
  return client;
}

export function isRetryable(error) {
  if (error instanceof ApiError) return RETRYABLE.has(error.status);
  if (error && typeof error.status === "number") return RETRYABLE.has(error.status);
  return true;
}

function sleep(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

async function streamOnce(model, system, contents, onDelta, thinking = true) {
  const config = {
    systemInstruction: system,
    maxOutputTokens: MAX_OUTPUT_TOKENS,
    temperature: 0.2,
  };
  if (thinking) config.thinkingConfig = { thinkingBudget: 0 };
  let stream;
  try {
    stream = await getClient().models.generateContentStream({
      model,
      contents,
      config,
    });
  } catch (error) {
    if (thinking && error instanceof ApiError && error.status === 400) {
      return streamOnce(model, system, contents, onDelta, false);
    }
    throw error;
  }
  let sent = "";
  for await (const chunk of stream) {
    const text = chunk.text || "";
    if (!text) continue;
    sent += text;
    onDelta(text);
  }
  if (!sent) {
    const error = new Error(`Gemini model ${model} returned an empty response`);
    error.status = 502;
    throw error;
  }
  return sent;
}

/**
 * Streams from the primary model, with one short retry, then the fallback
 * model. A retry happens only before any text has been emitted.
 */
export async function streamWithFallback({ system, contents, onDelta }) {
  const models = [primaryModel(), fallbackModel()];
  let lastError;
  for (const model of models) {
    for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
      let emitted = false;
      try {
        const text = await streamOnce(model, system, contents, (delta) => {
          emitted = true;
          onDelta(delta);
        });
        return { model, text };
      } catch (error) {
        lastError = error;
        if (emitted || !isRetryable(error) || attempt === MAX_ATTEMPTS - 1) {
          break;
        }
        const delay = Math.min(BASE_DELAY_MS * 2 ** attempt, MAX_DELAY_MS);
        await sleep(delay / 2 + Math.random() * (delay / 2));
      }
    }
  }
  throw lastError;
}

export async function completeText({ system, contents, fast = false }) {
  if (fast) {
    let text = "";
    const sent = await streamOnce(primaryModel(), system, contents, (delta) => {
      text += delta;
    });
    return { model: primaryModel(), text: text || sent || "" };
  }
  let text = "";
  const result = await streamWithFallback({
    system,
    contents,
    onDelta: (delta) => {
      text += delta;
    },
  });
  return { model: result.model, text: text || result.text || "" };
}

export async function transcribeClip({ audio, mimeType }) {
  const interaction = await getClient().interactions.create({
    model: transcribeModel(),
    input: [
      {
        type: "text",
        text: "Transcribe the speech exactly. Return only the spoken words. The language may be English, Egyptian Arabic, or Standard Arabic.",
      },
      { type: "audio", data: audio, mime_type: mimeType },
    ],
  });
  const text = String(interaction.output_text || "").trim();
  if (!text) {
    const error = new Error("Gemini returned an empty transcript");
    error.status = 502;
    throw error;
  }
  return text;
}

function speechInput(text, language) {
  return {
    model: ttsModel(),
    input: [
      {
        type: "user_input",
        content: [
          {
            type: "text",
            text: spokenExcerpt(text),
            annotations: [{ type: "speech_metadata", style: "calm and clear" }],
          },
        ],
      },
    ],
    generation_config: {
      speech_config: [{ voice: ttsVoice(language), language }],
    },
  };
}

async function requestSpeech(text, language, format) {
  const payload = {
    ...speechInput(text, language),
    response_format: format,
  };
  if (format.mime_type) payload.response_mime_type = format.mime_type;
  return getClient().interactions.create(payload);
}

function withTimeout(promise, ms) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => {
      const error = new Error("Speech took too long");
      error.status = 408;
      reject(error);
    }, ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      }
    );
  });
}

export async function speakReply(text) {
  const line = spokenExcerpt(text);
  if (!line) {
    const error = new Error("Nothing to speak");
    error.status = 204;
    throw error;
  }
  const language = /[\u0600-\u06FF]/.test(line) ? "ar" : "en";
  const compact = {
    type: "audio",
    mime_type: "audio/mpeg",
    sample_rate: 16000,
    bit_rate: 24000,
  };
  let interaction;
  try {
    interaction = await withTimeout(requestSpeech(line, language, compact), SPEECH_TIMEOUT_MS);
  } catch (error) {
    const status = error && error.status;
    if (!status || status === 408 || status >= 500) throw error;
    interaction = await withTimeout(
      requestSpeech(line, language, { type: "audio" }),
      SPEECH_TIMEOUT_MS
    );
  }
  const audio = interaction.output_audio && interaction.output_audio.data;
  if (!audio) {
    const error = new Error("Gemini returned no speech audio");
    error.status = 502;
    throw error;
  }
  return {
    audio,
    mimeType: interaction.output_audio.mime_type || "audio/mpeg",
  };
}
