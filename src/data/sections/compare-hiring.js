export const compareColumns = [
  "Embedded engineers (e.g. WeMaAd)",
  "Employer of Record (EOR)",
  "Staff augmentation",
  "Freelancers",
];

export const compareRows = [
  {
    label: "Who finds the engineer",
    cells: [
      "The partner proposes vetted senior engineers; you interview them",
      "You do; the EOR only employs the person you choose",
      "The vendor supplies people to your spec",
      "You do, on a marketplace or by referral",
    ],
  },
  {
    label: "Who employs them",
    cells: [
      "WeMaAd. Our embedded engineers are full-time WeMaAd employees in Egypt, and WeMaAd handles HR, contracts and payroll",
      "The EOR is the legal employer: contract, payroll, taxes, social insurance",
      "The vendor",
      "Nobody; they're self-employed contractors",
    ],
  },
  {
    label: "Who manages the day-to-day work",
    cells: [
      "Your lead sets the roadmap; the engineer works in your sprints. WeMaAd keeps performance management",
      "You do, fully",
      "You do; the vendor manages the contract",
      "You do",
    ],
  },
  {
    label: "Seniority vetting",
    cells: [
      "Senior-only; every engineer is vetted for seniority before being proposed",
      "None; the EOR doesn't assess skills",
      "Varies by vendor; ask for their process",
      "You vet them yourself",
    ],
  },
  {
    label: "If it isn't working",
    cells: [
      "Free replacement. We send a new shortlist within 5 business days. The handover is a written and recorded walkthrough from the outgoing engineer; if you want the two engineers to overlap, those days are billed at the normal rate. Two-week fit check: you pay the normal rate for the days worked and can stop with no notice and no penalty",
      "You recruit again; the EOR handles the exit under Egyptian labour law",
      "Usually a vendor replacement; check the contract",
      "You find someone new",
    ],
  },
  {
    label: "Contracts and IP",
    cells: [
      "Contract with WeMaAd. IP is assigned to you from the first commit, the code lives in your repositories, and we sign your NDA. The contract is signed by WeMaAd Egypt",
      "Employment contract through the EOR; IP terms set in your EOR agreement",
      "Contract with the vendor; check its IP assignment wording",
      "Per-freelancer contract; IP needs explicit assignment",
    ],
  },
  {
    label: "Time to start",
    cells: [
      "Fit confirmed within 48 hours of your brief; profiles within 5 business days; the start date depends on the senior's availability and their notice period",
      "Depends on the person's notice period and EOR onboarding",
      "Depends on the vendor's bench",
      "Can be fast; availability varies",
    ],
  },
  {
    label: "Typical cost model",
    cells: [
      "$4,999 a month per senior engineer: one USD invoice, no setup or recruitment fee. Minimum one engineer, a 3-month first term, then monthly with 30 days' notice",
      "Salary + employer social insurance + EOR fee. Published Egypt EOR fees run about $399–$699 per person per month (Deel and Remote list $599; source: GrowAxis comparison and Remote's Egypt page, Nov 2026)",
      "Vendor rate per person",
      "Freelancer's own rate",
    ],
  },
  {
    label: "Best for",
    cells: [
      "Product teams that want senior capacity inside their own team without hiring overhead",
      "Companies that already found the candidate and want direct control",
      "Filling defined roles or short-term capacity",
      "One-off or narrow tasks",
    ],
  },
  {
    label: "Not for",
    cells: [
      "Teams with no one on their side to set direction (get a full build instead)",
      "Teams that still need to find and vet senior engineers",
      "Teams that need a vetted senior bar and someone accountable for fit",
      "Long-running core product work that needs continuity",
    ],
  },
];

export const compareFaq = [
  {
    question:
      "What's the difference between an Employer of Record and embedded engineers in Egypt?",
    answer:
      "An Employer of Record legally employs a developer you've already found. It runs the contract, payroll, taxes and social insurance, and you manage the work. An embedded engineering partner like WeMaAd also proposes engineers vetted for seniority and handles HR, contracts and management. The engineer works inside your team's standups, tools and codebase.",
  },
  {
    question:
      "Can a US startup hire senior developers in Egypt without opening a local entity?",
    answer:
      "Yes. Through an EOR, a staff augmentation vendor or an embedded partner, the provider handles employment in Egypt, so you don't need an Egyptian company. WeMaAd embeds senior Cairo engineers and handles HR, contracts and management, with no local hiring entity required.",
  },
  {
    question: "Is embedding engineers the same as staff augmentation?",
    answer:
      "Not quite. Staff augmentation supplies people. Embedded product engineering, as WeMaAd does it, means senior-only engineers vetted before they're proposed, with WeMaAd handling HR, contracts and performance management. The engineers work directly in your codebase, sprints and client calls, not at a separate outsourced desk.",
  },
  {
    question: "When should I use an EOR instead of WeMaAd?",
    answer:
      "When you've already found and vetted the specific developer you want, and only need them legally employed in Egypt. If you still need to find senior engineers, or want a partner accountable for seniority and fit, embedding fits better.",
  },
  {
    question: "How fast can a WeMaAd engineer start?",
    answer:
      "We confirm fit within 48 hours of your brief, then propose one or two senior engineers for you to interview. The start date depends on the senior's availability and their notice period.",
  },
  {
    question: "What does it cost to embed a senior engineer from Cairo?",
    answer:
      "$4,999 a month per senior engineer, billed as one USD invoice, with no setup or recruitment fee. The minimum is one engineer. The first two weeks are a fit check: you pay for the days worked and can stop with no notice and no penalty. After a 3-month first term, the engagement rolls monthly with 30 days' notice.",
  },
  {
    question:
      "Who owns the code, and what happens if an engineer isn't the right fit?",
    answer:
      "The code is yours: IP is assigned to you from the first commit, and the code lives in your repositories. If an engineer isn't the right fit or leaves, we replace them for free and send a new shortlist within 5 business days.",
  },
];
