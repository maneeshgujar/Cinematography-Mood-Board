import Image from "next/image";
import type { UnsplashPhoto } from "@/lib/unsplash";

export function ImageCard({ photo }: { photo: UnsplashPhoto }) {
  return (
    <figure className="group relative mb-4 break-inside-avoid overflow-hidden rounded-xl bg-white/5">
      <Image
        src={photo.urls.small}
        alt={photo.alt_description ?? photo.description ?? "Cinematic still"}
        width={photo.width}
        height={photo.height}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />
      <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-4 pt-12 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        <p className="line-clamp-2 text-sm text-white/95">
          {photo.description ?? photo.alt_description ?? "Cinematic still"}
        </p>
        <a
          href={photo.links.html}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-white/60 transition-colors hover:text-white"
        >
          Photo by {photo.user.name} on Unsplash
        </a>
      </figcaption>
    </figure>
  );
}
