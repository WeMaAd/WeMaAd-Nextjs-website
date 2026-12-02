import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";

const CompareHiringHeader = () => {
  return (
    <header
      className="pages-header page-hero compare-header bg-img valign parallaxie"
      style={{ backgroundImage: "url(/img/slid/embed-header.jpg)" }}
      data-overlay-dark="6"
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-lg-10 col-md-12">
            <div className="cont text-center">
              <h1>
                Embedded engineers vs Employer of Record vs staff augmentation:
                which should you use to hire senior developers in Egypt?
              </h1>
              <div className="path">
                <Link href="/">
                  <a>Home</a>
                </Link>
                <span>/</span>
                <Link href="/embedded-vs-eor-vs-staff-augmentation">
                  <a className="active">Embedded vs EOR</a>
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

export default CompareHiringHeader;
