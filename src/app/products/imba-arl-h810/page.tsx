import type { Metadata } from "next";
import ArlMotherboardClient from "@/components/products/ArlMotherboardClient";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { ARL_BOARD_CONFIGS } from "@/data/arl-motherboards";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMBA-ARL-H810 Core™ Ultra · 레거시 PCI ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1851 Intel® Core™ Ultra (Series 2, 최대 65W), Intel® H810 칩셋, DDR5 최대 96GB, PCIe Gen5 x16 + 2x 레거시 PCI 슬롯, HDMI 2.0/DP 1.4/iDPM 트리플 출력 및 Dual LAN을 지원하는 ATX 산업용 메인보드입니다.",
  path: "/products/imba-arl-h810",
  image: "/images/products/imba-arl-h810/IMBA-ARL-H810.png",
  keywords: [
    "IMBA-ARL-H810",
    "ATX 산업용 메인보드",
    "H810 산업용 메인보드",
    "레거시 PCI 메인보드",
  ],
});

export default async function ImbaArlH810Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imba-arl-h810"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imba-arl-h810") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imba-arl-h810" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imba-arl-h810/IMBA-ARL-H810.png"
      />
      <ArlMotherboardClient
        config={ARL_BOARD_CONFIGS["imba-arl-h810"]}
        product={product}
        relatedProducts={relatedProducts}
      />
    </>
  );
}
