import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";

const InnerHero = ({
  image = "/img/slid/build-header.jpg",
  h1,
  sub,
  crumbHref,
  crumb,
  secondary,
}) => (
  <header
    className="pages-header page-hero compare-header bg-img valign parallaxie"
    style={{ backgroundImage: `url(${image})` }}
    data-overlay-dark="6"
  >
    <div className="container">
      <div className="row justify-content-center">
        <div className="col-lg-10 col-md-12">
          <div className="cont text-center">
            <h1>{h1}</h1>
            {sub ? (
              <p
                className="compare-note"
                style={{ marginLeft: "auto", marginRight: "auto", textAlign: "center" }}
              >
                {sub}
              </p>
            ) : null}
            <div className="path">
              <Link href="/">
                <a>Home</a>
              </Link>
              <span>/</span>
              <Link href={crumbHref}>
                <a className="active">{crumb}</a>
              </Link>
            </div>
            <div className="page-hero-actions">
              <BookCall align="center" note={false} />
              {secondary ? (
                <Link href={secondary.href}>
                  <a className="simple-btn">{secondary.label}</a>
                </Link>
              ) : (
                <Link href="/contact">
                  <a className="simple-btn">Get in Touch</a>
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
);

export default InnerHero;
