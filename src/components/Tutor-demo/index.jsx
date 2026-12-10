import React from "react";
import AssistantChat from "../Assistant-chat";
import { assistantApiUrl } from "../../data/assistant";

const lessons = [
  {
    label: "Fractions",
    text: "Teach the sample lesson on fractions, then ask me one question.",
  },
  {
    label: "The water cycle",
    text: "Teach the sample lesson on the water cycle, then ask me one question.",
  },
  {
    label: "How plants make food",
    text: "Teach the sample lesson on how plants make food, then ask me one question.",
  },
];

const TutorDemo = () => (
  <section className="wma-clinic" aria-label="Demo AI tutor">
    <h2 className="custom-font compare-follow">Try it: a demo AI tutor</h2>
    <p className="wma-clinic-banner">
      Demo with sample lessons. This is not a grade and it does not replace a teacher.
    </p>
    {assistantApiUrl ? (
      <>
        <p>
          Pick one sample topic. The tutor explains it in English or Arabic, asks one question,
          and gives feedback. It does not issue a qualification.
        </p>
        <p className="wma-assistant-note">
          Don&apos;t share personal details. Messages are processed by Google&apos;s Gemini API, and on
          the free tier Google may use them to improve its products.
        </p>
        <AssistantChat
          mode="tutor"
          prompts={lessons}
          placeholder="Or ask about the sample lesson"
          empty="Choose a sample topic above."
        />
      </>
    ) : (
      <p>Demo coming soon.</p>
    )}
  </section>
);

export default TutorDemo;
