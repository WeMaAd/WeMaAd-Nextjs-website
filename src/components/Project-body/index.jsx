import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";

const ProjectBody = ({
  shortLead,
  shortAnswer,
  products = [],
  sections = [],
  steps = [],
  experience = [],
  own,
  links = [],
  faqs = [],
  afterFaq = null,
  afterProducts = null,
  beforeFaq = null,
}) => (
  <>
    <section className="compare-copy section-padding">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-9">
            <p>
              <strong>{shortLead}</strong> {shortAnswer}
            </p>
            {products.length ? (
              <>
                <h2 className="custom-font compare-follow">Products we built</h2>
                <ul className="built-products">
                  {products.map((product) => (
                    <li key={product.name}>
                      <a href={product.url} target="_blank" rel="noopener noreferrer">
                        {product.image ? (
                          // next/image's default loader cannot run during `next export`.
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={product.image}
                            alt={product.name}
                            width={product.width}
                            height={product.height}
                          />
                        ) : null}
                        <h3>{product.name}</h3>
                      </a>
                      <p>{product.place}</p>
                      {product.type ? <p>{product.type}</p> : null}
                      {product.description ? <p>{product.description}</p> : null}
                    </li>
                  ))}
                </ul>
                {afterProducts}
              </>
            ) : null}
            {sections.map((section) => (
              <div key={section.heading}>
                <h2 className="custom-font compare-follow">{section.heading}</h2>
                {section.paragraphs
                  ? section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))
                  : null}
                {section.items ? (
                  <ul className="compare-list">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
                {section.ordered ? (
                  <ol className="compare-steps">
                    {section.ordered.map((item, index) => (
                      <li key={item}>
                        <span>{index + 1}</span>
                        <p>{item}</p>
                      </li>
                    ))}
                  </ol>
                ) : null}
              </div>
            ))}
            {steps.length ? (
              <>
                <h2 className="custom-font compare-follow">How it works</h2>
                <ol className="compare-steps">
                  {steps.map((step) => (
                    <li key={step.num}>
                      <span>{step.num}</span>
                      <p>
                        <strong>{step.title}.</strong> {step.body}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            ) : null}
            {experience.length ? (
              <>
                <h2 className="custom-font compare-follow">Experience</h2>
                <ul className="compare-list">
                  {experience.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            ) : null}
            {own ? (
              <>
                <h2 className="custom-font compare-follow">What you own</h2>
                <p>{own}</p>
              </>
            ) : null}
            {beforeFaq}
            {links.length ? (
              <p className="compare-follow">
                {links.map((link, index) => (
                  <React.Fragment key={link.href}>
                    {index > 0 ? " · " : null}
                    <Link href={link.href}>
                      <a>{link.label}</a>
                    </Link>
                  </React.Fragment>
                ))}
              </p>
            ) : null}
            <div className="embed-close-actions compare-follow">
              <BookCall />
              <Link href="/contact">
                <a className="simple-btn">Get in Touch</a>
              </Link>
            </div>
            <p className="compare-follow">
              Or email <a href="mailto:hello@wemaad.net">hello@wemaad.net</a>.
            </p>
          </div>
        </div>
      </div>
    </section>
    {faqs.length ? (
    <section className="embed-faq compare-copy section-padding sub-bg">
      <div className="container">
        <div className="sec-head custom-font text-center mb-80">
          <h6>FAQ</h6>
          <h3>Questions Buyers Ask.</h3>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-9">
            {faqs.map((item) => (
              <details key={item.question} className="faq-item">
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
                {item.question === "Can I add engineers later?" ? (
                  <p>
                    <Link href="/embed-senior-engineers-cairo/">
                      <a>Embed senior engineers</a>
                    </Link>
                  </p>
                ) : null}
              </details>
            ))}
            {afterFaq}
          </div>
        </div>
      </div>
    </section>
    ) : null}
  </>
);

export default ProjectBody;
