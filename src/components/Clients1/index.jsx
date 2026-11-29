/* eslint-disable @next/next/no-img-element */
import React from "react";
import Clients1Data from "../../data/sections/clients1.json";
import Split from "../Split";

const delays = [".3", ".6", ".8", ".3", ".5", ".7"];

const BrandCell = ({ item, index, theme, colClass }) => (
  <div className={`${colClass} brands`}>
    <div
      className="item wow fadeIn"
      data-wow-delay={`${delays[index] || ".3"}s`}
    >
      <div className="img">
        {item.darkImage ? (
          theme === "light" ? (
            <img src={item.lightImage} alt={item.name} loading="lazy" />
          ) : (
            <img src={item.darkImage} alt={item.name} loading="lazy" />
          )
        ) : (
          <img
            src={`data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='150' height='40'><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='32' font-weight='700' fill='white'>${item.name}</text></svg>`}
            alt={item.name}
            loading="lazy"
          />
        )}
        <Split>
          <a
            href={item.url}
            className="link words chars splitting"
            data-splitting
            target="_blank"
            rel="noreferrer"
          >
            {item.name}
          </a>
        </Split>
      </div>
    </div>
    <p className="client-caption">
      {item.name}
      {item.place ? ` · ${item.place}` : ""}
    </p>
  </div>
);

const ClientGroup = ({ title, items, theme, colClass }) => (
  <div className="client-group">
    <h6 className="custom-font client-group-label">{title}</h6>
    <div className="row bord">
      {items.map((item, index) => (
        <BrandCell
          key={item.id}
          item={item}
          index={index}
          theme={theme}
          colClass={colClass}
        />
      ))}
    </div>
  </div>
);

const Clients1 = ({ theme, subBG }) => {
  const embedded = Clients1Data.filter((item) => item.engagement === "embedded");
  const built = Clients1Data.filter((item) => item.engagement === "built");

  return (
    <section className={`clients section-padding ${subBG ? "sub-bg" : ""}`}>
      <div className="container">
        <div className="sec-head custom-font mb-50">
          <h6>Recent Clients</h6>
          <h3>
            Who We&apos;ve <br /> Worked With
          </h3>
        </div>
        <ClientGroup
          title="Senior engineers embedded · Switzerland"
          items={embedded}
          theme={theme}
          colClass="col-lg-4 col-md-4 col-6"
        />
        <ClientGroup
          title="Built end-to-end"
          items={built}
          theme={theme}
          colClass="col-lg-3 col-md-4 col-6"
        />
      </div>
    </section>
  );
};

export default Clients1;
