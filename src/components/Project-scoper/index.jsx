import React from "react";
import AssistantChat from "../Assistant-chat";
import { assistantApiUrl } from "../../data/assistant";

const ProjectScoper = () => (
  <section className="wma-clinic" aria-label="Describe your idea">
    <h2 className="custom-font compare-follow">Describe your idea</h2>
    <p className="wma-clinic-banner">
      A suggestion only. No price, no start date, and nothing is saved.
    </p>
    {assistantApiUrl ? (
      <>
        <p>
          Describe a product in a few sentences. You get a suggested first version and a project
          shape from the published list, such as a 4 to 8 week MVP. Then book the call yourself.
        </p>
        <p className="wma-assistant-note">
          Don&apos;t share private details. Messages are processed by Google&apos;s Gemini API, and on
          the free tier Google may use them to improve its products.
        </p>
        <AssistantChat
          mode="scope"
          showHandoff
          placeholder="Describe the product you want to build"
          empty="Describe an idea in English or Arabic. Nothing you type is stored."
        />
      </>
    ) : (
      <p>Demo coming soon.</p>
    )}
  </section>
);

export default ProjectScoper;
