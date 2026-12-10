import React from "react";
import AssistantChat from "../Assistant-chat";
import { assistantApiUrl } from "../../data/assistant";

const SiteAssistant = () => {
  const [mounted, setMounted] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const panelRef = React.useRef(null);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  React.useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const field = panelRef.current && panelRef.current.querySelector("input");
    if (field) field.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  if (!assistantApiUrl || !mounted) return null;

  return (
    <div className="wma-assistant">
      {open ? (
        <section
          id="wma-assistant-panel"
          className="wma-assistant-panel"
          role="dialog"
          aria-modal="false"
          aria-label="WeMaAd AI assistant"
          ref={panelRef}
        >
          <header className="wma-assistant-bar">
            <div>
              <p className="wma-assistant-kicker">AI assistant</p>
              <h2>WeMaAd assistant</h2>
            </div>
            <button type="button" data-no-cursor="" onClick={() => setOpen(false)} aria-label="Close the assistant">
              Close
            </button>
          </header>
          <p className="wma-assistant-note">
            This is an AI assistant. Answers come from this website. Don&apos;t share personal or medical details.
            Messages are processed by Google&apos;s Gemini API, and on the free tier Google may use them to improve its products.
          </p>
          <AssistantChat
            mode="site"
            showHandoff
            placeholder="Ask about a build or embedding engineers"
            empty="Ask in English or Arabic. Answers come from this website."
          />
        </section>
      ) : null}
      <button
        type="button"
        className="wma-assistant-launch"
        data-no-cursor=""
        aria-expanded={open}
        aria-controls="wma-assistant-panel"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Close assistant" : "Ask WeMaAd"}
      </button>
    </div>
  );
};

export default SiteAssistant;
