import React from "react";
import Head from "next/head";
import NavbarFullMenu from "../../components/Navbar-full-menu/navbar-full-menu";
import ShowcasesOneCenter from "../../components/Showcases-one-center";
import DarkTheme from "../../layouts/Dark";
import siteUrl from "../../data/site";

const pageUrl = `${siteUrl}/showcase2/`;
const title = "Our Work | Embedded Teams and Products Built — WeMaAd";
const description =
  "VIU, High-Five, and Remotecoders (Switzerland) are clients where WeMaAd embedded senior engineers. Amaken, Primo, Birth Guardians Egypt, and Sitr Garments Store were built end-to-end.";

const Showcase4Dark = () => {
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
        <NavbarFullMenu />
        <ShowcasesOneCenter />
      </DarkTheme>
    </>
  );
};

export default Showcase4Dark;
