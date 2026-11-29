import React from "react";
import faqData from "../../data/sections/embed-engineers-faq.json";

const EmbedEngineersFaq = () => {
  return (
    <section className="embed-faq section-padding sub-bg">
      <div className="container">
        <div className="sec-head custom-font text-center mb-80">
          <h6>FAQ</h6>
          <h3>Questions Buyers Ask.</h3>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-9">
            {faqData.map((item, index) => (
              <details
                key={item.id}
                className="faq-item"
                open={index === 0}
              >
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmbedEngineersFaq;
