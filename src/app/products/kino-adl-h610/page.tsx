import type { Metadata } from "next";
import KinoAdlH610Client from "@/components/products/KinoAdlH610Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "KINO-ADL-H610 Mini-ITX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1700 12/13/14세대 Intel® Core™(최대 65W), Intel® H610/H610E 칩셋, DDR4 64GB, 4K 트리플 디스플레이, Dual 2.5GbE, PCIe Gen4 x16, M.2 NVMe 및 6x COM을 지원하는 Mini-ITX 산업용 메인보드입니다.",
  path: "/products/kino-adl-h610",
  image: "/images/products/kino-adl-h610/KINO-ADL-H610.png",
  keywords: ["KINO-ADL-H610", "Mini-ITX 산업용 메인보드", "H610 산업용 메인보드"],
});

export default async function KinoAdlH610Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("kino-adl-h610"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "kino-adl-h610") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "kino-adl-h610" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/kino-adl-h610/KINO-ADL-H610.png"
      />
      <KinoAdlH610Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
