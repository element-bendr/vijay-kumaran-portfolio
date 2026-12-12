import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/newsharness", title: "Newsharness", description: "A daily news pipeline where every AI summary can be traced back to its sources. Working prototype." });

export default function NewsharnessPage() {
  return <CaseStudyPage slug="newsharness" />;
}
