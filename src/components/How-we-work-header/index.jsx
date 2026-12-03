import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";

const HowWeWorkHeader = () => {
  return (
    <header
      className="pages-header page-hero bg-img valign parallaxie"
      style={{ backgroundImage: "url(/img/slid/build-header.jpg)" }}
      data-overlay-dark="6"
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="cont text-center">
              <h1>Build a Product</h1>
              <div className="path">
                <Link href="/">
                  <a>Home</a>
                </Link>
                <span>/</span>
                <Link href="/how-we-work">
                  <a className="active">Build a Product</a>
                </Link>
              </div>
              <div className="page-hero-actions">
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

export default HowWeWorkHeader;
