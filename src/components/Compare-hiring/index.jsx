import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";
import {
  compareColumns,
  compareFaq,
  compareRows,
} from "../../data/sections/compare-hiring";

const rightFit = [
  "You're a product team in the US, Europe, the GCC or MENA, and you need senior engineering capacity without opening a local hiring entity.",
  "Someone on your side, such as a CTO, tech lead or product owner, owns the roadmap, and you want engineers who work inside your standups, Slack, sprints and codebase.",
  "Your stack is, or will be, Ruby on Rails, Next.js/React, Node.js, NestJS, Go, Python, PostgreSQL, or AI/LLM integration.",
  "You want senior engineers who ship product, not junior ticket-takers.",
  "You work in English. WeMaAd works in English only: standups, written updates and client calls.",
];

const steps = [
  {
    title: "Brief us.",
    body: "Tell us the role, the stack and the team context. We'll confirm fit within 48 hours.",
  },
  {
    title: "We match.",
    body: "We propose one or two engineers from our senior pool. You interview them just like a direct hire. The engineer you interview is the engineer who joins, with no subcontracting.",
  },
  {
    title: "The engineer joins your team.",
    body: "They work in your tools and your timezone, with your clients. Overlap is a full working day with Europe and the Gulf, and at least 4 hours with the US East Coast, written into the contract.",
  },
  {
    title: "We handle the rest.",
    body: "HR, contracts, payroll and performance management stay with us.",
  },
];

const CompareHiring = () => {
  return (
    <>
      <section className="compare-copy section-padding pb-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <p>
                <strong>Short answer:</strong> Use an{" "}
                <strong>Employer of Record (EOR)</strong> if you&apos;ve already
                found the developer and just need someone to employ them legally
                in Egypt. Use <strong>staff augmentation</strong> if you want a
                vendor to supply developers who take tasks from your team. Use{" "}
                <strong>embedded engineers</strong> if you want a partner to vet
                for seniority, handle HR, contracts and management, and put senior
                engineers who ship product inside your standups, tools and
                codebase. That last model is what WeMaAd does from Cairo for
                product teams in the US, Europe, the GCC and MENA.
              </p>
              <p>
                None of the three requires you to open a company in Egypt. The
                difference is{" "}
                <strong>
                  who finds the engineer, who employs them, and who answers for
                  the quality of the work.
                </strong>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h2 className="custom-font">
                The four ways to hire senior developers in Egypt, compared
              </h2>
              <p className="compare-swipe">Swipe sideways to see all four options.</p>
              <div className="compare-scroll">
                <table className="compare-table">
                  <caption className="compare-caption">
                    Four ways to hire senior developers in Egypt: who finds the
                    engineer, who employs them, and who manages the work.
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col"> </th>
                      {compareColumns.map((column) => (
                        <th key={column} scope="col">
                          {column}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {compareRows.map((row) => (
                      <tr key={row.label}>
                        <th scope="row">{row.label}</th>
                        {row.cells.map((cell) => (
                          <td key={cell}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding sub-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <h2 className="custom-font">
                Embedded engineers vs staff augmentation: what&apos;s actually
                different?
              </h2>
              <p>
                On paper they look alike: both put outside engineers into your
                team. The difference is what the partner owns. With WeMaAd, every
                engineer is vetted for seniority before being proposed. WeMaAd
                handles HR, contracts, payroll and performance management. The
                engineer works directly in your codebase, sprints and client
                calls, not at a separate outsourced desk. Engineers are dedicated
                to your team in your overlap hours, not on a shared, part-time
                bench.
              </p>
              <h2 className="custom-font compare-follow">
                Embedded engineers vs an EOR: when is an EOR the better choice?
              </h2>
              <p>
                If you&apos;ve already interviewed and picked a specific developer
                in Egypt, an EOR is usually the simplest, cheapest way to employ
                them legally. It covers the employment, not the hiring or the
                quality. If you still need to find senior engineers, or you want
                someone accountable for seniority and fit, an embedded partner
                covers what an EOR doesn&apos;t.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <h2 className="custom-font">When WeMaAd is the right fit</h2>
              <ul className="compare-list">
                {rightFit.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="compare-follow">
                <strong>Proof:</strong> WeMaAd has embedded senior engineers with
                three teams in Switzerland: <strong>VIU</strong> (full stack,
                about two years), <strong>High-Five</strong> (full stack, about
                one year, an education platform) and <strong>Remotecoders</strong>{" "}
                (full stack, about three years).
              </p>
              <h2 className="custom-font compare-follow">
                When WeMaAd isn&apos;t the right fit
              </h2>
              <ul className="compare-list">
                <li>
                  <strong>You&apos;ve already found your developer</strong> and
                  only need them employed legally in Egypt. An EOR is the more
                  direct tool.
                </li>
                <li>
                  <strong>Nobody on your side will direct the work.</strong> Hand
                  WeMaAd the whole product instead with an{" "}
                  <Link href="/how-we-work/">
                    <a>end-to-end build</a>
                  </Link>
                  , where WeMaAd owns discovery, architecture, build and launch.
                </li>
                <li>
                  <strong>You need daily work in a language other than English.</strong>{" "}
                  WeMaAd works in English only.
                </li>
                <li>
                  <strong>The lowest hourly rate is your deciding factor.</strong>{" "}
                  WeMaAd is senior-only.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding sub-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <h2 className="custom-font">How embedding with WeMaAd works</h2>
              <ol className="compare-steps">
                {steps.map((step, index) => (
                  <li key={step.title}>
                    <span>{index + 1}</span>
                    <p>
                      <strong>{step.title}</strong> {step.body}
                    </p>
                  </li>
                ))}
              </ol>
              <h3 className="custom-font compare-follow">Ready to talk it through?</h3>
              <div className="embed-close-actions">
                <BookCall />
                <Link href="/contact">
                  <a className="simple-btn">Get in Touch</a>
                </Link>
              </div>
              <p className="compare-follow">
                Or email <a href="mailto:hello@wemaad.net">hello@wemaad.net</a>.
                Tell us the role, the stack and your timezone, and we&apos;ll
                confirm fit within 48 hours.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="embed-faq compare-copy section-padding">
        <div className="container">
          <div className="sec-head custom-font text-center mb-80">
            <h6>FAQ</h6>
            <h3>Questions Buyers Ask.</h3>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-9">
              {compareFaq.map((item, index) => (
                <details key={item.question} className="faq-item" open={index === 0}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CompareHiring;
