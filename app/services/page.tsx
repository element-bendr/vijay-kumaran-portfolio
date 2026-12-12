import type { Metadata } from "next";
import { ButtonLink, PageShell, SectionLabel } from "@/components/site";
import { MaskedHeadline, MaskedLine, MotionItem, MotionSection } from "@/components/motion";
import { services } from "@/data/services";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({
  path: "/services",
  title: "Services",
  description: "Freelance websites, admin tools, automation and AI with human review, from scoping to launch and support.",
});

export default function ServicesPage() {
  return <PageShell>
    <section className="bg-dark text-light"><div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16 lg:py-16"><SectionLabel>Services</SectionLabel><MaskedHeadline className="display mt-6 max-w-5xl text-[clamp(3.1rem,6vw,6rem)] leading-[.92]"><MaskedLine>From first conversation</MaskedLine><MaskedLine><span className="text-cyan">to launch.</span></MaskedLine></MaskedHeadline><p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted-dark">I build websites, admin tools and automation for referral clients, from scoping to launch and support. Since 2024 that includes AI systems, with tested outputs and human review.</p></div></section>
    <section className="bg-light text-ink"><div className="mx-auto max-w-7xl px-6 py-12 sm:px-10 lg:px-16"><MotionSection className="grid gap-px border border-light-line bg-light-line md:grid-cols-2">{services.map((service, i) => <MotionItem key={service.title}><article className="bg-light px-6 py-5 sm:px-8 sm:py-7"><span className="font-mono text-xs text-muted-light">0{i + 1}</span><h2 className="display mt-6 text-3xl sm:text-4xl">{service.title}</h2><p className="mt-3 text-lg leading-tight">{service.promise}</p><dl className="mt-5 space-y-3 text-base"><div><dt className="font-semibold">Best for</dt><dd className="mt-1 leading-relaxed text-muted-light">{service.bestFor}</dd></div><div><dt className="font-semibold">Output</dt><dd className="mt-1 leading-relaxed text-muted-light">{service.output}</dd></div></dl></article></MotionItem>)}</MotionSection></div></section>
    <section className="bg-blue text-white"><div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:px-10 lg:flex-row lg:items-end lg:justify-between lg:px-16"><MotionItem><h2 className="display max-w-3xl text-[clamp(2.8rem,5vw,5rem)]">Need something built?</h2></MotionItem><MotionItem><ButtonLink href="mailto:element.bendr@gmail.com" light>Email me</ButtonLink></MotionItem></div></section>
  </PageShell>;
}
