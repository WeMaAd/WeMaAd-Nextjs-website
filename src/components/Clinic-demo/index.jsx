import React from "react";
import AssistantChat from "../Assistant-chat";
import { assistantApiUrl } from "../../data/assistant";

const ClinicDemo = () => (
  <section className="wma-clinic" aria-label="Demo clinic assistant">
    <h2 className="custom-font compare-follow">Try it: a demo clinic assistant</h2>
    <p className="wma-clinic-banner">Demo with fake data. Don&apos;t enter real health information.</p>
    {assistantApiUrl ? (
      <>
        <p>
          This is a pretend clinic, Lumen Demo Clinic, with made-up doctors and time slots.
          It confirms a fake booking and sends nothing real. It will not diagnose or give treatment advice.
        </p>
        <p className="wma-assistant-note">
          Type, or use Speak for a short voice note in English or Arabic. Don&apos;t share personal or
          medical details. Messages and audio are processed by Google&apos;s Gemini API, and on the
          free tier Google may use them to improve its products.
        </p>
        <AssistantChat
          mode="clinic"
          voice
          showHandoff
          placeholder="Ask for a fake appointment, in English or Arabic"
          empty="Ask for a fake appointment in English or Arabic."
        />
      </>
    ) : (
      <p>Demo coming soon.</p>
    )}
  </section>
);

export default ClinicDemo;
