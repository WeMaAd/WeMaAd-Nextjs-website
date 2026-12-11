import React from "react";
import Footer from "../../components/Footer";
import InnerHero from "../../components/Inner-hero";
import Navbar from "../../components/Navbar";
import PageSeo from "../../components/Page-seo";
import ProjectBody from "../../components/Project-body";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import { leadExperience } from "../../data/sections/project-copy";

const path = "/our-work/";
const title = "Our Work | Systems We Have Built | WeMaAd";
const experienceLine =
  "WeMaAd has built products for companies in the US, the UAE and Egypt, and worked with companies in Switzerland.";
const description = `${experienceLine} Case management, healthcare software, an AI education platform, and voice features.`;

const builtProducts = [
  {
    name: "Sitr Garments Store",
    place: "UAE",
    description: "Built end-to-end",
    url: "https://sitrstore.com",
    image: "/img/portfolio/full/sitrstore.jpg",
    width: 1581,
    height: 875,
  },
  {
    name: "Amaken",
    place: "Egypt, a real estate project",
    description: "Built end-to-end",
    url: "https://amaken.life/",
    image: "/img/portfolio/full/amaken-banner.png",
    width: 1902,
    height: 905,
  },
  {
    name: "Primo",
    place: "US",
    type: "No-code AI website builder",
    description: "Built end-to-end",
    url: "https://primo.build",
    image: "/img/portfolio/full/primo-banner.png",
    width: 1902,
    height: 903,
  },
  {
    name: "Birth Guardians Egypt",
    place: "Egypt",
    description: "Built end-to-end",
    url: "https://birthguardians-eg.org/",
    image: "/img/portfolio/full/BirthGuardiansEgypt2.png",
    width: 1673,
    height: 748,
  },
];

const OurWork = () => {
  const navbarRef = React.useRef(null);
  useNavbarScroll(navbarRef);

  return (
    <>
      <PageSeo title={title} description={description} path={path} />
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <InnerHero
          h1="The kinds of systems we have built"
          crumbHref={path}
          crumb="Our Work"
          secondary={{ href: "/how-we-work/", label: "Build a product" }}
        />
        <ProjectBody
          shortLead="Past work."
          shortAnswer={experienceLine}
          products={builtProducts}
          afterProducts={
            <>
              <p className="compare-follow">
                <strong>Our own products.</strong>{" "}
                <a
                  href="https://aissist.wemaad.net"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Try AIssist
                </a>
                {" · "}
                <a
                  href="https://invoice.wemaad.net"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  WeMaAd Invoice
                </a>
              </p>
              <a
                className="own-product-shot"
                href="https://invoice.wemaad.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* next/image's default loader cannot run during `next export`. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/img/portfolio/full/wemaad-invoice.jpg"
                  alt="WeMaAd Invoice, bilingual invoices in English and Arabic"
                  width={1902}
                  height={805}
                />
              </a>
            </>
          }
          sections={[
            {
              heading: "Kinds of systems",
              items: leadExperience,
            },
          ]}
          links={[
            { href: "/how-we-work/", label: "Build a product" },
            { href: "/ai-for-healthcare/", label: "Voice and chat for healthcare" },
            { href: "/ai-for-education/", label: "AI tutors for education" },
            { href: "/embed-senior-engineers-cairo/", label: "Embed senior engineers" },
          ]}
          faqs={[]}
        />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default OurWork;
