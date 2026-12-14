import { CatalogueCard } from "@/components/catalogue/CatalogueCard";
import { type CatalogueProduct } from "@/content/catalogue";

type GalleryMasonryProps = {
  products: CatalogueProduct[];
};

export function GalleryMasonry({ products }: GalleryMasonryProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product, index) => (
        <CatalogueCard key={product.id} product={product} priority={index < 3} />
      ))}
    </div>
  );
}
