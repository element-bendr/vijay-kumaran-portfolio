import type { Metadata } from "next";
import { CaseStudyPage } from "@/components/CaseStudyPage";
import { createMetadata } from "@/src/lib/seo";

export const metadata: Metadata = createMetadata({ path: "/work/steelmade", title: "SteelMade", description: "Furniture business website built with Next.js, Sanity for editing and Cloudinary for images." });

export default function SteelmadePage() {
  return <CaseStudyPage slug="steelmade" />;
}
