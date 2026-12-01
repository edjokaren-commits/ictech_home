import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductDetailInteractiveClient from "@/components/products/ProductDetailInteractiveClient";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildProductMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return { title: "제품을 찾을 수 없습니다 | (주)아이씨테크" };
  }
  return buildProductMetadata(product);
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const allProducts = await getAllProducts();
  const related = allProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd product={product} />
      <ProductDetailInteractiveClient
        product={product}
        relatedProducts={related}
      />
    </>
  );
}
