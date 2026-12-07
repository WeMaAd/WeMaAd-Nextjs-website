import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";
import {
  compareColumns,
  compareEorNote,
  compareFaq,
  compareRows,
} from "../../data/sections/compare-hiring";

const which = [
  {
    lead: "Already found the developer?",
    rest: " Use an Employer of Record (EOR). It employs them legally in Egypt. You still hire and manage them.",
  },
  {
    lead: "Need people to take tasks from your team?",
    rest: " Use staff augmentation. A vendor supplies developers to your spec.",
  },
  {
    lead: "Want senior engineers inside your team, without the hiring overhead?",
    rest: " Use embedded engineers. That's what WeMaAd does from Cairo.",
  },
];

const youGet = [
  {
    lead: "$4,999 a month",
    rest: " per senior. No setup or recruitment fee. Minimum one engineer.",
  },
  {
    lead: "3-month first term",
    rest: ", then monthly with 30 days' notice.",
  },
  {
    lead: "Two-week fit check.",
    rest: " You pay for the days worked and can stop with no notice.",
  },
  {
    lead: "Free replacement.",
    rest: " New shortlist within 5 business days. Handover is written and recorded. Overlap days are billed at the normal rate.",
  },
  {
    lead: "Your IP from the first commit.",
    rest: " Code lives in your repos. We sign your NDA. The contract is with WeMaAd Egypt.",
  },
  {
    lead: "The engineer you interview is the one who joins.",
    rest: " No subcontracting.",
  },
  {
    lead: "Overlap in the contract.",
    rest: " A full working day with Europe and the Gulf. At least 4 hours with the US East Coast.",
  },
  {
    lead: "",
    rest: "Start date depends on the senior's availability and notice period.",
  },
];

const rightFit = [
  "A product team in the US, Europe, the GCC or MENA that needs senior engineers without a local hiring entity.",
  "A CTO, tech lead or product owner on your side owns the roadmap. Engineers work in your standups, Slack, sprints and codebase.",
  "Your stack is, or will be, Ruby on Rails, Next.js/React, Node.js, NestJS, Go, Python, Java, PostgreSQL, AI/LLM integration, or data and AI engineering.",
  "You want seniors who ship product, not junior ticket-takers.",
  "You work in English. WeMaAd works in English only.",
];

const steps = [
  {
    title: "Brief us.",
    body: "Role, stack, team. We confirm fit within 48 hours.",
  },
  {
    title: "We match.",
    body: "We propose one or two seniors. You interview them like a direct hire. No subcontracting.",
  },
  {
    title: "They join your team.",
    body: "Your tools, your timezone, your clients. Overlap is written into the contract.",
  },
  {
    title: "We handle the rest.",
    body: "HR, contracts, payroll and performance management.",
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
                <strong>Which should you use?</strong>
              </p>
              <ul className="compare-list">
                {which.map((item) => (
                  <li key={item.lead}>
                    <strong>{item.lead}</strong>
                    {item.rest}
                  </li>
                ))}
              </ul>
              <p className="compare-follow">
                None of these requires you to open a company in Egypt.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <h2 className="custom-font">Compared</h2>
              <p className="compare-swipe">Swipe sideways to see all four options.</p>
              <div className="compare-scroll">
                <table className="compare-table">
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
                        {row.cells.map((cell, index) => (
                          <td key={`${row.label}-${index}`}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="compare-note">{compareEorNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="compare-copy section-padding sub-bg">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-9">
              <h2 className="custom-font">What you get with WeMaAd</h2>
              <ul className="compare-list">
                {youGet.map((item) => (
                  <li key={item.rest}>
                    {item.lead ? <strong>{item.lead}</strong> : null}
                    {item.rest}
                  </li>
                ))}
              </ul>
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
                  <strong>You already found your developer</strong> and only need
                  them employed in Egypt. Use an EOR.
                </li>
                <li>
                  <strong>Nobody on your side will direct the work.</strong>{" "}
                  <Link href="/how-we-work/">
                    <a>End-to-end build</a>
                  </Link>{" "}
                  instead, where WeMaAd owns discovery, architecture, build and
                  launch.
                </li>
                <li>
                  <strong>
                    You need daily work in a language other than English.
                  </strong>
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
              <h2 className="custom-font">How it works</h2>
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

      <section className="embed-faq compare-copy section-padding">
        <div className="container">
          <div className="sec-head custom-font text-center mb-80">
            <h6>FAQ</h6>
            <h3>Questions Buyers Ask.</h3>
          </div>
          <div className="row justify-content-center">
            <div className="col-lg-9">
              {compareFaq.map((item) => (
                <details key={item.question} className="faq-item">
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                  {item.question ===
                  "Can a US startup hire senior developers in Egypt without opening a local entity?" ? (
                    <p>
                      <Link href="/hire-senior-developers-egypt-us-startup/">
                        <a>Hire senior developers in Egypt for a US startup</a>
                      </Link>
                    </p>
                  ) : null}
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
