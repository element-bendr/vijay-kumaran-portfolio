import Link from "next/link";
import { ButtonLink, PageShell, SectionLabel } from "@/components/site";
import { TrackVisit } from "@/components/TrackVisit";
import { MotionItem, MotionSection } from "@/components/motion";
import { ProjectThumb } from "@/components/ProjectThumb";
import { caseStudies } from "@/data/caseStudies";

export function CaseStudyPage({ slug }: { slug: string }) {
  const c = caseStudies[slug];
  return <PageShell><TrackVisit slug={slug} />
    <section className="bg-dark text-light"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16 lg:py-16">
      <SectionLabel>Case study / {c.number}</SectionLabel>
      <h1 className="display mt-6 max-w-5xl text-[clamp(2.95rem,5.7vw,5.75rem)] leading-[.92]">{c.title}<br /><span className="text-cyan">{c.accent}</span></h1>
      <p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-dark">{c.lead}</p>
      <div className="mt-7"><ProjectThumb slug={slug} /></div>
      {c.links.length > 0 && <div className="mb-6 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs"><span className="text-muted-dark">See it:</span>{c.links.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noreferrer" className="text-cyan hover:text-white">{l.label} ↗</a>)}</div>}
      <div className="mt-7 grid gap-px border border-dark-line bg-dark-line sm:grid-cols-2 lg:grid-cols-4">{c.facts.map(([label, value]) => <div className="bg-dark p-4" key={label}><p className="font-mono text-[10px] uppercase tracking-[.12em] text-muted-dark">{label}</p><p className="mt-2 text-sm text-light">{value}</p></div>)}</div>
    </div></section>
    <section className="bg-light text-ink"><div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16">
      <MotionSection className="grid gap-10 lg:grid-cols-2">
        {c.problem && <div><SectionLabel light>Problem</SectionLabel><p className="mt-6 text-2xl leading-tight">{c.problem}</p></div>}
        <div><SectionLabel light>What I built</SectionLabel><ul className="mt-5 divide-y divide-light-line">{c.built.map((item) => <li key={item} className="py-2.5 text-base leading-relaxed text-muted-light">{item}</li>)}</ul></div>
      </MotionSection>
      <MotionSection className="mt-10 grid gap-10 border-t border-light-line pt-10 lg:grid-cols-2">
        {c.result && <div><SectionLabel light>Result</SectionLabel><p className="mt-6 text-2xl leading-tight">{c.result}</p></div>}
        <div><SectionLabel light>Code</SectionLabel><p className="mt-6 text-base leading-relaxed text-muted-light">{c.code}</p><p className="mt-6 text-base"><Link href="/work" className="text-blue hover:underline">All work →</Link></p></div>
      </MotionSection>
    </div></section>
    <section className="bg-blue text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-14 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16"><MotionItem><h2 className="display max-w-3xl text-[clamp(2.8rem,5vw,5rem)]">Hiring, or need something built?</h2></MotionItem><MotionItem><ButtonLink href="mailto:element.bendr@gmail.com" light>Email me</ButtonLink></MotionItem></div></section>
  </PageShell>;
}
