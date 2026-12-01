import type { Metadata } from "next";
import TankXm813Client from "@/components/products/TankXm813Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "TANK-XM813 Core™ Ultra 팬리스 고확장 AIoT 산업용 컴퓨터 | (주)아이씨테크",
  description:
    "LGA1851 Intel® Core™ Ultra 9/7/5 (Series 2, Arrow Lake-S), Intel® W880 칩셋, 내장 NPU, DDR5 5600MHz 최대 96GB, Dual 2.5GbE, 3슬롯 GPU 확장 및 -20°C~60°C 팬리스 설계를 지원하는 산업용 컴퓨터 TANK-XM813입니다.",
  path: "/products/tank-xm813",
  image: "/images/products/tank-xm813/TANK-XM813.png",
  keywords: [
    "TANK-XM813",
    "팬리스 산업용 컴퓨터",
    "Core Ultra 산업용 PC",
    "AIoT 임베디드 컴퓨터",
  ],
});

export default async function TankXm813Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("tank-xm813"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "tank-xm813") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "tank-xm813" && p.category === "ipc")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/tank-xm813/TANK-XM813.png"
      />
      <TankXm813Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
