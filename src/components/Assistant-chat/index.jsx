import React from "react";
import Router from "next/router";
import { assistantApiUrl } from "../../data/assistant";
import { bookingUrl } from "../../data/booking";

const FALLBACK =
  "The assistant is unavailable. Book a 30-minute call or email hello@wemaad.net.";

function isArabic(text) {
  return /[\u0600-\u06FF]/.test(text || "");
}

function linkLabel(url) {
  if (/calendar\.google\.com\/calendar\/appointments/i.test(url)) return "Book a 30-min call";
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch (error) {
    return "link";
  }
}

function inlineLink(key, href, label) {
  const booking = /calendar\.google\.com\/calendar\/appointments/i.test(href) || label === "Book a 30-min call";
  return (
    <a
      key={key}
      className={booking ? "wma-book" : undefined}
      href={booking ? bookingUrl : href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {booking ? "Book a 30-min call" : label}
    </a>
  );
}

function renderInline(source, keyBase) {
  const nodes = [];
  const pattern =
    /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s<]+)|\*\*([^*]+)\*\*|(book a 30-minute call)/gi;
  let last = 0;
  let match;
  let index = 0;
  while ((match = pattern.exec(source))) {
    if (match.index > last) nodes.push(source.slice(last, match.index));
    const key = `${keyBase}-${index}`;
    if (match[1] && match[2]) {
      nodes.push(inlineLink(key, match[2], match[1]));
    } else if (match[3]) {
      const raw = match[3].replace(/[.,;:!?]+$/, "");
      const tail = match[3].slice(raw.length);
      const href = /calendar\.google\.com\/calendar\/appointments/i.test(raw) ? bookingUrl : raw;
      nodes.push(inlineLink(key, href, linkLabel(raw)));
      if (tail) nodes.push(tail);
    } else if (match[4]) {
      nodes.push(<strong key={key}>{match[4]}</strong>);
    } else if (match[5]) {
      nodes.push(inlineLink(key, bookingUrl, "Book a 30-min call"));
    }
    last = match.index + match[0].length;
    index += 1;
  }
  if (last < source.length) nodes.push(source.slice(last));
  return nodes;
}

function ReplyBody({ text }) {
  const lines = String(text || "").replace(/\r\n/g, "\n").split("\n");
  const blocks = [];
  let list = null;
  const flush = () => {
    if (list) {
      blocks.push(list);
      list = null;
    }
  };
  lines.forEach((line) => {
    const bullet = line.match(/^\s*[-*]\s+(.*)/);
    const numbered = line.match(/^\s*\d+\.\s+(.*)/);
    if (bullet || numbered) {
      const kind = bullet ? "ul" : "ol";
      if (!list || list.kind !== kind) {
        flush();
        list = { kind, items: [] };
      }
      list.items.push((bullet || numbered)[1]);
      return;
    }
    flush();
    if (line.trim()) blocks.push({ kind: "p", text: line });
  });
  flush();
  if (!blocks.length) return null;
  return blocks.map((block, index) => {
    if (block.kind === "p") return <p key={index}>{renderInline(block.text, index)}</p>;
    const Tag = block.kind;
    return (
      <Tag key={index}>
        {block.items.map((item, itemIndex) => (
          <li key={itemIndex}>{renderInline(item, `${index}-${itemIndex}`)}</li>
        ))}
      </Tag>
    );
  });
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

const CLIP_LIMIT = 20;

function clock(seconds) {
  const safe = Math.max(0, Math.min(CLIP_LIMIT, Math.floor(seconds)));
  return `0:${String(safe).padStart(2, "0")}`;
}

function prefersStill() {
  return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const AssistantChat = ({ mode, placeholder, showHandoff, empty, prompts, voice, active = true }) => {
  const [messages, setMessages] = React.useState([]);
  const [input, setInput] = React.useState("");
  const [busy, setBusy] = React.useState(false);
  const [phase, setPhase] = React.useState("idle");
  const [elapsed, setElapsed] = React.useState(0);
  const [bars, setBars] = React.useState([0.35, 0.7, 1, 0.55, 0.85, 0.4, 0.75, 0.5]);
  const [voiceError, setVoiceError] = React.useState("");
  const [announce, setAnnounce] = React.useState("");
  const listRef = React.useRef(null);
  const inputRef = React.useRef(null);
  const recorderRef = React.useRef(null);
  const timerRef = React.useRef(null);
  const meterRef = React.useRef(null);
  const messagesRef = React.useRef([]);
  const lastClip = React.useRef(null);
  const playerRef = React.useRef(null);
  const voiceBtnRef = React.useRef(null);
  const voiceAbort = React.useRef(null);
  const voiceGen = React.useRef(0);
  const alive = React.useRef(true);
  const objectUrl = React.useRef("");
  const abortReason = React.useRef("");
  const haltRef = React.useRef(() => {});

  React.useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  React.useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [messages, busy, phase]);

  React.useEffect(() => {
    const notes = {
      recording: "Recording. Tap to stop.",
      transcribing: "Transcribing.",
      thinking: "Thinking.",
      voicing: "Generating voice.",
      speaking: "Speaking.",
      error: voiceError,
    };
    setAnnounce(notes[phase] || "");
  }, [phase, voiceError]);

  React.useEffect(() => {
    if (!voiceBtnRef.current) return;
    if (phase === "recording" || phase === "error" || phase === "speaking" || phase === "voicing") {
      voiceBtnRef.current.focus();
    }
  }, [phase]);

  const releasePlayer = () => {
    const player = playerRef.current;
    playerRef.current = null;
    if (player) {
      player.onended = null;
      player.onerror = null;
      player.pause();
      player.src = "";
      try {
        player.load();
      } catch (error) {
        /* already detached */
      }
    }
    if (objectUrl.current) {
      URL.revokeObjectURL(objectUrl.current);
      objectUrl.current = "";
    }
  };

  const releaseMic = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (meterRef.current) cancelAnimationFrame(meterRef.current);
    timerRef.current = null;
    meterRef.current = null;
    const rec = recorderRef.current;
    recorderRef.current = null;
    if (!rec) return;
    const stopTracks = () => {
      if (rec.stream) rec.stream.getTracks().forEach((track) => track.stop());
      if (rec.audioContext) rec.audioContext.close().catch(() => {});
    };
    rec.ondataavailable = null;
    rec.onstop = stopTracks;
    if (rec.state !== "inactive") {
      try {
        rec.stop();
      } catch (error) {
        stopTracks();
      }
    } else stopTracks();
  };

  const haltVoice = (reason) => {
    voiceGen.current += 1;
    abortReason.current = reason;
    const controller = voiceAbort.current;
    voiceAbort.current = null;
    releasePlayer();
    releaseMic();
    if (controller) controller.abort();
    if (alive.current && voice) {
      setPhase("idle");
      setBusy(false);
    }
  };
  haltRef.current = haltVoice;

  React.useEffect(() => {
    alive.current = true;
    const onLeave = () => haltRef.current("leave");
    Router.events.on("routeChangeStart", onLeave);
    window.addEventListener("pagehide", onLeave);
    return () => {
      alive.current = false;
      Router.events.off("routeChangeStart", onLeave);
      window.removeEventListener("pagehide", onLeave);
      haltRef.current("leave");
    };
  }, []);

  React.useEffect(() => {
    if (active) return undefined;
    haltRef.current("leave");
    return undefined;
  }, [active]);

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
        if (payload.type === "replace") acc = payload.text || "";
        else if (payload.type === "delta") acc += payload.text || "";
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

  const currentVoice = (generation) => alive.current && voiceGen.current === generation;

  const stopAudio = () => {
    voiceGen.current += 1;
    releasePlayer();
    if (alive.current) setPhase("idle");
  };

  const playAudio = (mimeType, audio, generation) => {
    if (!currentVoice(generation) || !audio) {
      if (currentVoice(generation)) setPhase("idle");
      return;
    }
    releasePlayer();
    if (!currentVoice(generation)) return;
    let binary = "";
    try {
      binary = atob(audio);
    } catch (error) {
      setPhase("idle");
      return;
    }
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    const blob = new Blob([bytes], { type: mimeType || "audio/mpeg" });
    const url = URL.createObjectURL(blob);
    if (!currentVoice(generation)) {
      URL.revokeObjectURL(url);
      return;
    }
    objectUrl.current = url;
    const player = new Audio();
    playerRef.current = player;
    player.preload = "auto";
    player.src = url;
    setPhase("speaking");
    player.onended = () => {
      if (!currentVoice(generation)) return;
      releasePlayer();
      setPhase("idle");
    };
    const started = player.play();
    if (!started) return;
    started.then(() => {
      if (currentVoice(generation)) return;
      player.pause();
      player.src = "";
      if (objectUrl.current === url) {
        URL.revokeObjectURL(url);
        objectUrl.current = "";
      }
    }).catch(() => {
      if (!currentVoice(generation)) return;
      releasePlayer();
      setVoiceError("The reply is on screen. Playback did not start. You can still type.");
      setPhase("error");
    });
  };

  const failVoice = (message, clip) => {
    setVoiceError(message);
    setPhase("error");
    setBusy(false);
    if (clip) lastClip.current = clip;
  };

  const voiceProblem = (status, data) => {
    const message = data && typeof data.message === "string" ? data.message.trim() : "";
    if (status === 429) return message || "You've hit the voice demo limit. Try again in a minute.";
    if (status === 408 || status === 504) return "Voice is taking too long. Try again, or type instead.";
    if ((status === 400 || status === 413) && /20 seconds|too long/i.test(message)) {
      return "That clip is too long. Try a shorter note, or type instead.";
    }
    if (message) return message;
    if (status === 400 || status === 413) return "That clip is too long. Try a shorter note, or type instead.";
    return "Voice is unavailable right now. You can still type.";
  };

  const showVoiceReply = (transcript, reply) => {
    setMessages([
      ...messagesRef.current,
      { role: "user", content: transcript || "Voice note" },
      { role: "assistant", content: reply || "" },
    ]);
  };

  const readVoiceStream = async (response, progress, generation) => {
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let buffer = "";
    let sawReply = false;
    let played = false;
    let failed = false;
    const take = (payload) => {
      if (!currentVoice(generation)) return;
      if (payload.type === "transcript") {
        showVoiceReply(payload.text, "");
        return;
      }
      if (payload.type === "reply") {
        sawReply = true;
        progress.sawReply = true;
        setPhase("voicing");
        setLast(payload.text || FALLBACK);
        setBusy(false);
        return;
      }
      if (payload.type === "audio") {
        played = true;
        playAudio(payload.mimeType, payload.audio, generation);
        return;
      }
      if (payload.type === "voiceError" || payload.type === "error") {
        failed = true;
        const message = payload.message || "Voice is unavailable right now. You can still type.";
        if (!currentVoice(generation)) return;
        if (sawReply || payload.type === "voiceError") {
          setVoiceError(message);
          setPhase("error");
          setBusy(false);
          return;
        }
        failVoice(message, lastClip.current);
      }
    };
    while (true) {
      const step = await reader.read();
      if (step.done) break;
      buffer += decoder.decode(step.value, { stream: true });
      const parts = buffer.split("\n\n");
      buffer = parts.pop() || "";
      parts.forEach((part) => {
        const line = part.split("\n").find((item) => item.startsWith("data: "));
        if (!line) return;
        take(JSON.parse(line.slice(6)));
      });
    }
    if (!played && !failed && sawReply && currentVoice(generation)) setPhase("idle");
    return sawReply;
  };

  const sendVoice = async (blob, mimeType) => {
    const clip = { blob, mimeType };
    lastClip.current = clip;
    const generation = voiceGen.current + 1;
    voiceGen.current = generation;
    if (voiceAbort.current) voiceAbort.current.abort();
    const controller = new AbortController();
    voiceAbort.current = controller;
    abortReason.current = "";
    setBusy(true);
    setVoiceError("");
    setPhase("transcribing");
    const timer = setTimeout(() => {
      if (voiceGen.current !== generation) return;
      abortReason.current = "timeout";
      controller.abort();
    }, 28000);
    const progress = { sawReply: false };
    try {
      const audio = await blobToBase64(blob);
      const response = await fetch(`${assistantApiUrl.replace(/\/$/, "")}/api/voice`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "text/event-stream",
        },
        signal: controller.signal,
        body: JSON.stringify({
          audio,
          mimeType,
          messages: messagesRef.current,
        }),
      });
      const type = response.headers.get("content-type") || "";
      if (type.includes("text/event-stream") && response.ok && response.body) {
        await readVoiceStream(response, progress, generation);
        return;
      }
      const data = await response.json().catch(() => ({}));
      if (!currentVoice(generation)) return;
      if (!response.ok) {
        failVoice(voiceProblem(response.status, data), clip);
        return;
      }
      progress.sawReply = true;
      showVoiceReply(data.transcript, "");
      setPhase("voicing");
      setLast(data.reply || FALLBACK);
      setBusy(false);
      if (!currentVoice(generation)) return;
      if (data.voiceError) {
        setVoiceError(data.voiceError);
        setPhase("error");
        return;
      }
      playAudio(data.mimeType, data.audio, generation);
    } catch (error) {
      if (!currentVoice(generation)) return;
      const aborted = error && error.name === "AbortError";
      if (aborted && abortReason.current !== "timeout") return;
      if (progress.sawReply) {
        setVoiceError("Voice is taking too long. The reply is on screen, and you can still type.");
        setPhase("error");
        setBusy(false);
        return;
      }
      failVoice(
        aborted
          ? "Voice is taking too long. Try again, or type instead."
          : "Voice is unavailable right now. You can still type.",
        clip
      );
    } finally {
      clearTimeout(timer);
      if (voiceAbort.current === controller) voiceAbort.current = null;
    }
  };

  const stopListening = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    if (meterRef.current) cancelAnimationFrame(meterRef.current);
    const rec = recorderRef.current;
    if (rec && rec.state !== "inactive") rec.stop();
    else setPhase("idle");
  };

  const watchLevel = (stream, context) => {
    if (!context) return;
    const source = context.createMediaStreamSource(stream);
    const analyser = context.createAnalyser();
    analyser.fftSize = 64;
    source.connect(analyser);
    const samples = new Uint8Array(analyser.fftSize);
    const tick = () => {
      if (!alive.current) return;
      analyser.getByteTimeDomainData(samples);
      const next = [];
      const slice = Math.floor(samples.length / 8);
      for (let bar = 0; bar < 8; bar += 1) {
        let sum = 0;
        for (let i = 0; i < slice; i += 1) {
          const value = (samples[bar * slice + i] - 128) / 128;
          sum += value * value;
        }
        const level = Math.min(1, Math.sqrt(sum / slice) * 8);
        const wave = 0.35 + 0.65 * Math.abs(Math.sin(Date.now() / 140 + bar));
        next.push(Math.min(1, Math.max(level, 0.22) * wave));
      }
      setBars(next);
      meterRef.current = requestAnimationFrame(tick);
    };
    tick();
    if (recorderRef.current) recorderRef.current.audioContext = context;
  };

  const startListening = async () => {
    if (busy || phase === "recording" || phase === "speaking" || phase === "voicing") return;
    haltVoice("replace");
    const generation = voiceGen.current;
    setVoiceError("");
    if (!navigator.mediaDevices || !window.MediaRecorder) {
      failVoice("Voice needs a newer browser. You can still type.");
      return;
    }
    const meterContext = !prefersStill() && window.AudioContext ? new AudioContext() : null;
    if (meterContext) meterContext.resume().catch(() => {});
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current || voiceGen.current !== generation) {
        stream.getTracks().forEach((track) => track.stop());
        if (meterContext) meterContext.close().catch(() => {});
        return;
      }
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
        if (rec.audioContext) rec.audioContext.close();
        if (!alive.current || voiceGen.current !== generation) return;
        const blob = new Blob(chunks, { type: rec.mimeType || "audio/webm" });
        if (!blob.size) {
          failVoice("I didn't catch that. Try again, or type instead.");
          return;
        }
        sendVoice(blob, rec.mimeType || "audio/webm");
      };
      recorderRef.current = rec;
      rec.start();
      setElapsed(0);
      setPhase("recording");
      const started = Date.now();
      watchLevel(stream, meterContext);
      timerRef.current = setInterval(() => {
        const next = (Date.now() - started) / 1000;
        setElapsed(next);
        if (next >= CLIP_LIMIT) stopListening();
      }, 200);
    } catch (error) {
      if (meterContext) meterContext.close();
      failVoice("Microphone permission was denied. You can still type.");
    }
  };

  const retryVoice = () => {
    if (lastClip.current) sendVoice(lastClip.current.blob, lastClip.current.mimeType);
    else startListening();
  };

  const remaining = Math.max(0, Math.ceil(CLIP_LIMIT - elapsed));
  const micLocked = phase === "transcribing" || phase === "thinking" || phase === "voicing" || phase === "speaking";
  const micLabel = phase === "recording" ? "Tap to stop" : micLocked ? "Please wait" : "Tap to speak";

  return (
    <div className="wma-chat" data-no-cursor="">
      <div className="wma-chat-log" ref={listRef} aria-live="polite">
        {messages.length ? null : <p className="wma-chat-empty">{empty}</p>}
        {messages.map((message, index) => {
          const waiting = busy && index === messages.length - 1 && !message.content;
          return (
            <div
              key={`${message.role}-${index}`}
              className={`wma-chat-bubble wma-chat-${message.role}`}
              dir={isArabic(message.content) ? "rtl" : "ltr"}
            >
              {waiting ? (
                <span className="wma-typing" role="status" aria-label="Writing a reply">
                  <span />
                  <span />
                  <span />
                </span>
              ) : message.role === "assistant" ? (
                <ReplyBody text={message.content} />
              ) : (
                message.content
              )}
            </div>
          );
        })}
      </div>
      {prompts && prompts.length && !messages.length ? (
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
      <p className="wma-sr" aria-live="polite" aria-atomic="true">
        {announce}
      </p>
      {voice && phase === "recording" ? (
        <div className="wma-voice-meter" aria-hidden="true">
          {bars.map((level, index) => (
            <span key={index} style={{ height: `${8 + Math.round(level * 16)}px` }} />
          ))}
        </div>
      ) : null}
      {voice && phase !== "idle" ? (
        <p className={`wma-voice-status wma-voice-${phase}`} role="status">
          {phase === "transcribing" || phase === "thinking" || phase === "voicing" ? (
            <span className="wma-spin" aria-hidden="true" />
          ) : null}
          {phase === "recording" ? `Recording ${clock(elapsed)}` : null}
          {phase === "recording" && remaining <= 5 ? ` · Stops in ${remaining}s` : null}
          {phase === "transcribing" ? "Transcribing…" : null}
          {phase === "thinking" ? "Thinking…" : null}
          {phase === "voicing" ? "Generating voice…" : null}
          {phase === "speaking" ? "Speaking…" : null}
          {phase === "error" ? voiceError : null}
        </p>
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
        {voice && phase !== "speaking" && phase !== "error" && phase !== "voicing" ? (
          <button
            type="button"
            className={`wma-mic${phase === "recording" ? " is-live" : ""}`}
            data-no-cursor=""
            ref={voiceBtnRef}
            aria-pressed={phase === "recording"}
            aria-label={micLabel}
            disabled={micLocked}
            onClick={phase === "recording" ? stopListening : startListening}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M12 3a3 3 0 0 1 3 3v6a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M6 11a6 6 0 0 0 12 0M12 17v3" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
            {micLabel}
          </button>
        ) : null}
        {voice && phase === "voicing" ? (
          <button type="button" className="wma-mic" data-no-cursor="" ref={voiceBtnRef} aria-label="Stop voice" onClick={() => haltVoice("cancel")}>
            Stop
          </button>
        ) : null}
        {voice && phase === "speaking" ? (
          <button type="button" className="wma-mic is-live" data-no-cursor="" ref={voiceBtnRef} aria-label="Stop audio" onClick={stopAudio}>
            Stop audio
          </button>
        ) : null}
        {voice && phase === "error" ? (
          <button type="button" className="wma-mic" data-no-cursor="" ref={voiceBtnRef} aria-label="Try voice again" onClick={retryVoice}>
            Try again
          </button>
        ) : null}
        <button type="submit" className="wma-send" data-no-cursor="" disabled={busy} aria-label="Send">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 12h12M12 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </form>
      {showHandoff ? (
        <p className="wma-chat-handoff">
          <a className="wma-book" href={bookingUrl} target="_blank" rel="noopener noreferrer" data-no-cursor="">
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
