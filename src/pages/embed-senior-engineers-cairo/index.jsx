import React from "react";
import Head from "next/head";
import CallToAction from "../../components/Call-to-action";
import EmbedEngineersContent from "../../components/Embed-engineers-content";
import EmbedEngineersFaq from "../../components/Embed-engineers-faq";
import EmbedEngineersHeader from "../../components/Embed-engineers-header";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import faqData from "../../data/sections/embed-engineers-faq.json";
import siteUrl from "../../data/site";

const pagePath = "/embed-senior-engineers-cairo/";
const pageUrl = `${siteUrl}${pagePath}`;
const title = "Embed Senior Software Engineers from Cairo | WeMaAd";
const description =
  "Embed senior software engineers from Cairo. Senior-only, two-week fit check, free replacement, overlap hours in the contract. $4,999 a month per senior.";

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Embed Senior Software Engineers from Cairo",
  serviceType: "Embedded software engineering",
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
  mainEntity: faqData.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const EmbedSeniorEngineersCairo = () => {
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
        <EmbedEngineersHeader />
        <EmbedEngineersContent />
        <EmbedEngineersFaq />
        <CallToAction subBG />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default EmbedSeniorEngineersCairo;
