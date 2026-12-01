import type { Metadata } from "next";
import { Suspense } from "react";
import ProductsCatalogClient from "@/components/products/ProductsCatalogClient";
import { getAllProducts } from "@/lib/products-store";
import { buildPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildPageMetadata({
  title: "산업용 컴퓨터 · 산업용 메인보드 제품 라인업 | (주)아이씨테크",
  description:
    "IMBA-R680, IMBA-ADL-Q670, KINO-ADL-H610, TANK-XM811 등 IEI 산업용 메인보드, PICMG 1.3 CPU 카드, 팬리스 임베디드 컴퓨터, 랙마운트 IPC 전체 카탈로그입니다.",
  path: "/products",
  keywords: [
    "산업용 컴퓨터 라인업",
    "산업용 메인보드 카탈로그",
    "팬리스 임베디드 PC",
    "PICMG 1.3 CPU 카드",
  ],
});

export default async function ProductsPage() {
  const products = await getAllProducts();

  return (
    <div>
      <section className="relative overflow-hidden bg-slate-950 py-14 text-white">
        <div className="bg-tech-grid pointer-events-none absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
            PRODUCT CATALOG · {products.length} MODELS
          </span>
          <h1 className="mt-2 text-3xl font-bold sm:text-4xl">
            산업용 컴퓨터 · 메인보드 · 케이스 및 기타 라인업
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:text-base">
            IEI 공식 파트너 아이씨테크가 공급하는 다양한 산업용 컴퓨터, 산업용 메인보드, 케이스 및 기타 제품을 스펙 필터로 빠르게 탐색해 보세요.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-sm text-slate-500 sm:px-6">
            제품 카탈로그를 불러오는 중입니다...
          </div>
        }
      >
        <ProductsCatalogClient initialProducts={products} />
      </Suspense>
    </div>
  );
}
