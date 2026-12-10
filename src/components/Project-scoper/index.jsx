import React from "react";
import AssistantChat from "../Assistant-chat";
import DemoApp from "../Demo-app";
import { assistantApiUrl } from "../../data/assistant";

const starters = [
  { label: "A clinic assistant", text: "I want a booking assistant for a clinic, in Arabic and English." },
  { label: "An Arabic tutor", text: "I want a tutor for one school subject, by chat." },
  { label: "A chat MVP", text: "I have an idea for a chat product and need a first version." },
  { label: "Add AI to our app", text: "We already have a product and want one AI feature added." },
];

const ProjectScoper = () => (
  <DemoApp
    title="Describe your idea"
    label="Project sketch"
    badge="Demo, sample data"
    note="A suggestion only. No price, no start date, and nothing is saved."
    comingSoon={!assistantApiUrl}
  >
    <AssistantChat
      mode="scope"
      showHandoff
      prompts={starters}
      placeholder="Describe the product you want"
      empty="Describe an idea in English or Arabic."
    />
  </DemoApp>
);

export default ProjectScoper;
