"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  Download,
  Expand,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
  Thermometer,
  X,
} from "lucide-react";
import type { Product } from "@/data/products";
import ProductVisual from "@/components/ProductVisual";

export default function ProductDetailInteractiveClient({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [activeTab, setActiveTab] = useState<"highlights" | "applications">("highlights");
  const [specsOpen, setSpecsOpen] = useState(true);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const datasheetHref = product.datasheetUrl?.trim();

  return (
    <div className="bg-white">
      {/* Top Breadcrumb + Sticky Section Nav */}
      <div className="sticky top-[68px] z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md md:top-[97px]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-blue-600 sm:text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            제품 목록
          </Link>

          <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-600 md:flex">
            <a href="#overview" className="hover:text-blue-600">
              제품 개요
            </a>
            <a href="#features" className="hover:text-blue-600">
              특장점 · 적용 분야
            </a>
            <a href="#specs" className="hover:text-blue-600">
              상세 스펙
            </a>
            {relatedProducts.length > 0 && (
              <a href="#related" className="hover:text-blue-600">
                연관 모델
              </a>
            )}
          </nav>

          <Link
            href={`/contact?product=${encodeURIComponent(product.modelCode)}`}
            className="inline-flex items-center gap-1.5 rounded-lg bg-blue-600 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-blue-700"
          >
            견적 · 샘플 문의
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* 1. Hero Section */}
      <section
        id="overview"
        className="scroll-mt-[128px] md:scroll-mt-[160px] relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 py-14 text-white sm:py-20"
      >
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold tracking-wider text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                {product.categoryLabel}
              </span>
              {product.manufacturer && (
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                  {product.manufacturer}
                </span>
              )}
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              {product.modelCode}
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              {product.name}
            </p>
            <p className="mt-3 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 font-mono text-xs leading-relaxed text-slate-200">
              {product.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {product.summary}
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Thermometer className="h-3.5 w-3.5 text-sky-400" />
                  동작 온도
                </div>
                <div className="mt-1 font-mono text-sm font-bold text-white">
                  {product.operatingTemp}
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-sky-400" />
                  공급 수명 주기
                </div>
                <div className="mt-1 text-sm font-bold text-white">
                  {product.supplyYears}
                </div>
              </div>
            </div>

            {/* Badges */}
            {product.badges.length > 0 && (
              <div className="mt-5 flex flex-wrap gap-2">
                {product.badges.map((badge) => (
                  <span
                    key={badge}
                    className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-slate-100"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            )}

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(product.modelCode)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                {product.modelCode} 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              {datasheetHref && (
                <a
                  href={datasheetHref}
                  {...(datasheetHref.startsWith("/")
                    ? { download: `${product.modelCode.replace(/\s+/g, "_")}_Datasheet` }
                    : { target: "_blank", rel: "noopener noreferrer" })}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
                >
                  <Download className="h-4 w-4 text-sky-300" />
                  데이터시트 다운로드
                </a>
              )}

              {product.externalUrl && (
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3.5 text-xs font-semibold text-slate-300 transition hover:text-white"
                >
                  제조사({product.manufacturer || "IEI"}) 공식 원문
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>

          {/* Right Interactive 4:3 Card */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl border border-white/15 bg-white p-4 shadow-2xl">
              <div
                className={product.imageUrl ? "cursor-zoom-in" : ""}
                onClick={() => {
                  if (product.imageUrl) setLightboxOpen(true);
                }}
              >
                <ProductVisual
                  type={product.visualType}
                  modelCode={product.modelCode}
                  imageUrl={product.imageUrl}
                />
              </div>

              {product.imageUrl && (
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-7 right-7 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-blue-600"
                >
                  <Expand className="h-3.5 w-3.5" />
                  확대 보기
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Tabs: Highlights / Applications */}
      <section id="features" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-14 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                HIGHLIGHTS &amp; APPLICATIONS
              </span>
              <h2 className="mt-1.5 text-2xl font-bold text-slate-900 sm:text-3xl">
                핵심 설계 특장점 및 적용 분야
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("highlights")}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeTab === "highlights"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                핵심 설계 특장점
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("applications")}
                className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  activeTab === "applications"
                    ? "bg-slate-900 text-white shadow-sm"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                주요 적용 산업
              </button>
            </div>
          </div>

          <div className="mt-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
            {activeTab === "highlights" ? (
              product.highlights.length > 0 ? (
                <ul className="grid gap-4 sm:grid-cols-2">
                  {product.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-sm text-slate-800"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-blue-600" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-slate-500">등록된 특장점 정보가 없습니다.</p>
              )
            ) : product.applications.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-3">
                {product.applications.map((app) => (
                  <div
                    key={app}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm font-semibold text-slate-800"
                  >
                    <Layers className="h-4 w-4 shrink-0 text-blue-600" />
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">등록된 적용 분야 정보가 없습니다.</p>
            )}
          </div>
        </div>
      </section>

      {/* 3. Interactive Specs Accordion */}
      {product.specs.length > 0 && (
        <section id="specs" className="scroll-mt-[128px] border-b border-slate-200 bg-white py-14 md:scroll-mt-[160px]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
              <button
                type="button"
                onClick={() => setSpecsOpen((v) => !v)}
                aria-expanded={specsOpen}
                className="flex w-full items-center justify-between bg-slate-50 px-6 py-4 text-left transition hover:bg-slate-100"
              >
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 text-blue-600" />
                  <span className="text-base font-bold text-slate-900 sm:text-lg">
                    상세 하드웨어 사양 ({product.specs.length}개 항목)
                  </span>
                </div>
                <ChevronDown
                  className={`h-5 w-5 text-slate-500 transition-transform ${
                    specsOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {specsOpen && (
                <table className="w-full border-t border-slate-200 text-left text-sm">
                  <tbody className="divide-y divide-slate-200">
                    {product.specs.map((spec) => (
                      <tr key={spec.label} className="bg-white">
                        <th className="w-1/3 bg-slate-50 px-6 py-3.5 font-semibold text-slate-700 sm:w-1/4">
                          {spec.label}
                        </th>
                        <td className="px-6 py-3.5 text-slate-800">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 4. Related Products */}
      {relatedProducts.length > 0 && (
        <section id="related" className="scroll-mt-[128px] bg-slate-50 py-14 md:scroll-mt-[160px]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <h2 className="text-lg font-bold text-slate-900">함께 검토하기 좋은 모델</h2>
            <div className="mt-4 grid gap-5 sm:grid-cols-2">
              {relatedProducts.map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-sm"
                >
                  <div>
                    <div className="font-mono text-sm font-bold text-blue-600">
                      {item.modelCode}
                    </div>
                    <div className="mt-0.5 text-base font-bold text-slate-900">{item.name}</div>
                    <div className="mt-1 line-clamp-1 text-xs text-slate-500">{item.tagline}</div>
                  </div>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Image Lightbox Modal */}
      {lightboxOpen && product.imageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="닫기"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 rounded-full bg-slate-900 p-2 text-white hover:bg-blue-600"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex max-h-[75vh] items-center justify-center overflow-hidden p-2">
              <img
                src={product.imageUrl}
                alt={`${product.modelCode} ${product.name}`}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="mt-2 text-center text-sm font-semibold text-slate-700">
              {product.modelCode} · {product.name}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
