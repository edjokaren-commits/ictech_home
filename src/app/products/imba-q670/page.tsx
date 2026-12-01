import type { Metadata } from "next";
import ImbaQ670Client from "@/components/products/ImbaQ670Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMBA-ADL-Q670 (IMBA-Q670) ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1700 12/13/14세대 Intel® Core™(최대 125W), Intel® Q670/Q670E 칩셋, DDR4 128GB, 4K 트리플 디스플레이, Dual 2.5GbE, IPMI 2.0(iRIS) 및 PCIe/PCI 확장을 지원하는 ATX 산업용 메인보드입니다.",
  path: "/products/imba-q670",
  image: "/images/products/imba-q670/IMBA-ADL-Q670.png",
  keywords: ["IMBA-ADL-Q670", "IMBA-Q670", "Q670 산업용 메인보드", "ATX 산업용 메인보드"],
});

export default async function ImbaQ670Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imba-q670"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imba-q670") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imba-q670" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imba-q670/IMBA-ADL-Q670.png"
      />
      <ImbaQ670Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
