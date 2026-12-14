import siteUrl from "./site";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "WeMaAd",
  legalName: "WeMaAd",
  foundingDate: "2024-12",
  subOrganization: {
    "@type": "Organization",
    name: "Wemaad LLC",
    address: {
      "@type": "PostalAddress",
      addressRegion: "OR",
      addressCountry: "US",
    },
  },
  url: `${siteUrl}/`,
  logo: `${siteUrl}/img/atom-logo-light.svg`,
  description:
    "WeMaAd embeds senior engineers from Cairo into your team, or builds the product end to end, for teams in the US, Europe, the GCC and MENA.",
  telephone: "+20 114 254 9787",
  founder: {
    "@type": "Person",
    name: "Abdullah Sadaqa",
    jobTitle: "CEO & Founder",
  },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cairo",
    addressCountry: "EG",
  },
  areaServed: ["United States", "Europe", "GCC", "MENA"],
  contactPoint: {
    "@type": "ContactPoint",
    email: "hello@wemaad.net",
    contactType: "customer service",
  },
  sameAs: [
    "https://www.instagram.com/wemaad.llc/",
    "https://twitter.com/WemaadL",
    "https://www.linkedin.com/company/wemaad/",
  ],
};

export default organizationSchema;
