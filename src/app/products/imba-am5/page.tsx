import type { Metadata } from "next";
import ImbaAm5Client from "@/components/products/ImbaAm5Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMBA-AM5 AMD AM5 Ryzen™ ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "AMD Socket AM5 Ryzen™ 7000/8000G/9000 PHX1 프로세서, AMD B650 칩셋, DDR5 5200MHz 128GB, 7x PCIe Gen4, 4K 트리플 디스플레이, Dual 2.5GbE를 지원하는 ATX 산업용 메인보드 IMBA-AM5 상세 페이지입니다.",
  path: "/products/imba-am5",
  image: "/images/products/imba-am5/IMBA-AM5.png",
  keywords: ["IMBA-AM5", "AMD AM5 산업용 메인보드", "ATX 산업용 메인보드"],
});

export default async function ImbaAm5Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imba-am5"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imba-am5") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imba-am5" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imba-am5/IMBA-AM5.png"
      />
      <ImbaAm5Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
