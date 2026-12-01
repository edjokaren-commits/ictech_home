import type { Metadata } from "next";
import TankXm812Client from "@/components/products/TankXm812Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "TANK-XM812 AMD Ryzen™ AM5 팬리스 산업용 컴퓨터 | (주)아이씨테크",
  description:
    "AMD Socket AM5 Ryzen™ 7 8700G / Ryzen™ 5 8600G, AMD B650 칩셋, DDR5 5200MHz 최대 96GB, 2x USB-C 디스플레이, Dual 2.5GbE, 6x COM 및 -20°C~60°C 팬리스 설계를 지원하는 산업용 컴퓨터 TANK-XM812입니다.",
  path: "/products/tank-xm812",
  image: "/images/products/tank-xm812/TANK-XM812.png",
  keywords: [
    "TANK-XM812",
    "AMD AM5 산업용 컴퓨터",
    "팬리스 임베디드 PC",
    "산업용 컴퓨터",
  ],
});

export default async function TankXm812Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("tank-xm812"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "tank-xm812") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "tank-xm812" && p.category === "ipc")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/tank-xm812/TANK-XM812.png"
      />
      <TankXm812Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
