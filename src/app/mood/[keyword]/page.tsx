import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CINEMATIC_KEYWORDS, keywordFromSlug } from "@/lib/keywords";
import { searchPhotos } from "@/lib/unsplash";
import { MoodBoard } from "@/components/MoodBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { EmptyState } from "@/components/EmptyState";

export const dynamicParams = true;

export function generateStaticParams() {
  return CINEMATIC_KEYWORDS.map((keyword) => ({ keyword: keyword.slug }));
}

type MoodPageProps = {
  params: Promise<{ keyword: string }>;
};

export async function generateMetadata({ params }: MoodPageProps): Promise<Metadata> {
  const { keyword } = await params;
  const entry = keywordFromSlug(keyword);
  const label = entry?.label ?? keyword.replace(/-/g, " ");
  return { title: `${label} · Cinematography Mood Board` };
}

export default async function MoodPage({ params }: MoodPageProps) {
  const { keyword } = await params;
  const entry = keywordFromSlug(keyword);

  if (!entry) notFound();

  const result = await searchPhotos(entry.query, { revalidate: false });

  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader
        title={entry.label}
        subtitle={`Pre-built static page (SSG) for "${entry.label}" — generated at build time via generateStaticParams.`}
        initialKeyword={entry.query}
        activeSlug={entry.slug}
      />
      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 sm:px-8">
        {result.status === "ok" ? (
          <MoodBoard photos={result.photos} />
        ) : (
          <EmptyState title="No stills found" message={result.error} />
        )}
      </section>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        Images via the Unsplash API — hotlinking & attribution per license.
      </footer>
    </main>
  );
}
