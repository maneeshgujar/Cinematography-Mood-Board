import type { UnsplashPhoto } from "@/lib/unsplash";
import { ImageCard } from "@/components/ImageCard";

export function MoodBoard({ photos }: { photos: UnsplashPhoto[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {photos.map((photo) => (
        <ImageCard key={photo.id} photo={photo} />
      ))}
    </div>
  );
}
