import React from "react";
import Link from "next/link";
import faqData from "../../data/sections/embed-engineers-faq.json";

const compareLabel = "embedded engineers vs EOR vs staff augmentation";
const compareHref = "/embedded-vs-eor-vs-staff-augmentation/";

const FaqAnswer = ({ text }) => {
  const index = text.indexOf(compareLabel);
  if (index === -1) {
    return <p>{text}</p>;
  }
  return (
    <p>
      {text.slice(0, index)}
      <Link href={compareHref}>
        <a>{compareLabel}</a>
      </Link>
      {text.slice(index + compareLabel.length)}
    </p>
  );
};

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
                <FaqAnswer text={item.answer} />
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmbedEngineersFaq;
