import React from "react";
import Split from "../Split";

const AboutIntro = () => {
  return (
    <section className="intro-section section-padding pb-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 col-md-4">
            <div className="htit sm-mb30">
              <h4>Who we are</h4>
            </div>
          </div>
          <div className="col-lg-8 offset-lg-1 col-md-8">
            <div className="text">
              <Split>
                <p className="wow txt words chars splitting" data-splitting>
                  WeMaAd is a Cairo software studio for product teams in the
                  US, Europe, the GCC and MENA. We embed senior engineers into an
                  existing team, or we build the product from MVP to
                  production. Standups, written updates, and client calls are
                  in English.
                </p>
              </Split>
              <p style={{ marginTop: "20px" }}>
                WeMaAd is a registered company in Egypt, with a US entity, Wemaad
                LLC, registered in Oregon, USA. Our studio and engineers are in
                Cairo.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutIntro;
