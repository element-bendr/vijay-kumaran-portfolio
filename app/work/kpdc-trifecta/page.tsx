import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/kpdc-trifecta", title: "KPDC education websites", description: "Three education websites run from one staff admin panel. Staff upload notices and photos; only authorised approvers can publish." });

export default function KpdcTrifectaPage() {
  return <CaseStudyPage slug="kpdc-trifecta" />;
}
