import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/artsports-content-os", title: "ArtSports Content OS", description: "Content planning and caption drafting for a client’s Instagram, reviewed by a person each day." });

export default function ArtsportsContentOsPage() {
  return <CaseStudyPage slug="artsports-content-os" />;
}
