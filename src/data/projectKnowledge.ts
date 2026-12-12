// Curated corpus for "Ask the work". Facts follow the résumé (github.com/element-bendr profile
// README), e1m1's content files and the public case studies repo. Keep them in step; never add
// metrics, employers or dates that are not in those sources.
export type ProjectKnowledgeRecord = {
  id: string;
  project: string;
  category: string;
  visibility: "public" | "public_sanitized";
  summary: string;
  content: string;
  sources: Array<{ label: string; path?: string; url?: string }>;
};

const CASE_STUDIES = { label: "Public case studies", url: "https://github.com/element-bendr/ai-automation-case-studies" };
const RESUME = { label: "Résumé", url: "https://e1m1-resume.element-bendr.workers.dev/?resume" };

export const projectKnowledge: ProjectKnowledgeRecord[] = [
  {
    id: "github-profile-positioning",
    project: "Vijay Kumaran",
    category: "Profile",
    visibility: "public",
    summary: "Forward Deployed AI Engineer in Mumbai, India, open to remote.",
    content:
      "Vijay Kumaran is a Forward Deployed AI Engineer based in Mumbai, India, open to remote work. He turns customer problems into working web and AI systems. Self-employed since 2014, he finds clients through referrals and takes each project from first conversation to launch. Before that, he handled client-facing security incidents at HCL and led a content team. He is open to Forward Deployed Engineer, Applied AI Engineer, Solutions Engineer and AI Product Engineer roles, plus freelance projects. Contact: element.bendr@gmail.com. Playable résumé: https://e1m1-resume.element-bendr.workers.dev. LinkedIn: https://www.linkedin.com/in/vijay-kumaran-12792616/.",
    sources: [RESUME, { label: "About page", path: "app/about/page.tsx" }],
  },
  {
    id: "experience",
    project: "Vijay Kumaran",
    category: "Experience",
    visibility: "public",
    summary: "Self-employed since Sep 2014; PhoneLane co-founder in 2013; IT Security Specialist at HCL Comnet, Dec 2009 – May 2013.",
    content:
      "Independent Web and AI Engineer, self-employed, Sep 2014 to present: builds websites, admin tools and automation for referral clients, from scoping to launch and support; added AI systems to the work in 2024, with tested outputs and human review. Co-founder and Editor, PhoneLane, 2013: co-founded a content website and ran it from editing to publishing; led five local and international writers, plus social media staff. IT Security Specialist, HCL Comnet, Dec 2009 to May 2013: monitored and handled security incidents and escalations; resolved client issues and kept consistent records. Education: BSc, Computer Science.",
    sources: [RESUME, { label: "About page", path: "app/about/page.tsx" }],
  },
  {
    id: "how-i-build",
    project: "Vijay Kumaran",
    category: "Approach and skills",
    visibility: "public",
    summary: "AI proposes, software checks. People approve what matters. Tests decide when it's done.",
    content:
      "How he builds: AI proposes, software checks — model output is validated before it changes anything. People approve what matters — publishing and sending wait for a person. Tests decide when it's done — a model saying \"done\" is not a test result. He uses AI coding tools and stays responsible for the design, the checks and the result. Skills: languages TypeScript, JavaScript, SQL, Python; web and data React, Next.js, Node.js, REST APIs, PostgreSQL; AI and cloud LLM and agent systems, Cloudflare Workers, Workflows, D1 and R2, GitHub Actions.",
    sources: [RESUME, { label: "About page", path: "app/about/page.tsx" }],
  },
  {
    id: "kpdc-trifecta",
    project: "KPDC education websites",
    category: "Client websites · Live",
    visibility: "public_sanitized",
    summary: "Three education websites run from one staff admin panel, with an approval step before anything is published.",
    content:
      "Problem: college staff needed to publish notices and photo galleries without waiting for a developer, and without anyone publishing by mistake. What he built: staff upload notices and photos to any of the three sites, and only authorised approvers can publish them. Cloudflare Pages hosts all four sites, R2 stores the files, and Cloudflare Access controls staff sign-in. Result: 70 notices and 108 gallery images live, all on Cloudflare's free plan. Stack: TypeScript, Next.js, Cloudflare Pages, R2, Access. Code: private client work; the sites are public (kpcollege.in and kalyanipatillawcollege.in).",
    sources: [{ label: "KPDC case study", path: "app/work/kpdc-trifecta/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "pcas",
    project: "PCAS",
    category: "AI job-search system · Daily collection live",
    visibility: "public_sanitized",
    summary: "His own job-search system: daily collection on Cloudflare, evidence-based scoring, and a person approves everything before it is sent.",
    content:
      "Problem: job boards are noisy, and AI tools that apply on your behalf invent facts. What he built: Cloudflare Workers and Workflows collect new openings daily, a D1 database keeps the records, and scoring compares each job against verified evidence of his work. Workers AI handles only small, bounded steps. A person approves anything before it's sent. Result: daily collection is live, including 92 jobs from 23 employers in one day. Application drafting is in progress. Stack: TypeScript, Cloudflare Workers, Workflows, D1, Workers AI, GitHub Actions. Code: private, because it holds personal career data; walkthrough on request.",
    sources: [{ label: "PCAS case study", path: "app/work/pcas/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "steelmade",
    project: "SteelMade",
    category: "Client website · Live",
    visibility: "public",
    summary: "Furniture business website with product pages, enquiry flows and owner-editable content.",
    content:
      "Problem: the business needed a professional site where buyers could browse products and send enquiries. What he built: product and category pages, enquiry flows, and an editing system so the owners update content themselves. Stack: Next.js, TypeScript, Sanity, Cloudinary, Netlify. Live at steelmade.co.in. Code is public at github.com/element-bendr/steelmade-cloudiary.",
    sources: [{ label: "SteelMade case study", path: "app/work/steelmade/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "e1m1",
    project: "e1m1",
    category: "Playable résumé · Live",
    visibility: "public",
    summary: "His résumé as a short 3D game in the browser, built with React and Three.js.",
    content:
      "Visitors clear an arena and read each section off a terminal. Recruiters can skip straight to the plain résumé or download a PDF. Phones get a fast text version that never loads the 3D engine. Stack: React, Three.js, a Cloudflare Worker, automatic deploys from GitHub. Play it at https://e1m1-resume.element-bendr.workers.dev.",
    sources: [{ label: "e1m1 case study", path: "app/work/e1m1/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "chronoquill",
    project: "ChronoQuill",
    category: "Scheduled automation · Built",
    visibility: "public",
    summary: "Scheduled WhatsApp publishing that doesn't double-post.",
    content:
      "ChronoQuill queues messages, sends them on schedule, prevents duplicates, and recovers after a missed send. It runs as a service with a command-line interface. Stack: Node.js, TypeScript, SQLite, Baileys, systemd. Code is public at github.com/element-bendr/chronoquill.",
    sources: [{ label: "ChronoQuill case study", path: "app/work/chronoquill/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "newsharness",
    project: "Newsharness",
    category: "AI news pipeline · Working prototype",
    visibility: "public_sanitized",
    summary: "A daily news pipeline where every AI summary can be traced back to its sources. Working prototype.",
    content:
      "Newsharness collects stories on a schedule, groups related ones, drafts articles and records where each claim came from. Stack: Cloudflare Agents SDK, Durable Objects, D1, R2, Workers AI. Status: working prototype; its test suite passes. Code is private; walkthrough on request.",
    sources: [{ label: "Newsharness case study", path: "app/work/newsharness/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "artsports-content-os",
    project: "ArtSports Content OS",
    category: "Client content automation · Built",
    visibility: "public_sanitized",
    summary: "Content planning and caption drafting for a client's Instagram, reviewed by a person each day.",
    content:
      "ArtSports Content OS builds a posting calendar, drafts captions with an AI model, checks them against rules and falls back to safe defaults. A person reviews the output each day. Code: private client work.",
    sources: [{ label: "ArtSports case study", path: "app/work/artsports-content-os/page.tsx" }, CASE_STUDIES],
  },
  {
    id: "memory-os",
    project: "Memory OS",
    category: "Agent memory · Internal tool and prototype",
    visibility: "public_sanitized",
    summary: "Tools that help AI coding agents keep project knowledge between sessions.",
    content:
      "Memory OS stores reviewed project knowledge in Git and keeps task state separate. He uses it in his own work. Mnemos was an earlier prototype for turning web pages and PDFs into reviewable notes; it is not maintained. Code is private; walkthrough on request.",
    sources: [{ label: "Memory OS case study", path: "app/work/memory-os/page.tsx" }, CASE_STUDIES],
  },
];
