import React from "react";
import Link from "next/link";
import pathData from "../../data/sections/how-we-work.json";
import PathSection from "../How-we-work-path";

const buildPath = pathData.find((path) => path.id === "build");

const HowWeWorkDetail = () => (
  <section className="how-we-work-detail section-padding">
    <div className="container">
      <div id={buildPath.anchor}>
        <PathSection path={buildPath} />
      </div>
      <div id="hire" className="hire-teaser">
        <div className="row">
          <div className="col-lg-7">
            <h3 className="custom-font">
              Need senior engineers inside your team instead?
            </h3>
            <p className="mt-20">
              Senior Cairo engineers can join your standups, tools, and
              timezone. We handle HR, contracts, and management.
            </p>
            <Link href="/embed-senior-engineers-cairo">
              <a className="simple-btn mt-30">Hire an engineer &rarr;</a>
            </Link>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default HowWeWorkDetail;
