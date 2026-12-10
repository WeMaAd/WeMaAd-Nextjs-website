import React from "react";
import Footer from "../../components/Footer";
import InnerHero from "../../components/Inner-hero";
import Navbar from "../../components/Navbar";
import PageSeo from "../../components/Page-seo";
import ProjectBody from "../../components/Project-body";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import { faqSchema, healthcareFaqs, serviceSchema } from "../../data/sections/project-copy";
import ClinicDemo from "../../components/Clinic-demo";

const path = "/ai-for-healthcare/";
const title = "Arabic and English Voice and Chat AI for Clinics | WeMaAd";
const description =
  "Voice and chat assistants for clinics and health platforms: intake, booking and follow-up in Arabic and English. Start with a 4 to 8 week MVP.";
const shortAnswer =
  "WeMaAd builds patient-facing voice and chat assistants for clinics and health platforms: intake, booking, reminders and follow-up, with a clear handover to your staff. We can start with a 4 to 8 week MVP on one workflow.";

const Healthcare = () => {
  const navbarRef = React.useRef(null);
  useNavbarScroll(navbarRef);

  return (
    <>
      <PageSeo
        title={title}
        description={description}
        path={path}
        schemas={[
          serviceSchema({
            name: "Voice and chat assistants for healthcare providers",
            serviceType: "Healthcare voice and chat assistants",
            description: shortAnswer,
            path,
          }),
          faqSchema(healthcareFaqs),
        ]}
      />
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <InnerHero
          h1="Voice and chat assistants for healthcare providers, in Arabic and English"
          crumbHref={path}
          crumb="Healthcare"
          secondary={{ href: "/how-we-work/", label: "See how a build works" }}
        />
        <ProjectBody
          shortLead="Short answer."
          shortAnswer={shortAnswer}
          sections={[
            {
              heading: "What the assistant does",
              items: [
                "Booking, rescheduling and reminders",
                "Pre-visit intake questions",
                "Post-visit questions and follow-up, within limits you set",
                "Handover to a person with the full conversation",
              ],
            },
            {
              heading: "What it does not do",
              paragraphs: [
                "No. It does not diagnose or give treatment advice, and it is not a medical device. We agree what it never answers, and what it says instead, in discovery.",
              ],
            },
            {
              heading: "How we build it",
              items: [
                "Arabic, English or bilingual, tested on recordings of your own patients",
                "Hosting planned around your rules, for example in-country hosting for Saudi healthcare",
                "Every conversation traced, so failures can be found and fixed",
                "You own the code and the infrastructure at handover",
              ],
            },
            {
              heading: "First steps",
              ordered: [
                "4 to 8 week MVP on one workflow and one channel",
                "Add an assistant to an existing patient portal or platform",
                "Larger 3 to 6 month build across channels and specialties",
                "Ongoing build and tuning after launch",
              ],
            },
            {
              heading: "Experience",
              paragraphs: [
                "Our lead engineer has built healthcare software for a healthcare department, medical lab case-management automation, and voice and streaming LLM features on an AI education platform. He is a native Arabic speaker.",
              ],
            },
          ]}
          links={[
            { href: "/how-we-work/", label: "Build a product" },
            { href: "/ai-for-education/", label: "AI tutors for education" },
            { href: "/embed-senior-engineers-cairo/", label: "Embed senior engineers" },
          ]}
          beforeFaq={<ClinicDemo />}
          faqs={healthcareFaqs}
        />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default Healthcare;
