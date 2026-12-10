import React from "react";
import AssistantChat from "../Assistant-chat";
import DemoApp from "../Demo-app";
import { assistantApiUrl } from "../../data/assistant";

const starters = [
  { label: "Book a family visit", text: "I'd like a family visit. Call me Sam." },
  { label: "Thursday at 10:00", text: "Is Dr. Noor Adel free on Thursday at 10:00?" },
  { label: "A skin check", text: "I'd like a skin check with dermatology." },
  { label: "A child visit", text: "I need a visit for a child." },
];

const ClinicDemo = () => (
  <DemoApp
    title="Try it: a demo clinic assistant"
    label="Clinic receptionist"
    badge="Demo, sample data"
    note="Fake clinic and fake bookings. Don't enter real health information."
    comingSoon={!assistantApiUrl}
  >
    <AssistantChat
      mode="clinic"
      voice
      showHandoff
      prompts={starters}
      placeholder="Ask for a fake appointment"
      empty="Ask in English or Arabic. Nothing is sent to a real clinic."
    />
  </DemoApp>
);

export default ClinicDemo;
