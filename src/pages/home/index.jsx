import React from "react";
import Head from "next/head";
import BlcSec from "../../components/Blc-sec";
import CallToAction from "../../components/Call-to-action";
import Clients1 from "../../components/Clients1";
import Footer from "../../components/Footer";
import IntroWithSlider2 from "../../components/Intro-with-slider2";
import Navbar from "../../components/Navbar";
import PortfolioCustomColumn from "../../components/Portfolio-custom-column";
import Services2 from "../../components/Services2";
import SkillsCircle from "../../components/Skills-circle";
import WhoWeWorkWith from "../../components/Who-we-work-with";
import VideoWithTestimonials from "../../components/Video-with-testimonials";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import organizationSchema from "../../data/organization";
import siteUrl from "../../data/site";

const Homepage2 = () => {
  const navbarRef = React.useRef(null);
  const logoRef = React.useRef(null);

  useNavbarScroll(navbarRef);

  const title = "WeMaAd | Build AI Products or Embed Senior Engineers, Cairo";
  const description =
    "Cairo senior product engineering studio. We build AI-powered and chat-based products end to end, or embed senior engineers in your team. Book a call.";

  return (
    <>
      <Head>
        <title>{title}</title>
        <link rel="canonical" href={`${siteUrl}/`} />
        <meta name="description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:url" content={`${siteUrl}/`} />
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
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
      </Head>
    <DarkTheme>
      <Navbar nr={navbarRef} lr={logoRef} />
      <IntroWithSlider2 />
      <BlcSec />
      <WhoWeWorkWith />
      <Services2 />
      <VideoWithTestimonials
        kicker="Websites and products"
        heading="What clients say about the websites and products we built."
      />
      <SkillsCircle theme="dark" subBG />
      <PortfolioCustomColumn column={3} filterPosition="center" />
      <Clients1 theme="dark" subBG />
      <CallToAction />
      <Footer />
    </DarkTheme>
    </>
  );
};

export default Homepage2;
