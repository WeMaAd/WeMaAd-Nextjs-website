import React from "react";
import Footer from "../../components/Footer";
import InnerHero from "../../components/Inner-hero";
import Navbar from "../../components/Navbar";
import PageSeo from "../../components/Page-seo";
import ProjectBody from "../../components/Project-body";
import DarkTheme from "../../layouts/Dark";
import { useNavbarScroll } from "../../hooks/useNavbarScroll";
import {
  buildFaqs,
  buildSteps,
  faqSchema,
  leadExperience,
  serviceSchema,
} from "../../data/sections/project-copy";
import ProjectScoper from "../../components/Project-scoper";

const path = "/how-we-work/";
const title = "Build an AI or Chat-Based Product: MVP to Launch | WeMaAd";
const description =
  "Senior Cairo engineers build your AI or chat-based MVP, feature or full product, in Arabic, English or both. You own the code. Book a 30-minute call.";
const shortAnswer =
  "WeMaAd is a senior product engineering studio in Cairo. We build AI-powered and chat-based products end to end, with a focus on healthcare providers and learning products, and you own the code at handover.";

const HowWeWork = () => {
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
            name: "Build an AI or chat-based product",
            serviceType: "End-to-end product development",
            description: shortAnswer,
            path,
          }),
          faqSchema(buildFaqs),
        ]}
      />
      <DarkTheme>
        <Navbar nr={navbarRef} />
        <InnerHero
          h1="Build your AI or chat-based product with a senior team from Cairo"
          sub="From a 4 to 8 week MVP to a full product, in Arabic, English or both. One senior team owns architecture, development and delivery, and you own the result."
          crumbHref="/how-we-work/"
          crumb="Build a Product"
          secondary={{
            href: "/embed-senior-engineers-cairo/",
            label: "Need engineers inside your team instead?",
          }}
        />
        <ProjectBody
          shortLead="Short answer."
          shortAnswer={shortAnswer}
          sections={[
            {
              heading: "Who it's for",
              items: [
                "Healthcare providers and health-tech founders who want patient-facing voice or chat assistants",
                "Education providers and edtech founders who want AI tutors, practice or assessment",
                "Founders and organisations with an idea and no engineering team yet",
                "Product teams that need an AI feature built into an existing product, or software rescued and modernised",
              ],
            },
            {
              heading: "How we engage",
              items: [
                "4 to 8 week MVP: one workflow, one channel, in front of real users",
                "AI feature for an existing product: scoped, built inside your stack, handed over",
                "Larger 3 to 6 month build: multi-channel product with integrations",
                "Ongoing build and support after launch",
                "Rescue and modernisation: audit first, then fix, migrate or rebuild",
              ],
            },
            {
              heading: "What we build",
              items: [
                "Voice and chat assistants, with streaming answers, in Arabic, English or both",
                "Speech-to-text and text-to-speech features, tested on your own users' recordings",
                "SaaS products: subscription billing, multi-tenancy, admin dashboards",
                "Observability: every AI conversation traced so failures can be found and fixed",
                "APIs and backends: new, or extending an existing one",
              ],
            },
          ]}
          steps={buildSteps}
          experience={leadExperience}
          own="Source code, documentation and infrastructure access from handover. IP is yours; we sign your NDA."
          links={[
            { href: "/ai-for-healthcare/", label: "Voice and chat for healthcare" },
            { href: "/ai-for-education/", label: "AI tutors for education" },
            { href: "/our-work/", label: "The kinds of systems we have built" },
          ]}
          beforeFaq={
            <>
              <ProjectScoper />
              <h2 className="custom-font compare-follow">Try a working AI product we built</h2>
              <p>
                AIssist is an AI-powered task manager, a to-do list that thinks ahead. It
                organizes tasks by project and priority, and uses Gemini to suggest the tasks
                you missed. Sign in with Google. Free, no credit card.
              </p>
              <p>Built with Next.js 14, Convex, NextAuth, Gemini and TypeScript.</p>
              <div className="embed-close-actions">
                <div className="book-call">
                  <a
                    className="btn-curve btn-lit"
                    href="https://aissist.wemaad.net"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Try AIssist</span>
                  </a>
                </div>
                <a
                  className="simple-btn"
                  href="https://github.com/Dark-Developer93/aissist"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Source
                </a>
              </div>
              <h2 className="custom-font compare-follow">WeMaAd Invoice, our own invoicing app</h2>
              <p>
                WeMaAd Invoice is our own app for freelancers and small businesses. It creates
                invoices in English or Arabic, emails them to clients automatically, and includes
                recurring invoices, payment tracking, and analytics. You can start free.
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
              <div className="embed-close-actions">
                <div className="book-call">
                  <a
                    className="btn-curve btn-lit"
                    href="https://invoice.wemaad.net"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open WeMaAd Invoice</span>
                  </a>
                </div>
              </div>
            </>
          }
          faqs={buildFaqs}
        />
        <Footer />
      </DarkTheme>
    </>
  );
};

export default HowWeWork;
