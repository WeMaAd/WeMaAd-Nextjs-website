/* eslint-disable @next/next/no-img-element */
import React from "react";
import Link from "next/link";
import Split from "../Split";
import clientsData from "../../data/sections/clients1.json";
import embedProcess from "../../data/sections/embed-process.json";
import BookCall from "../Book-call";

const embeddedClients = clientsData.filter(
  (client) => client.engagement === "embedded"
);

const EmbedEngineersContent = () => {
  return (
    <>
      <section className="intro-section section-padding pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-md-4">
              <div className="htit sm-mb30">
                <h4>What We Do</h4>
              </div>
            </div>
            <div className="col-lg-8 offset-lg-1 col-md-8">
              <div className="text">
                <Split>
                  <p className="wow txt words chars splitting" data-splitting>
                    WeMaAd embeds senior software engineers from Cairo into
                    your team. They join your standups, Slack, and sprints,
                    work in your timezone overlap, and ship on your codebase.
                    WeMaAd handles HR, contracts, and management, so you get
                    senior capacity without opening a local hiring entity. We
                    work with product teams in the US, Europe, and the
                    GCC/MENA region.
                  </p>
                </Split>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="services section-padding">
        <div className="container">
          <div className="sec-head custom-font text-center mb-80">
            <h6>Who This Is For</h6>
            <Split>
              <h3 className="wow words chars splitting" data-splitting>
                Teams That Ship.
              </h3>
            </Split>
          </div>
          <div className="row">
            {[
              "US, European, and GCC/MENA startups and product teams",
              "Need senior engineering capacity without opening a local hiring entity",
              "Want senior software engineers, Cairo-based, who ship product — not take tickets",
              "Already work in (or need) Ruby on Rails, Next.js/React, Node.js, NestJS, Go, Python, PostgreSQL, or AI/LLM integration",
            ].map((text, i) => (
              <div className="col-lg-6 md-mb30" key={i}>
                <div
                  style={{
                    display: "flex",
                    gap: "16px",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    style={{
                      color: "#1bd8eb",
                      fontSize: "20px",
                      lineHeight: 1,
                      marginTop: "4px",
                    }}
                  >
                    &#10003;
                  </span>
                  <p style={{ margin: 0 }}>{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="min-area">
        <div className="container">
          <div className="row">
            <div className="col-lg-5">
              <div className="content">
                <h4 className="custom-font">Why Embed With WeMaAd.</h4>
                <p style={{ marginTop: "20px" }}>
                  For US startups weighing Egypt developers against other
                  regions, timezone overlap, English fluency, and a
                  senior-only bar are what tends to matter most.
                </p>
              </div>
            </div>
            <div className="col-lg-6 offset-lg-1">
              <ul className="feat">
                {[
                  {
                    title: "Senior-only, pre-vetted engineers",
                    body: "No junior ticket-takers — every engineer is vetted for seniority before being proposed.",
                  },
                  {
                    title: "Dedicated, your timezone",
                    body: "Engineers work in your overlap hours, not on a shared, part-time bench.",
                  },
                  {
                    title: "Works directly with your clients",
                    body: "Engineers can join your client calls and rituals, not stay hidden behind a ticket queue.",
                  },
                  {
                    title: "HR, contracts & management on us",
                    body: "No local hiring entity required — WeMaAd handles the employment overhead.",
                  },
                  {
                    title: "Proven stacks",
                    body: "Ruby on Rails, Next.js, React, Node.js, NestJS, Go, Python, PostgreSQL, and AI/LLM integration.",
                  },
                ].map((item, i) => (
                  <li key={i}>
                    <h6>
                      <span>{i + 1}</span> {item.title}
                    </h6>
                    <p>{item.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-0">
        <div className="container">
          <div className="sec-head custom-font text-center mb-80">
            <h6>Proof</h6>
            <Split>
              <h3 className="wow words chars splitting" data-splitting>
                The Teams.
              </h3>
            </Split>
            <p
              style={{
                maxWidth: "560px",
                margin: "20px auto 0",
                textAlign: "center",
              }}
            >
              Senior engineers embedded with these teams.
            </p>
          </div>
          <div className="embed-proof-row">
            {embeddedClients.map((client) => (
              <div className="embed-client" key={client.id}>
                <div className="embed-logo">
                  {client.darkImage ? (
                    <img
                      src={client.darkImage}
                      alt=""
                      width={88}
                      height={48}
                    />
                  ) : null}
                </div>
                  <h6>
                    <a href={client.url} target="_blank" rel="noreferrer">
                      {client.name}
                    </a>
                  </h6>
                  <p>{client.place}</p>
                  {client.role ? (
                    <p className="embed-client-role">{client.role}</p>
                  ) : null}
                  {client.stack ? (
                    <ul className="embed-stack">
                      {client.stack.map((tag) => (
                        <li key={tag}>{tag}</li>
                      ))}
                    </ul>
                  ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="how-we-work-detail section-padding sub-bg">
        <div className="container">
          <div className="sec-head custom-font text-center mb-80">
            <h6>How It Works</h6>
            <Split>
              <h3 className="wow words chars splitting" data-splitting>
                The Process.
              </h3>
            </Split>
          </div>
          <div className="row">
            <div className="col-lg-7 offset-lg-1">
              {embedProcess.steps.map((step) => (
                <div
                  key={step.num}
                  className="step-row mb-40"
                  style={{
                    display: "flex",
                    gap: "30px",
                    alignItems: "flex-start",
                  }}
                >
                  <span
                    className="custom-font"
                    style={{
                      color: "#1bd8eb",
                      fontSize: "36px",
                      lineHeight: 1,
                      minWidth: "50px",
                    }}
                  >
                    {step.num}
                  </span>
                  <div>
                    <h6 className="mb-10">{step.title}</h6>
                    <p>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container">
          <div className="row">
            <div className="col-lg-8">
              <h4 className="custom-font">Prefer a full build?</h4>
              <p style={{ marginTop: "20px", maxWidth: "560px" }}>
                Hand us the whole product, from architecture through
                delivery, instead of embedding an engineer.
              </p>
              <Link href="/how-we-work#build">
                <a className="simple-btn mt-20">Prefer a full build? &rarr;</a>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding pb-0">
        <div className="container">
          <div className="row">
            <div className="col-lg-9">
              <Split>
                <h3
                  className="custom-font wow words chars splitting"
                  data-splitting
                >
                  Ready to embed senior software engineers from Cairo into
                  your team?
                </h3>
              </Split>
              <p style={{ marginTop: "20px", maxWidth: "560px" }}>
                Tell us the role, the stack, and your timezone. We&apos;ll
                confirm fit within 48 hours.
              </p>
              <div className="embed-close-actions">
                <BookCall />
                <a className="simple-btn" href="mailto:hello@wemaad.net">
                  hello@wemaad.net
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default EmbedEngineersContent;
