import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/e1m1", title: "e1m1, playable résumé", description: "Vijay Kumaran’s résumé as a short 3D game in the browser, built with React and Three.js." });

export default function E1m1Page() {
  return <CaseStudyPage slug="e1m1" />;
}
