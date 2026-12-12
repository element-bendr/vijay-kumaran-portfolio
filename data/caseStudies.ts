// Case study pages. Wording follows the public case studies repo
// (github.com/element-bendr/ai-automation-case-studies) and the résumé. Keep them in step.
export type CaseStudy = {
  slug: string;
  number: string;
  title: string;
  accent: string;
  lead: string;
  facts: Array<[string, string]>;
  problem?: string;
  built: string[];
  result?: string;
  links: Array<{ label: string; url: string }>;
  code: string;
};

export const caseStudies: Record<string, CaseStudy> = {
  "kpdc-trifecta": {
    slug: "kpdc-trifecta",
    number: "01",
    title: "KPDC education",
    accent: "websites",
    lead: "Three education websites run from one staff admin panel.",
    facts: [["Ability", "Client websites with a staff approval workflow"], ["Status", "Live"], ["Hosting", "Cloudflare free plan"], ["Stack", "TypeScript · Next.js · Pages · R2 · Access"]],
    problem: "College staff needed to publish notices and photo galleries without waiting for a developer, and without anyone publishing by mistake.",
    built: [
      "Staff upload notices and photos to any of the three sites.",
      "Only authorised approvers can publish them.",
      "Cloudflare Pages hosts all four sites, R2 stores the files, and Cloudflare Access controls staff sign-in.",
    ],
    result: "70 notices and 108 gallery images live, all on Cloudflare's free plan.",
    links: [{ label: "Degree College", url: "https://www.kpcollege.in/" }, { label: "Law College", url: "https://kalyanipatillawcollege.in/" }],
    code: "Private client work; the sites are public.",
  },
  pcas: {
    slug: "pcas",
    number: "02",
    title: "PCAS, AI",
    accent: "job-search system",
    lead: "My own system for finding roles that fit, built the way I'd build one for a client.",
    facts: [["Ability", "AI where a person approves every consequential action"], ["Status", "Daily collection live"], ["Platform", "Cloudflare"], ["Stack", "TypeScript · Workers · Workflows · D1 · Workers AI"]],
    problem: "Job boards are noisy, and AI tools that apply on your behalf invent facts.",
    built: [
      "Cloudflare Workers and Workflows collect new openings daily, and a D1 database keeps the records.",
      "Scoring compares each job against verified evidence of my work.",
      "Workers AI handles only small, bounded steps.",
      "A person approves anything before it's sent.",
    ],
    result: "Daily collection is live, including 92 jobs from 23 employers in one day. Application drafting is in progress.",
    links: [],
    code: "Private, because it holds personal career data. Walkthrough on request.",
  },
  steelmade: {
    slug: "steelmade",
    number: "03",
    title: "SteelMade",
    accent: "furniture website",
    lead: "Website for a furniture business.",
    facts: [["Ability", "Business website with editable content"], ["Status", "Live"], ["Hosting", "Netlify"], ["Stack", "Next.js · TypeScript · Sanity · Cloudinary"]],
    problem: "The business needed a professional site where buyers could browse products and send enquiries.",
    built: [
      "Product and category pages.",
      "Enquiry flows.",
      "An editing system so the owners update content themselves.",
    ],
    links: [{ label: "Live site", url: "https://steelmade.co.in/" }, { label: "Code", url: "https://github.com/element-bendr/steelmade-cloudiary" }],
    code: "Public.",
  },
  e1m1: {
    slug: "e1m1",
    number: "04",
    title: "e1m1, playable",
    accent: "résumé",
    lead: "My résumé as a short 3D game in the browser.",
    facts: [["Ability", "Interactive 3D in the browser"], ["Status", "Live"], ["Hosting", "Cloudflare Worker"], ["Stack", "React · Three.js · Deploys from GitHub"]],
    built: [
      "Visitors clear an arena and read each section off a terminal.",
      "Recruiters can skip straight to the plain résumé or download a PDF.",
      "Phones get a fast text version that never loads the 3D engine.",
    ],
    links: [{ label: "Play it", url: "https://e1m1-resume.element-bendr.workers.dev" }, { label: "Read it instead", url: "https://e1m1-resume.element-bendr.workers.dev/?resume" }],
    code: "Built on GitHub; every merge deploys automatically.",
  },
  chronoquill: {
    slug: "chronoquill",
    number: "05",
    title: "ChronoQuill",
    accent: "WhatsApp scheduling",
    lead: "Scheduled WhatsApp publishing that doesn't double-post.",
    facts: [["Ability", "Reliable scheduled automation"], ["Status", "Built"], ["Runs as", "A service with a CLI"], ["Stack", "Node.js · TypeScript · SQLite · Baileys · systemd"]],
    built: [
      "Queues messages and sends them on schedule.",
      "Prevents duplicates.",
      "Recovers after a missed send.",
    ],
    links: [{ label: "Code", url: "https://github.com/element-bendr/chronoquill" }],
    code: "Public.",
  },
  newsharness: {
    slug: "newsharness",
    number: "06",
    title: "Newsharness",
    accent: "news pipeline",
    lead: "A daily news pipeline where every AI summary can be traced back to its sources.",
    facts: [["Ability", "AI news pipeline you can inspect"], ["Status", "Working prototype"], ["Platform", "Cloudflare"], ["Stack", "Agents SDK · Durable Objects · D1 · R2 · Workers AI"]],
    built: [
      "Collects stories on a schedule.",
      "Groups related stories and drafts articles.",
      "Records where each claim came from.",
    ],
    result: "Working prototype; its test suite passes.",
    links: [],
    code: "Private. Walkthrough on request.",
  },
  "artsports-content-os": {
    slug: "artsports-content-os",
    number: "07",
    title: "ArtSports",
    accent: "Content OS",
    lead: "Content planning and caption drafting for a client's Instagram.",
    facts: [["Ability", "AI content planning for a client"], ["Status", "Built"], ["Channel", "Instagram"], ["Review", "A person checks the output daily"]],
    built: [
      "Builds a posting calendar.",
      "Drafts captions with an AI model.",
      "Checks them against rules and falls back to safe defaults.",
      "A person reviews the output each day.",
    ],
    links: [],
    code: "Private client work.",
  },
  "memory-os": {
    slug: "memory-os",
    number: "08",
    title: "Memory OS",
    accent: "and Mnemos",
    lead: "Tools that help AI coding agents keep project knowledge between sessions.",
    facts: [["Ability", "Memory for AI coding agents"], ["Status", "Internal tool and prototype"], ["Memory OS", "In use in my own work"], ["Mnemos", "Not maintained"]],
    built: [
      "Memory OS stores reviewed project knowledge in Git and keeps task state separate. I use it in my own work.",
      "Mnemos was an earlier prototype for turning web pages and PDFs into reviewable notes. It is not maintained.",
    ],
    links: [],
    code: "Private. Walkthrough on request.",
  },
};
