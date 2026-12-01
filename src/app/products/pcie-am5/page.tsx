import type { Metadata } from "next";
import PcieAm5Client from "@/components/products/PcieAm5Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "PCIE-AM5 AMD AM5 PICMG 1.3 풀사이즈 싱글보드 컴퓨터 | (주)아이씨테크",
  description:
    "AMD Socket AM5 Ryzen™ 7000/8000G PHX1 프로세서, AMD A620 칩셋, DDR5 5200MHz 최대 64GB, M.2 PCIe Gen4 x4 NVMe, USB 3.2 Gen2 Type-C 및 Dual Intel® 2.5GbE를 지원하는 PICMG 1.3 CPU 카드입니다.",
  path: "/products/pcie-am5",
  image: "/images/products/pcie-am5/PCIE-AM5.png",
  keywords: [
    "PCIE-AM5",
    "AMD AM5 PICMG 1.3",
    "풀사이즈 싱글보드 컴퓨터",
    "산업용 SBC",
  ],
});

export default async function PcieAm5Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("pcie-am5"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "pcie-am5") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "pcie-am5" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/pcie-am5/PCIE-AM5.png"
      />
      <PcieAm5Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
