/* eslint-disable @next/next/no-img-element */
import React from "react";
import portfolio1Data from "../../data/sections/portfolio1.json";

const PortfolioCustomColumn = () => {
  return (
    <section className="work-grid-sec portfolio section-padding pb-70">
      <div className="container">
        <div className="sec-head custom-font">
          <h6 className="wow fadeIn" data-wow-delay=".5s">
            End-to-End Projects
          </h6>
          <h3 className="wow fadeInUp" data-wow-delay=".3s">
            Products We Built.
          </h3>
          <span className="tbg text-right">Works</span>
        </div>
        <div className="work-grid">
          {portfolio1Data.map((item) => (
            <a
              className="work-card wow fadeInUp"
              data-wow-delay=".2s"
              href={item.url}
              key={item.id}
              target="_blank"
              rel="noreferrer"
            >
              <span className="work-thumb">
                <img src={item.image} alt="" loading="lazy" />
              </span>
              <span className="work-meta">
                <span className="work-title">{item.title}</span>
                <span className="work-tags">
                  {(item.tags || []).map((tag) => (
                    <span className="work-chip" key={tag}>
                      {tag}
                    </span>
                  ))}
                </span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PortfolioCustomColumn;
