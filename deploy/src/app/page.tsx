import { searchPhotos } from "@/lib/unsplash";
import { MoodBoard } from "@/components/MoodBoard";
import { SiteHeader } from "@/components/SiteHeader";
import { EmptyState } from "@/components/EmptyState";

export const dynamic = "force-dynamic";

type HomeProps = {
  searchParams: Promise<{ q?: string }>;
};

export default async function Home({ searchParams }: HomeProps) {
  const { q } = await searchParams;
  const keyword = q?.trim();

  const result = keyword ? await searchPhotos(keyword) : null;

  return (
    <main className="flex min-h-screen flex-col">
      <SiteHeader
        title="Mood Board"
        subtitle="Type a keyword to instantly generate cinematic visual inspiration — rendered server-side on every request (SSR)."
        initialKeyword={keyword}
      />
      <section className="mx-auto w-full max-w-7xl flex-1 px-6 py-10 sm:px-8">
        {result?.status === "error" ? (
          <EmptyState title="No stills found" message={result.error} />
        ) : result?.status === "ok" ? (
          <MoodBoard photos={result.photos} />
        ) : (
          <EmptyState
            title="Enter a mood"
            message={`Search something like "neon noir", "cyberpunk" or "anamorphic", or pick a keyword below.`}
          />
        )}
      </section>
      <footer className="border-t border-white/10 py-6 text-center text-xs text-white/40">
        Images via the Unsplash API — hotlinking & attribution per license.
      </footer>
    </main>
  );
}
