import type { Metadata } from "next";
import ImbAm5Client from "@/components/products/ImbAm5Client";
import ProductJsonLd from "@/components/seo/ProductJsonLd";
import { PRODUCTS } from "@/data/products";
import { getAllProducts, getProductBySlug } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "IMB-AM5 AMD AM5 Ryzen™ Micro-ATX 산업용 메인보드 | (주)아이씨테크",
  description:
    "AMD Socket AM5 Ryzen™ 7000/8000G/9000 PHX1 프로세서, DDR5 5200MHz 최대 192GB, PCIe Gen4 확장, Dual M.2 NVMe RAID 0/1, 4K 트리플 디스플레이, Dual 2.5GbE를 지원하는 Micro-ATX 산업용 메인보드 IMB-AM5 상세 페이지입니다.",
  path: "/products/imb-am5",
  image: "/images/products/imb-am5/IMB-AM5.png",
  keywords: ["IMB-AM5", "Micro-ATX 산업용 메인보드", "AMD AM5 산업용 메인보드", "DDR5 메인보드"],
});

export default async function ImbAm5Page() {
  const [storedProduct, allProducts] = await Promise.all([
    getProductBySlug("imb-am5"),
    getAllProducts(),
  ]);

  const fallback =
    PRODUCTS.find((p) => p.slug === "imb-am5") ?? PRODUCTS[0];
  const product = storedProduct ?? fallback;

  const relatedProducts = allProducts
    .filter((p) => p.slug !== "imb-am5" && p.category === "motherboard")
    .slice(0, 2);

  return (
    <>
      <ProductJsonLd
        product={product}
        image="/images/products/imb-am5/IMB-AM5.png"
      />
      <ImbAm5Client product={product} relatedProducts={relatedProducts} />
    </>
  );
}
