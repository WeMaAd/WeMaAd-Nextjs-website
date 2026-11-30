import React from "react";
import Head from "next/head";
import ContactHeader from "../../components/Contact-header";
import ContactWithMap from "../../components/Contact-with-map";
import Footer from "../../components/Footer";
import Navbar from "../../components/Navbar";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import siteUrl from "../../data/site";

const pageUrl = `${siteUrl}/contact/`;
const title = "Contact WeMaAd | Hire Senior Cairo Engineers or Start a Build";
const description =
  "Book a 30-minute call with WeMaAd, or write via hello@wemaad.net, WhatsApp, or LinkedIn. For teams in the US, Europe, the GCC and MENA.";

const Contact = () => {
  const fixedHeader = React.useRef(null);
  const MainContent = React.useRef(null);
  const navbarRef = React.useRef(null);

  useNavbarScroll(navbarRef);

  React.useEffect(() => {
    const interval = setInterval(() => {
      if (fixedHeader.current) {
        var slidHeight = fixedHeader.current.offsetHeight;
      }
      if (MainContent.current) {
        MainContent.current.style.marginTop = slidHeight + "px";
      }
    }, 1000);
    return () => clearInterval(interval);
  }, []);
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
        <ContactHeader sliderRef={fixedHeader} />
        <div className="main-content" ref={MainContent}>
          <ContactWithMap />
          <Footer />
        </div>
      </DarkTheme>
    </>
  );
};

export default Contact;
