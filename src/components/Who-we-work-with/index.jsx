import React from "react";
import Link from "next/link";
import BookCall from "../Book-call";
import Split from "../Split";

const WhoWeWorkWith = () => {
  return (
    <section className="services who-we-work-with section-padding sub-bg">
      <div className="container">
        <div className="sec-head custom-font text-center mb-80">
          <h6 className="wow fadeIn" data-wow-delay=".3s">
            Who We Work With
          </h6>
          <Split>
            <h3 className="wow words chars splitting" data-splitting>
              Two Ways to Work With Us.
            </h3>
          </Split>
        </div>
        <div className="row">
          <div className="col-lg-6 md-mb50 wow fadeInUp" data-wow-delay=".3s">
            <div className="item">
              <span className="icon pe-7s-display2"></span>
              <h6>
                <Link href="/how-we-work/">
                  <a>You need a product built.</a>
                </Link>
              </h6>
              <p>
                AI-powered and chat-based products, from a 4 to 8 week MVP to a
                full build, in Arabic, English or both. Healthcare and
                education are our focus.
              </p>
              <Link href="/how-we-work/">
                <a className="simple-btn mt-20">Build a product &rarr;</a>
              </Link>
            </div>
          </div>
          <div className="col-lg-6 wow fadeInUp" data-wow-delay=".5s">
            <div className="item">
              <span className="icon pe-7s-users"></span>
              <h6>
                <Link href="/embed-senior-engineers-cairo/">
                  <a>You need senior engineers.</a>
                </Link>
              </h6>
              <p>
                Senior Cairo engineers join your standups, tools and timezone.
                We handle HR, contracts and management.
              </p>
              <Link href="/embed-senior-engineers-cairo/">
                <a className="simple-btn mt-20">Embed engineers &rarr;</a>
              </Link>
            </div>
          </div>
        </div>
        <p className="text-center" style={{ marginTop: "48px" }}>
          Not sure which fits? Book 30 minutes and we&apos;ll tell you.
        </p>
        <div className="text-center">
          <BookCall align="center" note={false} />
        </div>
      </div>
    </section>
  );
};

export default WhoWeWorkWith;
