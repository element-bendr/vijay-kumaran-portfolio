import type { Metadata } from "next";
import { ButtonLink, PageShell, SectionLabel } from "@/components/site";
import { MaskedHeadline, MaskedLine, MotionItem } from "@/components/motion";
import { WorkFilter } from "@/components/WorkFilter";
import { projects } from "@/data/projects";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({
  path: "/work",
  title: "Work",
  description: "Client websites, automation and AI systems by Vijay Kumaran. Live work first; prototypes are labelled as prototypes.",
});

export default function WorkPage() {
  return <PageShell>
    <section className="bg-dark text-light"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16 lg:py-16"><SectionLabel>Work</SectionLabel><MaskedHeadline className="display mt-6 max-w-5xl text-[clamp(3.1rem,6vw,6rem)] leading-[.92]"><MaskedLine>Each project shows</MaskedLine><MaskedLine><span className="text-cyan">one ability.</span></MaskedLine></MaskedHeadline><p className="mt-7 max-w-3xl text-lg leading-relaxed text-muted-dark">Live work comes first; prototypes are labelled as prototypes. Private work is described at a high level only. More detail in my <a href="https://github.com/element-bendr/ai-automation-case-studies" target="_blank" rel="noreferrer" className="text-cyan underline underline-offset-4">public case studies</a>.</p></div></section>
    <section className="bg-light text-ink"><div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16"><WorkFilter projects={projects} /></div></section>
    <section className="bg-blue text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16"><MotionItem><h2 className="display max-w-3xl text-[clamp(2.8rem,5vw,5rem)]">Hiring, or need something built?</h2></MotionItem><MotionItem><ButtonLink href="mailto:element.bendr@gmail.com" light>Email me</ButtonLink></MotionItem></div></section>
  </PageShell>;
}
