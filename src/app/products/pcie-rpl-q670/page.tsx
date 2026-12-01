import type { Metadata } from "next";
import PcieRplQ670Client from "@/components/products/PcieRplQ670Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "PCIE-RPL-Q670 PICMG 1.3 풀사이즈 싱글보드 컴퓨터 | (주)아이씨테크",
  description:
    "LGA1700 Intel® 12/13/14세대 Core™(최대 65W), Intel® Q670E/Q670 칩셋, DDR5 5200MHz 최대 96GB, Dual Intel® 2.5GbE, M.2 NVMe, 4x SATA RAID 및 PICMG 1.3 백플레인 확장을 지원하는 풀사이즈 CPU 카드입니다.",
  path: "/products/pcie-rpl-q670",
  image: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670.png",
  keywords: [
    "PCIE-RPL-Q670",
    "PICMG 1.3 CPU 카드",
    "풀사이즈 싱글보드 컴퓨터",
    "산업용 SBC",
  ],
});

export default async function PcieRplQ670Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("pcie-rpl-q670"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "pcie-rpl-q670") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "pcie-rpl-q670" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/pcie-rpl-q670/PCIE-RPL-Q670.png"
      />
      <PcieRplQ670Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
