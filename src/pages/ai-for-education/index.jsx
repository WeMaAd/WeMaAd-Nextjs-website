import React from "react";
import Footer from "../../components/Footer";
import InnerHero from "../../components/Inner-hero";
import Navbar from "../../components/Navbar";
import PageSeo from "../../components/Page-seo";
import ProjectBody from "../../components/Project-body";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import { educationFaqs, faqSchema, serviceSchema } from "../../data/sections/project-copy";
import TutorDemo from "../../components/Tutor-demo";

const path = "/ai-for-education/";
const title = "AI Tutors and Learning Features, Arabic and English | WeMaAd";
const description =
  "Chat and voice AI tutors, practice and assessment for education providers, in Arabic and English. Add a feature or start with a 4 to 8 week MVP.";
const shortAnswer =
  "WeMaAd builds chat and voice AI tutors, practice and assessment for education providers, in Arabic, English or both. We can add a feature to your product or start with a 4 to 8 week MVP.";

const Education = () => {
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
            name: "AI tutors, practice and assessment",
            serviceType: "AI learning features",
            description: shortAnswer,
            path,
          }),
          faqSchema(educationFaqs),
        ]}
      />
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <InnerHero
          h1="AI tutors, practice and assessment for education providers, in Arabic and English"
          crumbHref={path}
          crumb="Education"
          secondary={{ href: "/how-we-work/", label: "See how a build works" }}
        />
        <ProjectBody
          shortLead="Short answer."
          shortAnswer={shortAnswer}
          sections={[
            {
              heading: "What we build",
              items: [
                "A 4 to 8 week AI tutor MVP for one subject or skill, by chat or voice",
                "A practice or assessment feature added to an existing learning product",
                "A larger 3 to 6 month learning platform, plus ongoing build after launch",
                "Streaming answers and voice, in Arabic, English or both",
              ],
            },
            {
              heading: "What we don't do",
              paragraphs: [
                "No. We do not replace your teachers or issue official qualifications. We build the tutor, practice and assessment software. Someone on your side still supports the learners.",
              ],
            },
            {
              heading: "Experience",
              paragraphs: [
                "Our lead engineer led a team building an AI education platform with streaming LLM answers and voice (text-to-speech and speech-to-text). He is a native Arabic speaker.",
              ],
            },
          ]}
          beforeFaq={<TutorDemo />}
          links={[
            { href: "/how-we-work/", label: "Build a product" },
            { href: "/ai-for-healthcare/", label: "Voice and chat for healthcare" },
            { href: "/our-work/", label: "The kinds of systems we have built" },
          ]}
          faqs={educationFaqs}
        />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default Education;
