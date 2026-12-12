import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/chronoquill", title: "ChronoQuill", description: "Scheduled WhatsApp publishing that prevents duplicates and recovers after failures." });

export default function ChronoquillPage() {
  return <CaseStudyPage slug="chronoquill" />;
}
