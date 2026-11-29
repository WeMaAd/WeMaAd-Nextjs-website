import React from "react";
import Head from "next/head";
import CallToAction from "../../components/Call-to-action";
import Footer from "../../components/Footer";
import HowWeWorkDetail from "../../components/How-we-work-detail";
import HowWeWorkHeader from "../../components/How-we-work-header";
import Navbar from "../../components/Navbar";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import siteUrl from "../../data/site";

const pageUrl = `${siteUrl}/how-we-work/`;
const title = "Build a Product | End-to-End Product Development — WeMaAd";
const description =
  "How a WeMaAd build works: discovery, architecture, build and iterate, then launch and handoff. From MVP to production, with full code and infrastructure ownership.";

const HowWeWork = () => {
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
      </Head>
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <HowWeWorkHeader />
        <HowWeWorkDetail />
        <CallToAction />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default HowWeWork;
