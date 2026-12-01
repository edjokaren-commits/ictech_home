import type { Metadata } from "next";
import ArlMotherboardClient from "@/components/products/ArlMotherboardClient";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { ARL_BOARD_CONFIGS } from "@/data/arl-motherboards";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "KINO-ARL-H810 Core™ Ultra Mini-ITX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1851 Intel® Core™ Ultra (Series 2, 최대 65W), Intel® H810 칩셋, DDR5 SO-DIMM 최대 96GB(CUDIMM 6400MHz), DP 1.4/HDMI 2.0/USB4 4K 출력, Dual Intel® 2.5GbE 및 12V DC 입력을 지원하는 Mini-ITX 산업용 메인보드입니다.",
  path: "/products/kino-arl-h810",
  image: "/images/products/kino-arl-h810/KINO-ARL-H810.png",
  keywords: [
    "KINO-ARL-H810",
    "Mini-ITX 산업용 메인보드",
    "Core Ultra 메인보드",
    "Arrow Lake 메인보드",
  ],
});

export default async function KinoArlH810Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("kino-arl-h810"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "kino-arl-h810") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "kino-arl-h810" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/kino-arl-h810/KINO-ARL-H810.png"
      />
      <ArlMotherboardClient
        config={ARL_BOARD_CONFIGS["kino-arl-h810"]}
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
