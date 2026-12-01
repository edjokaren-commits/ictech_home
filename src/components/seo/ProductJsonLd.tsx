import type { Product } from "@/data/products";
import { buildProductJsonLd } from "@/lib/seo";

interface ProductJsonLdProps {
  product: Product;
  image?: string;
}

export default function ProductJsonLd({ product, image }: ProductJsonLdProps) {
  const jsonLd = buildProductJsonLd(product, image);

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
