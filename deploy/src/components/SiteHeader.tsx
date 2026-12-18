import Link from "next/link";
import { SearchBar } from "@/components/SearchBar";
import { KeywordChips } from "@/components/KeywordChips";

type SiteHeaderProps = {
  title: string;
  subtitle: string;
  initialKeyword?: string;
  activeSlug?: string;
};

export function SiteHeader({
  title,
  subtitle,
  initialKeyword,
  activeSlug,
}: SiteHeaderProps) {
  return (
    <header className="border-b border-white/10 bg-black/60 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-10 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Link href="/" className="text-xs uppercase tracking-[0.35em] text-amber-400/90">
              Cinematography
            </Link>
            <h1 className="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/60">{subtitle}</p>
          </div>
          <SearchBar defaultValue={initialKeyword ?? ""} />
        </div>
        <KeywordChips active={activeSlug} />
      </div>
    </header>
  );
}
