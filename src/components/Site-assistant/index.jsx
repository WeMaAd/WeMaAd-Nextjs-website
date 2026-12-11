import React from "react";
import AssistantChat from "../Assistant-chat";
import { assistantApiUrl } from "../../data/assistant";

const starters = [
  { label: "What do you build?", text: "What do you build?" },
  { label: "How does embedding work?", text: "How does embedding a senior engineer work?" },
  { label: "What does a build include?", text: "What does an end-to-end product build include?" },
  { label: "What have you built?", text: "What products has WeMaAd built?" },
];

const SiteAssistant = () => {
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const [present, setPresent] = React.useState(false);
  const [entered, setEntered] = React.useState(false);
  const panelRef = React.useRef(null);
  const launchRef = React.useRef(null);
  const wasOpen = React.useRef(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (open) {
      setPresent(true);
      const frame = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(frame);
    }
    setEntered(false);
    const timer = setTimeout(() => setPresent(false), 180);
    return () => clearTimeout(timer);
  }, [open]);

  React.useEffect(() => {
    if (!open || !entered) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const field = panelRef.current && panelRef.current.querySelector("input");
    if (field) field.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open, entered]);

  React.useEffect(() => {
    if (open) {
      wasOpen.current = true;
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
    if (wasOpen.current && launchRef.current) launchRef.current.focus();
    return undefined;
  }, [open]);

  if (!assistantApiUrl || !mounted) return null;

  return (
    <div className={`wma-assistant${open ? " is-open" : ""}`}>
      {present ? (
        <section
          id="wma-assistant-panel"
          className={`wma-assistant-panel${entered ? " is-in" : ""}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="wma-assistant-title"
          ref={panelRef}
        >
          <header className="wma-assistant-bar">
            <div>
              <h2 id="wma-assistant-title">Ask WeMaAd</h2>
              <p className="wma-assistant-sub">Ask about our services, process and projects</p>
            </div>
            <button
              type="button"
              className="wma-icon-btn"
              data-no-cursor=""
              onClick={() => setOpen(false)}
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            </button>
          </header>
          <p className="wma-assistant-note">Don&apos;t share personal or medical info.</p>
          <AssistantChat
            mode="site"
            active={open}
            showHandoff
            prompts={starters}
            placeholder="Ask about a service or a project"
            empty="Ask in English or Arabic."
          />
        </section>
      ) : null}
      {open ? null : (
        <button
          type="button"
          className="wma-assistant-launch"
          data-no-cursor=""
          aria-expanded="false"
          aria-controls="wma-assistant-panel"
          ref={launchRef}
          onClick={() => setOpen(true)}
        >
          Ask WeMaAd
        </button>
      )}
    </div>
  );
};

export default SiteAssistant;
