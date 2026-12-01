import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, type Product } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildProductMetadata } from "@/lib/seo";

export async function getDedicatedProductMetadata(slug: string): Promise<Metadata> {
  const product =
    (await getProductBySlug(slug)) ?? PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return { title: "제품을 찾을 수 없습니다 | (주)아이씨테크" };
  }

  return buildProductMetadata(product);
}

export async function getDedicatedProductData(slug: string): Promise<{
  product: Product;
  relatedProducts: Product[];
}> {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug(slug),
    getAllProducts(),
  ]);

  const product = storedProduct ?? PRODUCTS.find((p) => p.slug === slug);
  if (!product) {
    notFound();
  }

  const relatedProducts = allProducts
    .filter((p) => p.slug !== product.slug && p.category === product.category)
    .slice(0, 2);

  return { product, relatedProducts };
}
