import type { Metadata } from "next";
import ImbaR680Client from "@/components/products/ImbaR680Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMBA-R680 LGA1700 ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "LGA1700 Intel® 12/13/14세대 Core™ & Core Series 2 (Bartlett Lake S), Intel® R680E 칩셋, ECC DDR5 192GB, PCIe Gen5, Dual 2.5GbE를 지원하는 ATX 산업용 메인보드 IMBA-R680 상세 페이지입니다.",
  path: "/products/imba-r680",
  image: "/images/products/imba-r680/IMBA-R680.png",
  keywords: ["IMBA-R680", "R680E 산업용 메인보드", "ATX 산업용 메인보드", "LGA1700 메인보드"],
});

export default async function ImbaR680Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imba-r680"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imba-r680") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imba-r680" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imba-r680/IMBA-R680.png"
      />
      <ImbaR680Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
