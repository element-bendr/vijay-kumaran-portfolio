import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/pcas", title: "PCAS, AI job-search system", description: "Collects new openings daily on Cloudflare and scores them against verified evidence. A person approves everything before it is sent." });

export default function PcasPage() {
  return <CaseStudyPage slug="pcas" />;
}
