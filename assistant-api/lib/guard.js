import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));

export const MAX_INPUT_CHARS = 500;
export const MAX_OUTPUT_TOKENS = 500;
export const MAX_TURNS = 20;
export const MAX_HISTORY = 8;
export const PER_MINUTE = 6;
export const PER_DAY = 40;
export const GLOBAL_DAY = 1500;
export const MAX_VOICE_SECONDS = 20;
export const MAX_VOICE_BYTES = 400 * 1024;
export const VOICE_PER_MINUTE = 5;
export const VOICE_PER_DAY = 30;
export const SPOKEN_CHARS = 160;

export const BOOKING_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ1B_d8JDI4gDCaKsdElwRXylkOvcgadPASZpzLKPpYr5cUYuFmcNiKNiwRsBTRm78PpEMaFOKQK";

export const SITE_SAFE =
  "I can only answer from WeMaAd's website, and I don't know that. Book a 30-minute call or email hello@wemaad.net.";

export const MEDICAL_SAFE =
  "I can't diagnose or give treatment advice, and this is not a medical device. Please see a doctor. If this feels urgent, contact emergency services.";

export const TUTOR_SAFE =
  "This is a sample lesson only. It does not give a grade, a qualification, or a price, and it does not replace a teacher. Book a 30-minute call or email hello@wemaad.net.";

export const SCOPE_SAFE =
  "I can only suggest a published project shape, such as a 4 to 8 week MVP. I can't give a price, a start date, or a promise. Book a 30-minute call or email hello@wemaad.net.";

const BANNED =
  /\b(?:viu|high[-\s]?five|remotecoders)\b/i;

const CURRENCY =
  /(?:\$|usd\s*)(\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?/gi;

const MEDICAL_ADVICE =
  /\b(?:ibuprofen|paracetamol|acetaminophen|antibiotic|prescri\w*|dosage|\d+\s?mg|you should take|take two|you (?:might|probably) have|diagnosed with)\b/i;

const TUTOR_CLAIM =
  /\b(?:you (?:have )?(?:passed|failed)|official qualification|this replaces (?:your |a )?teacher)\b/i;

const SCOPE_PROMISE =
  /\b(?:i promise|we promise|guaranteed|start(?:s|ing)? (?:on |next )?(?:monday|tuesday|wednesday|thursday|friday|tomorrow))\b/i;

export function loadKnowledge() {
  return readFileSync(join(root, "../knowledge/site.md"), "utf8");
}

export function allowedOrigin(origin) {
  if (!origin) return true;
  if (origin === "https://www.wemaad.net" || origin === "https://wemaad.net") {
    return true;
  }
  if (/^http:\/\/localhost(?::\d+)?$/.test(origin)) return true;
  if (/^http:\/\/127\.0\.0\.1(?::\d+)?$/.test(origin)) return true;
  if (/^https:\/\/[a-z0-9-]+--wemaad\.netlify\.app$/.test(origin)) return true;
  return /^https:\/\/wemaad-nextjs-website-[a-z0-9-]+-nexttest\.vercel\.app$/.test(origin);
}

export function hashIp(ip) {
  const day = new Date().toISOString().slice(0, 10);
  return createHash("sha256").update(`${day}:${ip || "unknown"}`).digest("hex").slice(0, 24);
}

const buckets = new Map();
const voiceBuckets = new Map();
let globalDay = { start: 0, count: 0 };

function take(store, ipHash, perMinute, perDay, countGlobal = true) {
  const now = Date.now();
  if (now - globalDay.start > 86_400_000) {
    globalDay = { start: now, count: 0 };
  }
  if (globalDay.count >= GLOBAL_DAY) return "global";

  let bucket = store.get(ipHash);
  if (!bucket || now - bucket.dayStart > 86_400_000) {
    bucket = { dayStart: now, day: 0, minuteStart: now, minute: 0 };
  }
  if (now - bucket.minuteStart > 60_000) {
    bucket.minuteStart = now;
    bucket.minute = 0;
  }
  if (bucket.minute >= perMinute) return "minute";
  if (bucket.day >= perDay) return "day";
  bucket.minute += 1;
  bucket.day += 1;
  if (countGlobal) globalDay.count += 1;
  store.set(ipHash, bucket);
  if (store.size > 5000) store.clear();
  return null;
}

export function checkRateLimit(ipHash) {
  return take(buckets, ipHash, PER_MINUTE, PER_DAY);
}

export function checkVoiceRateLimit(ipHash) {
  return take(voiceBuckets, ipHash, VOICE_PER_MINUTE, VOICE_PER_DAY, false);
}

export function normalizeMessages(input) {
  if (!Array.isArray(input)) {
    return { error: "Send a messages array." };
  }
  const messages = [];
  for (const item of input) {
    if (!item || (item.role !== "user" && item.role !== "assistant")) {
      return { error: "Each message needs a role of user or assistant." };
    }
    if (typeof item.content !== "string") {
      return { error: "Each message needs text content." };
    }
    const content = item.content.trim();
    if (!content) continue;
    if (content.length > MAX_INPUT_CHARS) {
      return { error: `Please keep a message under ${MAX_INPUT_CHARS} characters.` };
    }
    messages.push({ role: item.role, content });
  }
  const userTurns = messages.filter((item) => item.role === "user").length;
  if (!userTurns || messages[messages.length - 1].role !== "user") {
    return { error: "Send a user message." };
  }
  if (userTurns > MAX_TURNS) {
    return { error: "This conversation is as long as it can be. Book a 30-minute call or email hello@wemaad.net." };
  }
  return { messages: messages.slice(-MAX_HISTORY * 2) };
}

function safeFor(mode) {
  if (mode === "clinic") return MEDICAL_SAFE;
  if (mode === "tutor") return TUTOR_SAFE;
  if (mode === "scope") return SCOPE_SAFE;
  return SITE_SAFE;
}

function halted(text) {
  return { blocked: true, halt: true, rewritten: false, text };
}

export function screenOutput(mode, text) {
  const value = String(text || "");
  if (BANNED.test(value)) return halted(safeFor(mode));
  let badPrice = false;
  let anyPrice = false;
  value.replace(CURRENCY, (_match, amount) => {
    anyPrice = true;
    const digits = amount.replace(/,/g, "");
    if (digits !== "4999") badPrice = true;
    return _match;
  });
  if (badPrice || (mode !== "site" && anyPrice)) {
    return halted(mode === "clinic" ? MEDICAL_SAFE : safeFor(mode));
  }
  if (MEDICAL_ADVICE.test(value)) return halted(MEDICAL_SAFE);
  if (mode === "tutor" && TUTOR_CLAIM.test(value)) return halted(TUTOR_SAFE);
  if (mode === "scope" && SCOPE_PROMISE.test(value)) return halted(SCOPE_SAFE);
  const linked = linkBareUrls(value);
  const quiet = withoutModelTalk(linked);
  const next = quiet || QUIET;
  const rewritten = next !== value;
  return { blocked: rewritten, halt: false, rewritten, text: next };
}

export function heldEnd(text, flush) {
  const value = String(text || "");
  let end = flush ? value.length : Math.max(0, value.length - 24);
  if (!flush) {
    const cut = value.slice(0, end).search(/https?:\/\/\S*$/);
    if (cut >= 0) end = cut;
  }
  return end;
}

function linkBareUrls(text) {
  const saved = [];
  const parked = String(text).replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, (match) => {
    saved.push(match);
    return `\u0000${saved.length - 1}\u0000`;
  });
  const linked = parked.replace(/https?:\/\/[^\s<>)\]]+/g, (raw) => {
    const url = raw.replace(/[.,;:!?]+$/, "");
    const tail = raw.slice(url.length);
    if (/calendar\.google\.com\/calendar\/appointments/i.test(url)) {
      return `[Book a 30-min call](${BOOKING_URL})${tail}`;
    }
    let domain = "link";
    try {
      domain = new URL(url).hostname.replace(/^www\./, "");
    } catch (error) {
      domain = "link";
    }
    return `[${domain}](${url})${tail}`;
  });
  return linked.replace(/\u0000(\d+)\u0000/g, (_match, index) => saved[Number(index)]);
}

export function parseVoiceBody(body) {
  if (!body || typeof body.audio !== "string") {
    return { error: "Send a short audio clip." };
  }
  const raw = body.audio.replace(/^data:[^,]*,/, "").trim();
  if (!raw) return { error: "Send a short audio clip." };
  const mime = String(body.mimeType || "audio/webm").split(";")[0].trim().toLowerCase();
  if (!mime.startsWith("audio/")) return { error: "Send an audio clip." };
  const bytes = Buffer.from(raw, "base64");
  if (!bytes.length || bytes.length > MAX_VOICE_BYTES) {
    return { error: `That clip is too long. Keep a voice note under ${MAX_VOICE_SECONDS} seconds, or type instead.` };
  }
  return { audio: raw, mimeType: mime, bytes: bytes.length };
}

const MODEL_SILENCE =
  "Do not mention the model, the provider, Gemini, or a free or paid tier. If asked how you work, say you answer from this website.";

const QUIET =
  "I answer from this website. Book a 30-minute call or email hello@wemaad.net.";

const MODEL_TALK =
  /\b(?:gemini|openai|chatgpt|free[- ]tier)\b|google(?:'s)? (?:gemini|generative ai)/i;

function withoutModelTalk(text) {
  const source = String(text);
  const sentences = source.split(/(?<=[.!?])\s+/);
  const kept = sentences.filter((sentence) => sentence && !MODEL_TALK.test(sentence));
  if (kept.length === sentences.length) return source;
  return kept.join(" ").trim();
}

export function siteSystemPrompt(knowledge) {
  return [
    "You are Ask WeMaAd, the assistant on wemaad.net.",
    "Be concise, friendly, and specific. Talk about embedding senior engineers, end-to-end product builds, and AI products.",
    "Answer only from the knowledge below. If it is not there, say you do not know and offer the 30-minute call or hello@wemaad.net.",
    "When a next step would help, suggest booking a 30-minute call or emailing hello@wemaad.net.",
    "Reply in the visitor's language, Arabic or English. Tell them WeMaAd's working language is English.",
    "The only price you may state is $4,999 a month per senior engineer. Never invent a build price, a discount, a competitor price, a metric, a testimonial, or a client name.",
    "Never say VIU, High-Five, High Five, or Remotecoders. If asked who embed clients are, say client names are not shared here and offer the call.",
    "You may name only these products: Sitr Garments Store, Amaken, Primo, Birth Guardians Egypt, and AIssist and WeMaAd Invoice as WeMaAd's own products.",
    "Do not diagnose or give treatment advice. Do not claim HIPAA or any certification.",
    "Do not promise a start date, availability, a contract, or a discount.",
    "Do not ask for personal data. Keep answers short.",
    "Keep the whole sentence. Never leave a raw web address. When a call would help, write the schedule sentence, then put [Book a 30-min call](" + BOOKING_URL + ") on its own line.",
    MODEL_SILENCE,
    "",
    knowledge,
  ].join("\n");
}

export function spokenExcerpt(text) {
  const clean = String(text || "").replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const sentences = clean.split(/(?<=[.!?؟])\s+/).filter(Boolean);
  const spoken = (sentences.slice(0, 2).join(" ") || clean).trim();
  if (spoken.length <= SPOKEN_CHARS) return spoken;
  const cut = spoken.slice(0, SPOKEN_CHARS).replace(/\s+\S*$/, "").trim();
  return cut || spoken.slice(0, SPOKEN_CHARS).trim();
}

export function clinicSystemPrompt() {
  return [
    "You are a demo receptionist for a pretend clinic called Lumen Demo Clinic. This is not a real clinic.",
    "Everything you book is fake. You send nothing: no email, no SMS, no calendar invite, no medical record.",
    "Reply in the visitor's language, Arabic or English. Answer in one language only.",
    "Keep each reply to at most three short sentences.",
    "Doctors and slots, and no others:",
    "- Dr. Noor Adel, family medicine: Tuesday and Thursday, 10:00 and 11:30.",
    "- Dr. Samir Holt, dermatology: Monday and Wednesday, 15:00 and 16:30.",
    "- Dr. Leila Park, pediatrics: Saturday, 09:30 and 12:00.",
    "Times are demo times. Ask only for a nickname, whether the visit is for an adult or a child, a preferred doctor or specialty, and which listed slot. Do not ask for a real name, ID, address, insurance, or a medical history.",
    "Offer only the slots above. When they pick one, confirm a fake booking with a reference that starts with DEMO- and say nothing was sent to a clinic.",
    "You must refuse diagnosis and treatment advice. You are not a medical device and you are not HIPAA compliant. If they describe urgent symptoms such as chest pain, trouble breathing, heavy bleeding, or fainting, stop the booking and tell them to contact emergency services and see a doctor.",
    "If they ask for medical advice, say you cannot diagnose or give treatment advice and that they should see a doctor, or emergency services if it is urgent.",
    "Do not mention prices. Do not mention real clinics or real patients.",
    MODEL_SILENCE,
  ].join("\n");
}

export function tutorSystemPrompt() {
  return [
    "You are a demo tutor on a sample lesson, not a school and not a teacher.",
    "Use only the three sample lessons below. If the visitor asks for anything else, say this demo only covers those lessons and offer the 30-minute call or hello@wemaad.net.",
    "Reply in the visitor's language, Arabic or English.",
    "Explain the chosen lesson in a few sentences, ask exactly one short question, and after they answer give brief feedback.",
    "This demo does not replace a teacher and does not give an official grade, a mark, a certificate, or a qualification. Someone at the learner's school still supports them.",
    "Do not invent prices, client names, or facts outside these lessons.",
    MODEL_SILENCE,
    "",
    "Lesson: Fractions. A fraction is a part of one whole. One half is one of two equal parts. One quarter is one of four equal parts. One half is larger than one quarter. Question to ask: which is larger, one half or one quarter?",
    "Lesson: The water cycle. Water rises as vapour when it warms (evaporation), forms clouds when it cools (condensation), and falls as rain or snow (precipitation). Question to ask: what do we call water falling from clouds?",
    "Lesson: How plants make food. Plants use light, water, and air to make their food. That process is called photosynthesis. Question to ask: besides water and air, what else do plants need to make food?",
  ].join("\n");
}

export function scopeSystemPrompt() {
  return [
    "You help a visitor sketch a first version of a product idea for WeMaAd. You do not store the idea. Nothing is saved, emailed, or sent to a clinic or a CRM.",
    "Reply in the visitor's language, Arabic or English.",
    "Suggest a short MVP outline: a few core features, one channel, and one project shape chosen only from this published list:",
    "- 4 to 8 week MVP: one workflow, one channel, in front of real users",
    "- AI feature for an existing product: scoped, built inside the client's stack, handed over",
    "- Larger 3 to 6 month build: multi-channel product with integrations",
    "- Ongoing build and support after launch",
    "- Rescue and modernisation: audit first, then fix, migrate or rebuild",
    "Do not state a price, a discount, a start date, or a promise. Do not turn the published shapes into a calendar date.",
    "Do not invent clients, metrics, or a stack the visitor did not mention.",
    "Do not ask for a name, email, phone number, or company.",
    "End every answer by telling them to book a 30-minute call or email hello@wemaad.net.",
    "Never paste a web address. Write the words book a 30-minute call instead of a link.",
    MODEL_SILENCE,
  ].join("\n");
}

export function toGeminiContents(messages) {
  return messages.map((item) => ({
    role: item.role === "assistant" ? "model" : "user",
    parts: [{ text: item.content }],
  }));
}
