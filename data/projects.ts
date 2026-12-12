// Project list. Wording follows the résumé (github.com/element-bendr profile README) and the
// public case studies repo (github.com/element-bendr/ai-automation-case-studies). Keep them in step:
// if a fact changes there, change it here too. Live work first; prototypes labelled as prototypes.
export type Project = {
  slug: string;
  index: string;
  name: string;
  category: string;
  bucket: "Client work" | "Own builds";
  description: string;
  metric: string;
  proof: string;
  href: string;
};

export const projects: Project[] = [
  {
    slug: "kpdc-trifecta",
    index: "01",
    name: "KPDC education websites",
    category: "Client websites with a staff approval workflow · Live",
    bucket: "Client work",
    description: "Three sites run from one staff admin panel. Staff upload notices and photos, and only authorised approvers can publish.",
    metric: "70 notices and 108 gallery images are live on free-tier hosting.",
    proof: "TypeScript · Next.js · Cloudflare Pages · R2 · Access",
    href: "/work/kpdc-trifecta",
  },
  {
    slug: "pcas",
    index: "02",
    name: "PCAS, AI job-search system",
    category: "AI where a person approves every consequential action · Daily collection live",
    bucket: "Own builds",
    description: "Runs on Cloudflare and collects new openings daily. Evidence-based scoring is built and tested. Designed so a person approves everything before it is sent.",
    metric: "92 jobs from 23 employers collected in one day. Application drafting is in progress.",
    proof: "TypeScript · Cloudflare Workers · Workflows · D1 · Workers AI · GitHub Actions",
    href: "/work/pcas",
  },
  {
    slug: "steelmade",
    index: "03",
    name: "SteelMade",
    category: "Business website with editable content · Live",
    bucket: "Client work",
    description: "Furniture business website built with Next.js, Sanity for editing and Cloudinary for images.",
    metric: "Product and category pages, enquiry flows, and content the owners update themselves.",
    proof: "Next.js · TypeScript · Sanity · Cloudinary · Netlify",
    href: "/work/steelmade",
  },
  {
    slug: "e1m1",
    index: "04",
    name: "e1m1",
    category: "Interactive 3D in the browser · Live",
    bucket: "Own builds",
    description: "A 3D résumé that runs in the browser, built with React and Three.js.",
    metric: "Recruiters can skip to the plain résumé or a PDF. Phones get a fast text version.",
    proof: "React · Three.js · Cloudflare Workers · Deploys from GitHub",
    href: "/work/e1m1",
  },
  {
    slug: "chronoquill",
    index: "05",
    name: "ChronoQuill",
    category: "Reliable scheduled automation · Built",
    bucket: "Own builds",
    description: "Scheduled WhatsApp publishing that prevents duplicates and recovers after failures.",
    metric: "Runs as a service with a command-line interface. Code is public.",
    proof: "Node.js · TypeScript · SQLite · Baileys · systemd",
    href: "/work/chronoquill",
  },
  {
    slug: "newsharness",
    index: "06",
    name: "Newsharness",
    category: "AI news pipeline you can inspect · Working prototype",
    bucket: "Own builds",
    description: "A daily news pipeline where every AI summary can be traced back to its sources.",
    metric: "Working prototype; its test suite passes.",
    proof: "Cloudflare Agents SDK · Durable Objects · D1 · R2 · Workers AI",
    href: "/work/newsharness",
  },
  {
    slug: "artsports-content-os",
    index: "07",
    name: "ArtSports Content OS",
    category: "AI content planning for a client · Built",
    bucket: "Client work",
    description: "Content planning and caption drafting for a client's Instagram.",
    metric: "A person reviews the output each day. Private client work.",
    proof: "Posting calendar · AI caption drafts · Rule checks · Safe fallbacks",
    href: "/work/artsports-content-os",
  },
  {
    slug: "memory-os",
    index: "08",
    name: "Memory OS",
    category: "Memory for AI coding agents · Internal tool",
    bucket: "Own builds",
    description: "Helps AI coding agents keep project knowledge between sessions.",
    metric: "I use it in my own work. Mnemos, an earlier prototype, is not maintained.",
    proof: "Git-reviewed project knowledge · Separate task state",
    href: "/work/memory-os",
  },
];
