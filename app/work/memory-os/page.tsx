import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/memory-os", title: "Memory OS and Mnemos", description: "Tools that help AI coding agents keep project knowledge between sessions." });

export default function MemoryOsPage() {
  return <CaseStudyPage slug="memory-os" />;
}
