import React from "react";
import AssistantChat from "../Assistant-chat";
import DemoApp from "../Demo-app";
import { assistantApiUrl } from "../../data/assistant";

const lessons = [
  { label: "Fractions", text: "Teach the sample lesson on fractions, then ask me one question." },
  { label: "The water cycle", text: "Teach the sample lesson on the water cycle, then ask me one question." },
  { label: "How plants make food", text: "Teach the sample lesson on how plants make food, then ask me one question." },
];

const TutorDemo = () => (
  <DemoApp
    title="Try it: a demo AI tutor"
    label="Sample tutor"
    badge="Demo, sample data"
    note="Sample lesson only. Not a grade, and it does not replace a teacher."
    comingSoon={!assistantApiUrl}
  >
    <AssistantChat
      mode="tutor"
      prompts={lessons}
      placeholder="Or ask about the sample lesson"
      empty="Pick a sample topic."
    />
  </DemoApp>
);

export default TutorDemo;
