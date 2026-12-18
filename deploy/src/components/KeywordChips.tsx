import Link from "next/link";
import { CINEMATIC_KEYWORDS } from "@/lib/keywords";

export function KeywordChips({ active }: { active?: string }) {
  return (
    <nav aria-label="Cinematic keywords" className="flex flex-wrap gap-2">
      {CINEMATIC_KEYWORDS.map((keyword) => (
        <Link
          key={keyword.slug}
          href={`/mood/${keyword.slug}`}
          className={
            active === keyword.slug
              ? "rounded-full bg-white px-3.5 py-1.5 text-xs font-medium text-black"
              : "rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs text-white/80 transition-colors hover:border-white/40 hover:text-white"
          }
        >
          {keyword.label}
        </Link>
      ))}
    </nav>
  );
}
