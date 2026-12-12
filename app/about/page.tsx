import type { Metadata } from "next";
import { ButtonLink, PageShell, SectionLabel } from "@/components/site";
import { MotionItem, MotionSection } from "@/components/motion";
import { MaskedHeadline, MaskedLine, WordReveal } from "@/components/motion";
import { projects } from "@/data/projects";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({
  path: "/about",
  title: "About",
  description: "Vijay Kumaran, Forward Deployed AI Engineer in Mumbai. Self-employed since 2014, building web and AI systems for referral clients. Before that, IT security at HCL.",
});

const skills: Array<[string, string]> = [
  ["Languages", "TypeScript, JavaScript, SQL, Python"],
  ["Web and data", "React, Next.js, Node.js, REST APIs, PostgreSQL"],
  ["AI and cloud", "LLM and agent systems, Cloudflare Workers, Workflows, D1 and R2, GitHub Actions"],
  ["Education", "BSc, Computer Science"],
];

const approach = [
  ["01", "AI proposes, software checks.", "Model output is validated before it changes anything."],
  ["02", "People approve what matters.", "Publishing and sending wait for a person."],
  ["03", "Tests decide when it's done.", "A model saying \"done\" is not a test result."],
];

const experience: Array<{ role: string; org: string; period: string; points: string[] }> = [
  { role: "Independent Web and AI Engineer", org: "Self-employed", period: "Sep 2014 – Present", points: ["Build websites, admin tools and automation for referral clients, from scoping to launch and support.", "Added AI systems to the work in 2024, with tested outputs and human review."] },
  { role: "Co-founder and Editor", org: "PhoneLane", period: "2013", points: ["Co-founded a content website and ran it from editing to publishing.", "Led five local and international writers, plus social media staff."] },
  { role: "IT Security Specialist", org: "HCL Comnet", period: "Dec 2009 – May 2013", points: ["Monitored and handled security incidents and escalations.", "Resolved client issues and kept consistent records."] },
];

const recentProof = projects.slice(0, 5).map((p) => [p.name, p.metric]);

export default function AboutPage() {
  return <PageShell>
    <section className="bg-dark text-light"><div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:px-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16 lg:px-16 lg:py-16"><div><SectionLabel>About</SectionLabel><MaskedHeadline className="display mt-6 max-w-5xl text-[clamp(3.1rem,6vw,6rem)] leading-[.92]"><MaskedLine>Vijay Kumaran</MaskedLine></MaskedHeadline><WordReveal text="Forward Deployed AI Engineer · Mumbai or remote" className="mt-6 text-2xl text-cyan sm:text-3xl" /><p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-dark">I turn customer problems into working web and AI systems. Self-employed since 2014, I find clients through referrals and take each project from first conversation to launch. Before that, I handled client-facing security incidents at HCL and led a content team.</p><div className="mt-8 flex flex-wrap gap-3"><ButtonLink href="https://e1m1-resume.element-bendr.workers.dev" light>Play my résumé</ButtonLink><ButtonLink href="https://e1m1-resume.element-bendr.workers.dev/?resume" secondary>Read it instead</ButtonLink><ButtonLink href="mailto:element.bendr@gmail.com" secondary>Email me</ButtonLink></div><p className="mt-8 max-w-3xl border-t border-dark-line pt-4 text-sm leading-relaxed text-muted-dark">I use AI coding tools and stay responsible for the design, the checks and the result.</p></div><MotionItem className="self-end"><aside className="border-y border-dark-line py-5"><SectionLabel>Selected work</SectionLabel><ul className="mt-5 divide-y divide-dark-line">{recentProof.map(([name, proof]) => <li className="flex items-baseline justify-between gap-4 py-3" key={name}><span className="font-mono text-sm text-light">{name}</span><span className="max-w-[62%] text-right text-sm leading-relaxed text-muted-dark">{proof}</span></li>)}</ul></aside></MotionItem></div></section>
    <section id="experience" className="bg-light text-ink"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16"><SectionLabel light>Experience</SectionLabel><div className="mt-8 divide-y divide-light-line">{experience.map((e) => <div className="grid gap-4 py-6 lg:grid-cols-[1fr_1fr]" key={e.role}><div><h2 className="display text-3xl">{e.role}</h2><p className="mt-2 font-mono text-xs uppercase tracking-[.1em] text-muted-light">{e.org} · {e.period}</p></div><ul className="space-y-2 text-base leading-relaxed text-muted-light">{e.points.map((pt) => <li key={pt}>{pt}</li>)}</ul></div>)}</div></div></section>
    <section id="approach" className="bg-dark text-light"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16"><SectionLabel>How I build</SectionLabel><div className="mt-8 divide-y divide-dark-line">{approach.map(([num, title, copy]) => <div className="grid gap-4 py-6 lg:grid-cols-[72px_1fr_1fr]" key={num}><span className="font-mono text-xs text-muted-dark">{num}</span><h2 className="display text-3xl">{title}</h2><p className="max-w-md text-base leading-relaxed text-muted-dark">{copy}</p></div>)}</div></div></section>
    <section id="skills" className="bg-dark-soft text-light"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16"><SectionLabel>Skills</SectionLabel><MotionSection className="mt-8 divide-y divide-dark-line border-y border-dark-line">{skills.map(([label, list]) => <MotionItem key={label}><div className="grid gap-2 py-4 sm:grid-cols-[180px_1fr]"><span className="font-mono text-xs uppercase tracking-[.1em] text-cyan">{label}</span><span className="text-base text-muted-dark">{list}</span></div></MotionItem>)}</MotionSection></div></section>
    <section id="contact" className="bg-blue text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16"><div><SectionLabel>Open to</SectionLabel><h2 className="display mt-6 max-w-4xl text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[.95]">Forward Deployed Engineer, Applied AI Engineer, Solutions Engineer and AI Product Engineer roles, plus freelance projects.</h2><a href="mailto:element.bendr@gmail.com" className="mt-6 inline-block text-lg underline underline-offset-4">element.bendr@gmail.com</a></div><ButtonLink href="mailto:element.bendr@gmail.com" light>Email me</ButtonLink></div></section>
  </PageShell>;
}
