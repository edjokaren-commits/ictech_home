import type { Metadata } from "next";
import TankXm811Client from "@/components/products/TankXm811Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "TANK-XM811 팬리스 고확장 AIoT 산업용 컴퓨터 | (주)아이씨테크",
  description:
    "13·14세대 Intel® Core™ 프로세서와 Intel® R680E 칩셋, 2x PCIe x8 확장 슬롯, Dual 2.5GbE, 8x USB 3.2 Gen 2를 탑재한 고확장 팬리스 산업용 컴퓨터 TANK-XM811 상세 페이지입니다.",
  path: "/products/tank-xm811",
  image: "/images/products/tank-xm811/tank-xm811-main.png",
  keywords: ["TANK-XM811", "팬리스 산업용 컴퓨터", "임베디드 박스 PC", "AIoT IPC"],
});

export default async function TankXm811Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("tank-xm811"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "tank-xm811") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "tank-xm811" && p.category === "ipc")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/tank-xm811/tank-xm811-main.png"
      />
      <TankXm811Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
