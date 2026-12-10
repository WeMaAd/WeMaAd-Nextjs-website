# WeMaAd assistant API

A separate Vercel project for two Gemini chats used by the static site:

- `mode: "site"` answers only from `knowledge/site.md`.
- `mode: "clinic"` is the fake Lumen Demo Clinic receptionist on `/ai-for-healthcare/`.
- `mode: "tutor"` is the sample-lesson tutor on `/ai-for-education/`.
- `mode: "scope"` sketches an MVP outline on `/how-we-work/`. It stores nothing.
- `POST /api/voice` is the clinic microphone: transcribe, clinic reply, then speech. Text chat still works if this fails.

The website does not call this API until `NEXT_PUBLIC_ASSISTANT_API_URL` is set at the website's build time. Until then the chat widget stays hidden and the clinic section says the demo is coming soon.

This uses the Gemini API free tier. There are no paid features in this folder. Google may use free-tier prompts to improve its products. A paid key is a later switch in Google's console, not a code change.

## Deploy

1. In Vercel, create a new project from `WeMaAd/WeMaAd-Nextjs-website`. Do not reuse the project that builds the website.
2. Set the project **Root Directory** to `assistant-api`.
3. Framework preset: **Other**. There is no build step. Install command can stay `npm install`.
4. Add environment variables:
   - `GEMINI_API_KEY` (required). A Gemini API key. Free tier is enough. Do not put this on the website project.
   - `GEMINI_MODEL` (optional). Defaults to `gemini-3.5-flash-lite`.
   - `GEMINI_FALLBACK_MODEL` (optional). Defaults to `gemini-3.8-flash`, used only after a retryable 429 or 5xx.
   - `GEMINI_TRANSCRIBE_MODEL` (optional). Defaults to `gemini-3.5-transcribe`.
   - `GEMINI_TTS_MODEL` (optional). Defaults to `gemini-3.8-flash-lite-tts`. `gemini-3.8-flash-tts` is the higher-fidelity option.
   - `GEMINI_TTS_VOICE_EN` (optional). Defaults to `Kore`, a prebuilt voice from the Gemini speech docs.
   - `GEMINI_TTS_VOICE_AR` (optional). Defaults to `Kore`. The TTS models list Egyptian Arabic and Standard Arabic as supported languages. Set this to a regional voice id from the voice library if you want a different Arabic voice.
5. Deploy. The chat route is `https://<this-project>.vercel.app/api/chat`.
6. On the **website** project, set `NEXT_PUBLIC_ASSISTANT_API_URL` to `https://<this-project>.vercel.app` with no path and no trailing slash, then redeploy the website so the static export picks it up.

Do not put `GEMINI_API_KEY` on the website project. The browser only needs the API origin.

## Request

`POST /api/chat`

```json
{ "mode": "site", "messages": [{ "role": "user", "content": "What do you build?" }] }
```

`mode` is `site`, `clinic`, `tutor`, or `scope`. The response is server-sent events:

```text
data: {"type":"delta","text":"..."}
data: {"type":"replace","text":"..."}
data: {"type":"done"}
```

`replace` means the guard replaced the whole answer. The browser should show that text instead of the deltas.

`POST /api/voice` with `{ "audio": "<base64>", "mimeType": "audio/webm", "messages": [] }` returns `{ "transcript", "reply", "audio", "mimeType", "voiceError" }`. `audio` is base64 WAV when speech generation works. `voiceError` is set when the text reply is ready but playback is not. The browser should keep the typed chat either way.

CORS allows `https://www.wemaad.net`, `https://wemaad.net`, `https://*--wemaad.netlify.app`, `https://wemaad-nextjs-website-*-nexttest.vercel.app`, and localhost. The chat client uses the Gemini API version `v1beta`. Limits, per server instance: 500 characters a message, 20 user turns, 500 output tokens, 6 messages a minute and 40 a day per hashed IP, 1,500 messages a day globally. Voice is stricter: a clip under 20 seconds and 400 KB, 2 clips a minute and 8 a day, and it also uses a normal message slot. Logs are counts only. Message text and audio are never logged. Nothing from the scoper or the chats is stored.

## Checks

```bash
npm install
npm test
```

`npm test` runs 15 prompts through the output guard. If `GEMINI_API_KEY` is set, those prompts also go to Gemini and the guard is applied to the model's answer.
