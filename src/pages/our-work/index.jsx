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
const description =
  "Case management, healthcare software, an AI education platform, and voice features. WeMaAd has worked with companies in Switzerland.";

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
          shortAnswer="WeMaAd has worked with companies in Switzerland."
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
