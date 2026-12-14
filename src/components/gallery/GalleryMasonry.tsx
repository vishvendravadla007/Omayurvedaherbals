import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { type CatalogueStudy } from "@/content/catalogue";

type GalleryMasonryProps = {
  studies: CatalogueStudy[];
};

/**
 * Responsive product gallery using unified 4:5 cards so packaging labels
 * remain undistorted across all screen sizes.
 */
export function GalleryMasonry({ studies }: GalleryMasonryProps) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {studies.map((study, index) => (
        <CatalogueCard key={study.id} study={study} priority={index < 3} />
      ))}
    </div>
  );
}
