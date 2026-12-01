import type { Metadata } from "next";
import ArlMotherboardClient from "@/components/products/ArlMotherboardClient";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { ARL_BOARD_CONFIGS } from "@/data/arl-motherboards";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMBA-ARL-Q870 Core™ Ultra ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1851 Intel® Core™ Ultra (Series 2, 최대 125W), Intel® Q870 칩셋, DDR5 최대 192GB, 듀얼 PCIe Gen5 x16(x8 신호), 4x PCIe Gen4 x4, 쿼드 독립 디스플레이 및 Dual Intel® 2.5GbE를 지원하는 ATX 산업용 메인보드입니다.",
  path: "/products/imba-arl-q870",
  image: "/images/products/imba-arl-q870/IMBA-ARL-Q870.png",
  keywords: [
    "IMBA-ARL-Q870",
    "ATX 산업용 메인보드",
    "Q870 산업용 메인보드",
    "Arrow Lake 메인보드",
  ],
});

export default async function ImbaArlQ870Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imba-arl-q870"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imba-arl-q870") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imba-arl-q870" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imba-arl-q870/IMBA-ARL-Q870.png"
      />
      <ArlMotherboardClient
        config={ARL_BOARD_CONFIGS["imba-arl-q870"]}
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
