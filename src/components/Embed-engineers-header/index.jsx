import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";

const EmbedEngineersHeader = () => {
  return (
    <header
      className="pages-header embed-header bg-img valign parallaxie"
      style={{ backgroundImage: "url(/img/slid/embed-header.jpg)" }}
      data-overlay-dark="6"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12">
            <div className="cont text-center">
              <h1>Embed senior software engineers from Cairo into your team</h1>
              <p
                style={{
                  maxWidth: "720px",
                  margin: "20px auto 0",
                  fontSize: "17px",
                }}
              >
                WeMaAd embeds senior, pre-vetted engineers from Cairo directly
                into your team. WeMaAd employs them full-time in Egypt. You
                interview the engineer who joins, and there is no subcontracting.
              </p>
              <p
                style={{
                  maxWidth: "640px",
                  margin: "16px auto 0",
                  fontSize: "17px",
                }}
              >
                Senior product engineers who join your standups, Slack, and
                sprints. WeMaAd handles HR, contracts, and management.
              </p>
              <div className="path">
                <Link href="/">
                  <a>Home</a>
                </Link>
                <span>/</span>
                <Link href="/embed-senior-engineers-cairo">
                  <a className="active">Embed Senior Engineers</a>
                </Link>
              </div>
              <div className="embed-header-actions">
                <BookCall align="center" note={false} />
                <Link href="/contact">
                  <a className="simple-btn">Get in Touch</a>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default EmbedEngineersHeader;
