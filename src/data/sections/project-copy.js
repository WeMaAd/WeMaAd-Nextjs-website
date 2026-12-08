import siteUrl from "../site";

export function serviceSchema({ name, serviceType, description, path }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType,
    description,
    url: `${siteUrl}${path}`,
    provider: {
      "@type": "Organization",
      name: "WeMaAd",
      url: `${siteUrl}/`,
    },
    areaServed: ["United States", "Europe", "GCC", "MENA"],
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export const faqWhatWeBuild = {
  question: "What does WeMaAd build?",
  answer:
    "WeMaAd builds AI-powered and chat-based products end to end, with a focus on voice and chat assistants for healthcare and AI tutors, practice and assessment for education. Shapes include a 4 to 8 week MVP, an AI feature for an existing product, a larger 3 to 6 month build, ongoing build after launch, and rescue or modernisation. You own the code at handover.",
};

export const faqArabic = {
  question: "Can you build Arabic AI apps?",
  answer:
    "Yes. We build Arabic, English and bilingual assistants. Our own communication with you is in English.",
};

export const faqRescue = {
  question: "Do you rescue existing apps?",
  answer:
    "Yes. We rescue and modernise software that has become hard to change. We start with an audit, then fix, migrate or rebuild.",
};

export const directAnswers = [faqWhatWeBuild, faqArabic, faqRescue];

export const leadExperience = [
  "Our lead engineer built a case management system for community organisations.",
  "Built a medical project management system for a healthcare department.",
  "Led a team building an AI education platform with streaming LLM answers and voice (text-to-speech and speech-to-text).",
  "Designed workflow automation for medical lab case management.",
  "Integrated LLM observability and model deployment for an AI infrastructure platform.",
  "Native Arabic, full professional English.",
];

export const buildSteps = [
  {
    num: "01",
    title: "Discovery",
    body: "We learn your product, users and goals. You: tell us the first user and the one workflow that matters.",
  },
  {
    num: "02",
    title: "Architecture",
    body: "Stack, data model, integrations. You: review and approve before a line of code is written.",
  },
  {
    num: "03",
    title: "Build and iterate",
    body: "Short cycles, real progress every week. You: see working software and steer priorities.",
  },
  {
    num: "04",
    title: "Launch and handover",
    body: "Deployed to production; source code, docs and infrastructure access are yours.",
  },
];

export const buildFaqs = [
  faqWhatWeBuild,
  faqArabic,
  faqRescue,
  {
    question: "Do I need a technical person on my side?",
    answer:
      "No. Discovery and architecture are where we make the technical decisions with you.",
  },
  {
    question: "Can you work on an existing codebase?",
    answer:
      "Yes: AI features, rescue and modernisation. We start with an audit.",
  },
  {
    question: "Where do you host patient or learner data?",
    answer:
      "In the region or cloud your rules require. We plan hosting in discovery, for example in-country hosting for Saudi healthcare.",
  },
  {
    question: "Who owns the code?",
    answer: "You do, from handover.",
  },
  {
    question: "Can I add engineers later?",
    answer:
      "Yes. Senior Cairo engineers can join your team after launch. See the embed page.",
  },
  {
    question: "Which stacks?",
    answer:
      "Ruby on Rails, Next.js, React, Node.js, NestJS, Go, Python, Java, PostgreSQL, LLM and voice AI, and data and AI engineering.",
  },
];

export const healthcareFaqs = [
  faqWhatWeBuild,
  faqArabic,
  faqRescue,
  {
    question: "Does the assistant diagnose?",
    answer:
      "No. It does not diagnose or give treatment advice, and it is not a medical device. We agree what it never answers, and what it says instead, in discovery.",
  },
];

export const educationFaqs = [
  faqWhatWeBuild,
  faqArabic,
  faqRescue,
  {
    question: "Do you replace teachers?",
    answer:
      "No. We do not replace your teachers or issue official qualifications. We build the tutor, practice and assessment software. Someone on your side still supports the learners.",
  },
];
