export type CinematicKeyword = {
  slug: string;
  label: string;
  query: string;
};

export const CINEMATIC_KEYWORDS: CinematicKeyword[] = [
  { slug: "neon-noir", label: "Neon Noir", query: "neon noir night city rain" },
  { slug: "cyberpunk", label: "Cyberpunk", query: "cyberpunk neon city" },
  { slug: "anamorphic", label: "Anamorphic", query: "anamorphic cinematic lens flare" },
  { slug: "film-noir", label: "Film Noir", query: "film noir black and white shadow" },
  { slug: "golden-hour", label: "Golden Hour", query: "golden hour cinematic backlight" },
  { slug: "blue-hour", label: "Blue Hour", query: "blue hour dusk cityscape" },
  { slug: "teal-orange", label: "Teal & Orange", query: "teal and orange cinematic color grading" },
  { slug: "monochrome", label: "Monochrome", query: "monochrome cinematic photography" },
  { slug: "desert-western", label: "Desert Western", query: "desert western landscape dusty" },
  { slug: "misty-forest", label: "Misty Forest", query: "misty forest fog cinematic" },
  { slug: "vaporwave", label: "Vaporwave", query: "vaporwave retro synthwave aesthetic" },
  { slug: "space-odyssey", label: "Space Odyssey", query: "deep space nebula stars" },
];

export function keywordFromSlug(slug: string): CinematicKeyword | undefined {
  return CINEMATIC_KEYWORDS.find((k) => k.slug === slug);
}
