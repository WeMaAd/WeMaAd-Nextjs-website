import React from "react";
import Link from "next/link";

const EmbedEngineersHeader = () => {
  return (
    <header
      className="pages-header bg-img valign parallaxie"
      style={{ backgroundImage: "url(/img/slid/aboutUs.png)" }}
      data-overlay-dark="6"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12">
            <div className="cont text-center">
              <h1>Embed senior software engineers from Cairo into your team</h1>
              <p
                style={{
                  maxWidth: "640px",
                  margin: "20px auto 0",
                  fontSize: "17px",
                }}
              >
                Senior product engineers who join your standups, Slack, and
                sprints — or WeMaAd owns the full build end-to-end.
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
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: "20px",
                  justifyContent: "center",
                  marginTop: "35px",
                }}
              >
                <Link href="/contact">
                  <a className="btn-curve btn-lit">
                    <span>Get In Touch</span>
                  </a>
                </Link>
                <Link href="/showcase2">
                  <a className="simple-btn">See end-to-end builds &rarr;</a>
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
