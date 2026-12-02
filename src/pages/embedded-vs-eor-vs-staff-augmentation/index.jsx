import React from "react";
import Head from "next/head";
import CompareHiring from "../../components/Compare-hiring";
import CompareHiringHeader from "../../components/Compare-hiring-header";
import CallToAction from "../../components/Call-to-action";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import { compareFaq } from "../../data/sections/compare-hiring";
import siteUrl from "../../data/site";

const pagePath = "/embedded-vs-eor-vs-staff-augmentation/";
const pageUrl = `${siteUrl}${pagePath}`;
const title =
  "Embedded Engineers vs EOR vs Staff Augmentation in Egypt | WeMaAd";
const description =
  "Hiring senior developers in Egypt? Compare embedded engineers, an Employer of Record, staff augmentation and freelancers: who employs, who manages, and when each fits.";

const webPageSchema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url: pageUrl,
  about: {
    "@type": "Organization",
    name: "WeMaAd",
    url: `${siteUrl}/`,
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: compareFaq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const CompareHiringPage = () => {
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <CompareHiringHeader />
        <CompareHiring />
        <CallToAction subBG />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default CompareHiringPage;
