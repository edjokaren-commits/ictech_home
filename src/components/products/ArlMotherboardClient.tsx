"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  Expand,
  ExternalLink,
  Layers,
  Network,
  ShieldCheck,
  Sparkles,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import type { Product } from "@/data/products";
import type { ArlBoardConfig } from "@/data/arl-motherboards";

function MetricIcon({ kind }: { kind: "cpu" | "zap" | "layers" | "network" }) {
  if (kind === "cpu") return <Cpu className="h-4 w-4 text-sky-400" />;
  if (kind === "zap") return <Zap className="h-4 w-4 text-sky-400" />;
  if (kind === "layers") return <Layers className="h-4 w-4 text-sky-400" />;
  return <Network className="h-4 w-4 text-sky-400" />;
}

export default function ArlMotherboardClient({
  config,
  product,
  relatedProducts,
}: {
  config: ArlBoardConfig;
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>(config.featureTabs[0].id);
  const [diagramIdx, setDiagramIdx] = useState<number>(1);
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    expansion: true,
    io: false,
    power: false,
  });

  const currentGallery = config.gallery[galleryIdx] || config.gallery[0];
  const activeTab =
    config.featureTabs.find((t) => t.id === activeTabId) || config.featureTabs[0];
  const diagramItem = config.gallery[diagramIdx] || config.gallery[0];

  const datasheetHref = product.datasheetUrl?.trim() || config.defaultDatasheetUrl;

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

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
              핵심 설계 특장점
            </a>
            <a href="#io-dimensions" className="hover:text-blue-600">
              I/O 및 치수
            </a>
            <a href="#specs" className="hover:text-blue-600">
              상세 스펙
            </a>
            <a href="#ordering" className="hover:text-blue-600">
              주문 정보
            </a>
          </nav>

          <Link
            href={`/contact?product=${encodeURIComponent(config.modelCode)}`}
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
                {config.heroBadge}
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                {config.chipsetBadge}
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              {config.modelCode}
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              {config.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {config.heroDescription}
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {config.metrics.map((m) => (
                <div key={m.title} className="rounded-xl border border-white/10 bg-white/5 p-3">
                  <MetricIcon kind={m.icon} />
                  <div className="mt-1.5 text-xs font-bold">{m.title}</div>
                  <div className="text-[11px] text-slate-400">{m.sub}</div>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={`/contact?product=${encodeURIComponent(config.modelCode)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                {config.modelCode} 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={datasheetHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-300" />
                데이터시트 다운로드
              </a>

              <a
                href={product.externalUrl || config.defaultExternalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3.5 text-xs font-semibold text-slate-300 transition hover:text-white"
              >
                IEI 공식 원문
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Interactive Gallery */}
          <div className="lg:col-span-6">
            <div className="rounded-3xl border border-white/15 bg-white p-4 shadow-2xl">
              <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl bg-white p-4">
                <img
                  src={currentGallery.src}
                  alt={currentGallery.caption}
                  onClick={() => setLightboxOpen(true)}
                  className="h-full w-full cursor-zoom-in object-contain transition-transform duration-300 hover:scale-[1.03]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setGalleryIdx(
                      (prev) => (prev - 1 + config.gallery.length) % config.gallery.length
                    )
                  }
                  aria-label="이전 이미지"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((prev) => (prev + 1) % config.gallery.length)}
                  aria-label="다음 이미지"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-lg bg-slate-900/80 px-2.5 py-1.5 text-[11px] font-semibold text-white backdrop-blur-sm transition hover:bg-blue-600"
                >
                  <Expand className="h-3.5 w-3.5" />
                  확대 보기
                </button>
              </div>

              {/* Thumbnails */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {config.gallery.map((item, idx) => {
                  const active = idx === galleryIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGalleryIdx(idx)}
                      className={`rounded-xl border p-2 text-center transition ${
                        active
                          ? "border-blue-600 bg-blue-50 ring-2 ring-blue-600/20"
                          : "border-slate-200 bg-slate-50 hover:border-slate-300"
                      }`}
                    >
                      <div className="flex h-12 items-center justify-center overflow-hidden rounded-lg bg-white p-1">
                        <img
                          src={item.src}
                          alt={item.label}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div
                        className={`mt-1 truncate text-[11px] font-semibold ${
                          active ? "text-blue-700" : "text-slate-600"
                        }`}
                      >
                        {item.label}
                      </div>
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-center text-xs text-slate-500">
                {currentGallery.caption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Feature Tabs */}
      <section
        id="features"
        className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              KEY DESIGN FEATURES
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              {config.modelCode} 핵심 설계 특장점
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {config.featureTabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-xl px-5 py-3 text-sm font-bold transition ${
                    active
                      ? "bg-slate-900 text-white shadow-md"
                      : "border border-slate-200 bg-white text-slate-700 hover:border-blue-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="mt-8 grid items-center gap-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-bold text-blue-700">
                {activeTab.badge}
              </span>
              <h3 className="mt-3 text-xl font-bold leading-snug text-slate-900 sm:text-2xl">
                {activeTab.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeTab.description}
              </p>

              <ul className="mt-5 space-y-2.5">
                {activeTab.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6">
              <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
                <img
                  src={activeTab.image}
                  alt={activeTab.imageCaption}
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-2.5 text-center text-xs text-slate-500">
                {activeTab.imageCaption}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. I/O & Dimensions Viewer */}
      <section
        id="io-dimensions"
        className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                {config.ioHeading}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {config.gallery.slice(1).map((g, idx) => {
                const realIdx = idx + 1;
                const active = diagramIdx === realIdx;
                return (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => setDiagramIdx(realIdx)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex max-h-[400px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
                <img
                  src={diagramItem.src}
                  alt={diagramItem.caption}
                  className="max-h-[360px] w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-5">
              {config.ioCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-2xl border border-slate-200 bg-white p-5"
                >
                  <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                    {card.title}
                  </div>
                  <p className="mt-1.5 text-sm font-semibold text-slate-900">{card.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. Spec Accordion */}
      <section
        id="specs"
        className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                TECHNICAL SPECIFICATIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                제품 상세 하드웨어 사양
              </h2>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAllAccordions(true)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                모두 펼치기
              </button>
              <button
                type="button"
                onClick={() => setAllAccordions(false)}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              >
                모두 접기
              </button>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            {config.specSections.map((sec) => {
              const isOpen = Boolean(openAccordions[sec.id]);
              return (
                <div
                  key={sec.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(sec.id)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between bg-slate-50 px-6 py-4 text-left transition hover:bg-slate-100"
                  >
                    <span className="text-sm font-bold text-slate-900 sm:text-base">
                      {sec.title}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 text-slate-500 transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="divide-y divide-slate-200 border-t border-slate-200">
                      {sec.rows.map((row) => (
                        <div
                          key={row.label}
                          className="grid px-6 py-3.5 text-sm sm:grid-cols-12 sm:gap-4"
                        >
                          <div className="font-semibold text-slate-700 sm:col-span-4">
                            {row.label}
                          </div>
                          <div className="mt-1 text-slate-800 sm:col-span-8 sm:mt-0">
                            {row.value}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Ordering Information & Package Contents */}
      <section id="ordering" className="scroll-mt-[128px] bg-white py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            ORDERING INFORMATION
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            주문 정보 및 기본 구성품
          </h2>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-900 text-xs text-white">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">품번 (Part No.)</th>
                  <th className="px-5 py-3.5 font-semibold">구분</th>
                  <th className="px-5 py-3.5 font-semibold">제품 사양 설명</th>
                  <th className="px-5 py-3.5 text-right font-semibold">문의</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {config.orderingItems.map((item) => (
                  <tr key={item.partNo} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-blue-700">
                      {item.partNo}
                    </td>
                    <td className="px-5 py-3.5 text-xs font-semibold text-slate-600">
                      {item.category}
                    </td>
                    <td className="px-5 py-3.5 text-slate-700">{item.desc}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/contact?product=${encodeURIComponent(item.partNo)}`}
                        className="inline-flex items-center gap-1 rounded-lg bg-blue-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-700"
                      >
                        견적 문의
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Wrench className="h-4 w-4 text-blue-600" />
                {config.integrationTitle}
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {config.integrationBody}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                {config.packingList.map((pkg) => (
                  <li key={pkg}>• {pkg}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-12 border-t border-slate-200 pt-10">
              <h3 className="text-lg font-bold text-slate-900">함께 검토하기 좋은 모델</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {relatedProducts.map((item) => (
                  <Link
                    key={item.slug}
                    href={`/products/${item.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-white hover:shadow-sm"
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
          )}
        </div>
      </section>

      {/* Image Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-sm"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl"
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
                src={currentGallery.src}
                alt={currentGallery.caption}
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="mt-2 text-center text-sm font-semibold text-slate-700">
              {currentGallery.caption}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
