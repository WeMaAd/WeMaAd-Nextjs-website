import React from "react";
import { assistantApiUrl } from "../../data/assistant";
import { bookingUrl } from "../../data/booking";

const FALLBACK =
  "The assistant is unavailable. Book a 30-minute call or email hello@wemaad.net.";

function isArabic(text) {
  return /[\u0600-\u06FF]/.test(text || "");
}

function blobToBase64(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result || "");
      resolve(value.split(",")[1] || "");
    };
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

const AssistantChat = ({ mode, placeholder, showHandoff, empty, prompts, voice }) => {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [listening, setListening] = React.useState(false);
  const [voiceNote, setVoiceNote] = React.useState("");
  const listRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const messagesRef = React.useRef([]);

  React.useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  React.useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, busy]);

  React.useEffect(() => () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
  }, []);

  const setLast = (content) => {
    setMessages((current) => {
      const next = current.slice();
      next[next.length - 1] = { role: "assistant", content };
      return next;
    });
  };

  const readStream = async (response) => {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let acc = "";
    let locked = false;
    while (true) {
      const step = await reader.read();
      if (step.done) break;
      buffer += decoder.decode(step.value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop() || "";
      parts.forEach((part) => {
        const line = part.split("\n").find((item) => item.startsWith("data: "));
        if (!line) return;
        const payload = JSON.parse(line.slice(6));
        if (payload.type === "replace") {
          acc = payload.text || "";
          locked = true;
        } else if (payload.type === "delta" && !locked) {
          acc += payload.text || "";
        }
      });
      setLast(acc);
    }
  };

  const sendText = async (content) => {
    const trimmed = content.trim();
    if (!trimmed || busy) return;
    const history = [...messagesRef.current, { role: "user", content: trimmed }];
    setMessages([...history, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const response = await fetch(`${assistantApiUrl.replace(/\/$/, "")}/api/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, messages: history }),
      });
      if (!response.ok || !response.body) {
        let message = FALLBACK;
        try {
          const data = await response.json();
          if (data.message) message = data.message;
        } catch (error) {
          message = FALLBACK;
        }
        setLast(message);
        return;
      }
      await readStream(response);
    } catch (error) {
      setLast(FALLBACK);
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.focus();
    }
  };

  const send = (event) => {
    event.preventDefault();
    sendText(input);
  };

  const playAudio = (mimeType, audio) => {
    if (!audio) return;
    const player = new Audio(`data:${mimeType || "audio/wav"};base64,${audio}`);
    player.play().catch(() => {
      setVoiceNote("The reply is on screen. Playback did not start.");
    });
  };

  const sendVoice = async (blob, mimeType) => {
    setBusy(true);
    setVoiceNote("");
    try {
      const audio = await blobToBase64(blob);
      const response = await fetch(`${assistantApiUrl.replace(/\/$/, "")}/api/voice`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          audio,
          mimeType,
          messages: messagesRef.current,
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        setVoiceNote(data.message || "Voice didn't catch that. You can still type.");
        return;
      }
      const history = [
        ...messagesRef.current,
        { role: "user", content: data.transcript || "Voice note" },
        { role: "assistant", content: data.reply || FALLBACK },
      ];
      setMessages(history);
      if (data.voiceError) setVoiceNote(data.voiceError);
      playAudio(data.mimeType, data.audio);
    } catch (error) {
      setVoiceNote("Voice didn't catch that. You can still type.");
    } finally {
      setBusy(false);
    }
  };

  const stopListening = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
    setListening(false);
  };

  const startListening = async () => {
    if (busy || listening) return;
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      setVoiceNote("Voice needs a newer browser. You can still type.");
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const preferred = ["audio/webm;codecs=opus", "audio/webm", "audio/mp4"].find(
        (type) => MediaRecorder.isTypeSupported(type)
      );
      const rec = new MediaRecorder(stream, preferred ? { mimeType: preferred } : undefined);
      const chunks = [];
      rec.ondataavailable = (event) => {
        if (event.data && event.data.size) chunks.push(event.data);
      };
      rec.onstop = () => {
        stream.getTracks().forEach((track) => track.stop());
        setListening(false);
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        if (blob.size) sendVoice(blob, rec.mimeType || "audio/webm");
      };
      recorderRef.current = rec;
      rec.start();
      setListening(true);
      setVoiceNote("Listening. Stop within 20 seconds, or it stops itself.");
      timerRef.current = setTimeout(stopListening, 20000);
    } catch (error) {
      setVoiceNote("Microphone is off. You can still type.");
    }
  };

  return (
    <div className="wma-chat" data-no-cursor="">
      <div className="wma-chat-log" ref={listRef} aria-live="polite">
        {messages.length ? null : <p className="wma-chat-empty">{empty}</p>}
        {messages.map((message, index) => (
          <p
            key={`${message.role}-${index}`}
            className={`wma-chat-bubble wma-chat-${message.role}`}
            dir={isArabic(message.content) ? "rtl" : "ltr"}
          >
            {message.content || (busy && index === messages.length - 1 ? "…" : "")}
          </p>
        ))}
      </div>
      {prompts && prompts.length ? (
        <div className="wma-chat-prompts">
          {prompts.map((item) => (
            <button
              key={item.label}
              type="button"
              data-no-cursor=""
              disabled={busy}
              onClick={() => sendText(item.text)}
            >
              {item.label}
            </button>
          ))}
        </div>
      ) : null}
      <form className="wma-chat-form" onSubmit={send}>
        <label className="wma-sr" htmlFor={`wma-chat-${mode}`}>
          Message
        </label>
        <input
          id={`wma-chat-${mode}`}
          ref={inputRef}
          value={input}
          maxLength={500}
          placeholder={placeholder}
          onChange={(event) => setInput(event.target.value)}
          data-no-cursor=""
        />
        {voice ? (
          <button
            type="button"
            className="wma-mic"
            data-no-cursor=""
            aria-pressed={listening}
            disabled={busy && !listening}
            onClick={listening ? stopListening : startListening}
          >
            {listening ? "Stop" : "Speak"}
          </button>
        ) : null}
        <button type="submit" data-no-cursor="" disabled={busy}>
          Send
        </button>
      </form>
      {voiceNote ? <p className="wma-voice-note">{voiceNote}</p> : null}
      {showHandoff ? (
        <p className="wma-chat-handoff">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" data-no-cursor="">
            Book a 30-min call
          </a>
          <a href="mailto:hello@wemaad.net" data-no-cursor="">
            hello@wemaad.net
          </a>
        </p>
      ) : null}
    </div>
  );
};

export default AssistantChat;
