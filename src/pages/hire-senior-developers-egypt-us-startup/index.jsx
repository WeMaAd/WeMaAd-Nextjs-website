import React from "react";
import Head from "next/head";
import Link from "next/link";
import BookCall from "../../components/Book-call";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import siteUrl from "../../data/site";

const pagePath = "/hire-senior-developers-egypt-us-startup/";
const pageUrl = `${siteUrl}${pagePath}`;
const title = "Hire Senior Developers in Egypt for a US Startup: Staff Augmentation | WeMaAd";
const description =
  "Senior staff augmentation in Egypt for a US startup, without opening a company there. WeMaAd handles HR, contracts and management. $4,999 a month per senior.";

const gets = [
  {
    lead: "No hiring overhead.",
    rest: " WeMaAd handles HR, contracts, payroll and performance management.",
  },
  {
    lead: "US overlap in the contract.",
    rest: " At least 4 hours with the US East Coast, written into the contract.",
  },
  {
    lead: "Senior-only.",
    rest: " Every engineer is vetted for seniority before we propose anyone.",
  },
  {
    lead: "You interview them.",
    rest: " The engineer you interview is the one who joins. No subcontracting.",
  },
  {
    lead: "A paid two-week fit check.",
    rest: " You pay for the days worked and can stop with no notice and no penalty.",
  },
  {
    lead: "Free replacement.",
    rest: " A new shortlist within 5 business days.",
  },
  {
    lead: "Your code.",
    rest: " IP is yours from the first commit, and the code lives in your repositories. We sign your NDA.",
  },
  {
    lead: "Notice.",
    rest: " A 3-month first term, then monthly with 30 days' notice.",
  },
  {
    lead: "English only.",
    rest: "",
  },
];

const notFit = [
  "You already found your developer and only need them employed in Egypt. Use an EOR.",
  "Nobody on your side will direct the work.",
  "You need daily work in a language other than English.",
];

const faq = [
  {
    question:
      "Can a US startup hire senior developers in Egypt without opening a local entity?",
    answer:
      "Yes. WeMaAd employs the engineers in Egypt and handles HR, contracts and management, so no Egyptian company is needed.",
  },
  {
    question: "Do US startups contract with a US company?",
    answer:
      'Yes. WeMaAd is a registered company in Egypt (legal name "WeMaAd"), with headquarters in Cairo. Its US entity, Wemaad LLC, is registered in Oregon (Dec 2024). US startups contract and pay Wemaad LLC directly, without setting up a local entity in Egypt or managing an EOR. Senior engineers work from our studio in Cairo.',
  },
  {
    question: "How much overlap is there with US hours?",
    answer:
      "At least 4 hours with the US East Coast, written into the contract.",
  },
  {
    question: "What does it cost?",
    answer:
      "$4,999 a month per senior engineer, one USD invoice, no setup or recruitment fee. The first two weeks are a fit check you can stop with no notice.",
  },
  {
    question: "Is this staff augmentation?",
    answer:
      "Yes. This is senior staff augmentation in Egypt. WeMaAd employs the engineers in Cairo, vets every engineer for seniority before proposing anyone, and handles HR, contracts and performance management. The engineer you interview is the one who joins your team, and you direct the work.",
  },
];

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Senior staff augmentation in Egypt for a US startup",
  serviceType: "Staff augmentation",
  description,
  url: pageUrl,
  provider: {
    "@type": "Organization",
    name: "WeMaAd",
    url: `${siteUrl}/`,
  },
  areaServed: ["United States", "Europe", "GCC", "MENA"],
  offers: {
    "@type": "Offer",
    priceCurrency: "USD",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: 4999,
      priceCurrency: "USD",
      unitText: "per senior engineer per month",
    },
    description:
      "No setup or recruitment fee. Minimum one engineer. 3-month first term, then monthly with 30 days' notice.",
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const HireSeniorDevelopers = () => {
  const navbarRef = React.useRef(null);
  useNavbarScroll(navbarRef);

  return (
    <>
      <Head>
        <title>{title}</title>
        <link rel="canonical" href={pageUrl} />
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:image" content={`${siteUrl}/img/atom-logo-light.svg`} />
        <meta property="og:site_name" content="WeMaAd" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@WemaadL" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={`${siteUrl}/img/atom-logo-light.svg`} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>
      <DarkTheme>
        <Navbar nr={navbarRef} />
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
                    Hire senior developers in Egypt for a US startup, without
                    the hiring overhead
                  </h1>
                  <div className="path">
                    <Link href="/">
                      <a>Home</a>
                    </Link>
                    <span>/</span>
                    <Link href="/hire-senior-developers-egypt-us-startup">
                      <a className="active">Hire in Egypt</a>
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

        <section className="compare-copy section-padding">
          <div className="container">
            <div className="row justify-content-center">
              <div className="col-lg-9">
                <h2 className="custom-font">
                  Senior staff augmentation in Egypt
                </h2>
                <p>
                  <strong>Short answer.</strong> Embed them through WeMaAd.
                  This is staff augmentation in Egypt: WeMaAd employs, vets
                  and manages senior Cairo engineers who join your team. You
                  interview them and direct the work. You don&apos;t need an
                  Egyptian company, and you don&apos;t run payroll.
                </p>
                <p>
                  <strong>What it costs.</strong> $4,999 a month per senior
                  engineer, billed as one USD invoice. No setup or recruitment
                  fee. Minimum one engineer.
                </p>
                <h2 className="custom-font compare-follow">
                  US company, Cairo engineers
                </h2>
                <p>
                  <strong>Short answer.</strong> US startups contract and pay
                  Wemaad LLC, a US company. Senior engineers work from
                  WeMaAd&apos;s headquarters in Cairo. You do not set up a
                  local entity in Egypt, and you do not manage an EOR.
                </p>
                <ul className="compare-list">
                  <li>
                    <strong>Egypt company.</strong> WeMaAd is registered in
                    Egypt. The legal name is &quot;WeMaAd&quot;. Headquarters
                    are in Cairo.
                  </li>
                  <li>
                    <strong>US entity.</strong> Wemaad LLC is registered in
                    Oregon (Dec 2024).
                  </li>
                  <li>
                    <strong>Who you contract with.</strong> US startups
                    contract and pay Wemaad LLC directly.
                  </li>
                  <li>
                    <strong>Where the engineers work.</strong> Senior
                    engineers work from the Cairo studio and join your team.
                  </li>
                  <li>
                    <strong>No Egyptian entity or EOR.</strong> You do not
                    open a company in Egypt, and you do not manage an Employer
                    of Record.
                  </li>
                </ul>
                <h2 className="custom-font compare-follow">
                  What a US startup gets
                </h2>
                <ul className="compare-list">
                  {gets.map((item) => (
                    <li key={item.lead}>
                      <strong>{item.lead}</strong>
                      {item.rest}
                    </li>
                  ))}
                </ul>
                <h2 className="custom-font compare-follow">
                  How it compares with an Employer of Record
                </h2>
                <p>
                  An Employer of Record employs a developer you have already
                  found. You still hire and manage. Published Egypt EOR fees
                  run about $399–$699 per person per month. Deel and Remote
                  list $599 (GrowAxis comparison and Remote&apos;s Egypt page,
                  Nov 2026). Embedding is for when you still need to find
                  senior engineers.{" "}
                  <Link href="/embedded-vs-eor-vs-staff-augmentation/">
                    <a>See the full comparison</a>
                  </Link>
                  .
                </p>
                <h2 className="custom-font compare-follow">
                  When this isn&apos;t the right fit
                </h2>
                <ul className="compare-list">
                  <li>{notFit[0]}</li>
                  <li>
                    Nobody on your side will direct the work. Consider an{" "}
                    <Link href="/how-we-work/">
                      <a>end-to-end build</a>
                    </Link>
                    .
                  </li>
                  <li>{notFit[2]}</li>
                </ul>
                <p className="compare-follow">
                  Start date depends on the senior&apos;s availability and
                  notice period. We confirm fit within 48 hours of your brief.
                </p>
                <div className="embed-close-actions compare-follow">
                  <BookCall />
                  <Link href="/contact">
                    <a className="simple-btn">Get in Touch</a>
                  </Link>
                </div>
                <p className="compare-follow">
                  Or email{" "}
                  <a href="mailto:hello@wemaad.net">hello@wemaad.net</a>.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="embed-faq compare-copy section-padding sub-bg">
          <div className="container">
            <div className="sec-head custom-font text-center mb-80">
              <h6>FAQ</h6>
              <h3>Questions Buyers Ask.</h3>
            </div>
            <div className="row justify-content-center">
              <div className="col-lg-9">
                {faq.map((item) => (
                  <details key={item.question} className="faq-item">
                    <summary>{item.question}</summary>
                    <p>{item.answer}</p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </DarkTheme>
    </>
  );
};

export default HireSeniorDevelopers;
