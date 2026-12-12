const ALT_TEXT: Record<string, string> = {
  newsharness: "Newsharness daily news pipeline",
  "memory-os": "AI coding-agent memory system architecture",
  "kpdc-trifecta": "KPDC Degree College website",
  steelmade: "SteelMade furniture website",
  chronoquill: "WhatsApp publishing automation interface",
  "artsports-content-os": "Structured content automation for sports and arts publishing",
};

const PROJECT_IMAGES: Record<string, string> = {
  newsharness: "/projects/newsharness.avif",
  "kpdc-trifecta": "/projects/kpdc-trifecta.avif",
  steelmade: "/projects/steelmade.avif",
};

export function ProjectThumb({ slug }: { slug: string }) {
  const src = PROJECT_IMAGES[slug];
  if (!src) return null;
  return (
    <img
      src={src}
      alt={ALT_TEXT[slug]}
      className="mb-5 aspect-[1200/630] w-full border border-dark-line object-cover"
    />
  );
}
