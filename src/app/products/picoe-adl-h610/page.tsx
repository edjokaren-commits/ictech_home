import type { Metadata } from "next";
import ProductDetailInteractiveClient from "@/components/products/ProductDetailInteractiveClient";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import {
  getDedicatedProductData,
  getDedicatedProductMetadata,
} from "@/lib/product-page-loader";

const SLUG = "picoe-adl-h610";
export const dynamic = "force-dynamic";

export function generateMetadata(): Promise<Metadata> {
  return getDedicatedProductMetadata(SLUG);
}

export default async function PicoeAdlH610Page() {
  const { product, relatedProducts } = await getDedicatedProductData(SLUG);
  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailInteractiveClient product={product} relatedProducts={relatedProducts} />
    </>
  );
}
