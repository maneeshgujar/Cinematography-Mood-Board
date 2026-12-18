export type UnsplashPhoto = {
  id: string;
  alt_description: string | null;
  description: string | null;
  width: number;
  height: number;
  urls: { regular: string; small: string; thumb: string; full: string };
  user: { name: string; links: { html: string } };
  links: { html: string };
  likes: number;
};

export type SearchResult =
  | { status: "ok"; photos: UnsplashPhoto[] }
  | { status: "error"; error: string };

type SearchOptions = {
  perPage?: number;
  revalidate?: number | false;
};

export async function searchPhotos(
  query: string,
  { perPage = 24, revalidate = 3600 }: SearchOptions = {},
): Promise<SearchResult> {
  const accessKey = process.env.UNSPLASH_ACCESS_KEY;

  if (!accessKey) {
    return {
      status: "error",
      error:
        "UNSPLASH_ACCESS_KEY is missing. Add it to .env.local (see unsplash.com/developers).",
    };
  }

  const params = new URLSearchParams({
    query,
    per_page: String(perPage),
    orientation: "landscape",
    content_filter: "high",
  });

  const res = await fetch(`https://api.unsplash.com/search/photos?${params}`, {
    headers: { Authorization: `Client-ID ${accessKey}` },
    ...(revalidate === false
      ? {}
      : { next: { revalidate } }),
  });

  if (!res.ok) {
    return { status: "error", error: `Unsplash API error ${res.status}. Rate limit may be exceeded.` };
  }

  const data = (await res.json()) as { results: UnsplashPhoto[] };

  if (data.results.length === 0) {
    return { status: "error", error: `No cinematic images found for "${query}". Try another mood.` };
  }

  return { status: "ok", photos: data.results };
}
