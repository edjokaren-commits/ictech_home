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

interface GalleryItem {
  id: string;
  label: string;
  src: string;
  caption: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "main",
    label: "제품 대표 뷰",
    src: "/images/products/pcie-am5/PCIE-AM5.png",
    caption: "IEI PCIE-AM5 AMD Socket AM5 풀사이즈 PICMG 1.3 싱글보드 컴퓨터 (338 x 126 mm)",
  },
  {
    id: "angled",
    label: "사선 입체 뷰",
    src: "/images/products/pcie-am5/PCIE-AM5-right.png",
    caption: "PCIE-AM5 사선 뷰 — Socket AM5, M.2 Gen4 x4, 4x SATA, PICMG 1.3 골든핑거",
  },
  {
    id: "io",
    label: "후면 외부 I/O",
    src: "/images/products/pcie-am5/PCIE-AM5-IO.png",
    caption: "후면 I/O 브라켓 구성 (2x USB 3.2 Gen2 Type-A, 1x Type-C 10Gb/s, HDMI™, Dual 2.5GbE)",
  },
  {
    id: "back",
    label: "보드 후면 뷰",
    src: "/images/products/pcie-am5/PCIE-AM5-back.png",
    caption: "PCIE-AM5 후면 PCB 및 AM5 백플레이트 구조",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr5",
    label: "AMD AM5 · DDR5 64GB",
    badge: "PICMG 1.3 AMD PLATFORM",
    title: "AMD Ryzen™ 7000 · 8000G PHX1 프로세서 & AMD A620 · DDR5 64GB 지원",
    description:
      "AMD Socket AM5 플랫폼과 AMD A620 칩셋을 채택한 풀사이즈 PICMG 1.3 싱글보드 컴퓨터입니다. AMD Ryzen™ 7000 및 8000G PHX1 시리즈 데스크톱 프로세서와 2개의 288-pin 5200MHz 듀얼 채널 DDR5 U-DIMM(최대 64GB)을 지원합니다.",
    bullets: [
      "AMD Socket AM5: Ryzen™ 7000 · 8000G PHX1 데스크톱 프로세서 지원",
      "AMD A620 칩셋 기반 안정적인 산업용 컴퓨팅 설계",
      "2 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM U-DIMM (최대 64GB)",
      "-10°C ~ 60°C 산업용 동작 온도 및 AT / ATX 전원 모드 지원",
    ],
    image: "/images/products/pcie-am5/PCIE-AM5.png",
    imageCaption: "PCIE-AM5 AMD Socket AM5 및 듀얼 채널 DDR5 DIMM 레이아웃",
  },
  {
    id: "display-usb-lan",
    label: "USB-C 10Gb/s · Dual 2.5GbE",
    badge: "DISPLAY, USB & NETWORK",
    title: "4K 듀얼 디스플레이(HDMI + DP 1.4), USB 3.2 Gen2 Type-C 및 Dual 2.5GbE",
    description:
      "후면 브라켓에 HDMI™(4K@30Hz), USB 3.2 Gen2 Type-A(2개), USB 3.2 Gen2 Type-C(10Gb/s, 1개), Dual Intel® I226V 2.5GbE LAN을 통합했습니다. 또한 온보드 180° DisplayPort 1.4(4K@60Hz)를 통해 듀얼 고해상도 출력을 지원합니다.",
    bullets: [
      "1 x HDMI™ (4K@30Hz) + 1 x 내부 180° DisplayPort 1.4 (4K@60Hz)",
      "Dual Intel® I226V 2.5GbE LAN 컨트롤러 기반 고속 네트워크",
      "외부 2x USB 3.2 Gen2 Type-A + 1x USB 3.2 Gen2 Type-C (10Gb/s)",
      "내부 USB 3.2 Gen2 Type-A x1 + USB 3.2 Gen1 x2 + USB 2.0 x8 (백플레인 4x 포함)",
    ],
    image: "/images/products/pcie-am5/PCIE-AM5-IO.png",
    imageCaption: "후면 외부 I/O (USB 3.2 Gen2 Type-A/Type-C, HDMI™, Dual Intel® 2.5GbE)",
  },
  {
    id: "picmg-storage",
    label: "PICMG 1.3 · M.2 Gen4 x4",
    badge: "BACKPLANE & NVME STORAGE",
    title: "유연한 PICMG 1.3 PCIe 레인 분배와 M.2 PCIe Gen4 x4 NVMe · SATA RAID",
    description:
      "PICMG 1.3 골든핑거를 통해 x16(또는 x8+x8 / x4+x4+x4+x4) 및 4x PCIe x1(또는 1x x4) 신호를 백플레인으로 전달해 다양한 확장 카드를 수용합니다. 온보드 M.2 M-Key(PCIe Gen4 x4 NVMe)와 4x SATA 6Gb/s(RAID 0/1/10), 2x RS-232/422/485, 12-bit DIO를 제공합니다.",
    bullets: [
      "골든핑거 PCIe x16 신호 (x16, x8+x8 또는 x4+x4+x4+x4 분배 지원)",
      "골든핑거 4 x PCIe x1 신호 (1 x4 또는 4 x1 구성 지원)",
      "1 x M.2 M-Key (2242/2280, PCIe Gen4 x4 NVMe) + 4 x SATA 6Gb/s (RAID 0/1/10)",
      "2 x 내부 RS-232/422/485 (2x5 pin, P=2.54) · 1 x 12-bit DIO (2x7 pin)",
    ],
    image: "/images/products/pcie-am5/PCIE-AM5-right.png",
    imageCaption: "온보드 M.2 Gen4 x4, 4x SATA, DP 1.4 180° 및 PICMG 1.3 골든핑거",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "폼 팩터", value: "풀사이즈 PICMG 1.3 싱글보드 컴퓨터 (Full Size SBC)" },
      {
        label: "지원 CPU",
        value: "AMD Socket AM5 · AMD Ryzen™ 7000 & 8000G PHX1 시리즈 데스크톱 프로세서",
      },
      { label: "칩셋", value: "AMD A620" },
      {
        label: "시스템 메모리",
        value: "2 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM Unbuffered DIMM (최대 64GB)",
      },
      {
        label: "쿨링 / 팬 커넥터",
        value: "1 x CPU 팬 커넥터 (1x4 pin) · 1 x 시스템 팬 커넥터 (1x4 pin)",
      },
      { label: "외형 치수 (LxW)", value: "338 mm x 126 mm" },
      { label: "중량 (순중량 / 총중량)", value: "500 g / 1,000 g" },
    ],
  },
  {
    id: "expansion",
    title: "백플레인 확장 · 스토리지 인터페이스",
    rows: [
      {
        label: "PCIe x16 (골든핑거)",
        value: "1 x PCIe x16 신호 (x16, x8 + x8, 또는 x4 + x4 + x4 + x4 분배 지원)",
      },
      {
        label: "PCIe x1 (골든핑거)",
        value: "4 x PCIe x1 신호 (1 x4 또는 4 x1 지원)",
      },
      {
        label: "M.2 (NGFF)",
        value: "1 x M.2 M-Key (2242/2280, PCIe Gen4 x4 NVMe 지원)",
      },
      {
        label: "SATA 스토리지",
        value: "4 x SATA 6Gb/s (RAID 0/1/10 지원)",
      },
    ],
  },
  {
    id: "io",
    title: "디스플레이 · 네트워크 · I/O 인터페이스",
    rows: [
      {
        label: "디스플레이 출력",
        value: "1 x HDMI™ (4K@30Hz) · 1 x 내부 180° DisplayPort 1.4 (4K@60Hz)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x 2.5GbE (LAN1: Intel® I226V · LAN2: Intel® I226V)",
      },
      {
        label: "외부 USB 포트",
        value: "2 x USB 3.2 Gen2x1 (Type-A) · 1 x USB 3.2 Gen2x1 Type-C (10Gb/s)",
      },
      {
        label: "내부 USB 포트",
        value:
          "1 x USB 3.2 Gen2x1 (10Gb/s Type-A) · 2 x USB 3.2 Gen1x2 (5Gb/s, 2x10 pin) · 8 x USB 2.0 (4x 2x4 pin + 백플레인 4x)",
      },
      {
        label: "시리얼 · DIO",
        value: "2 x 내부 RS-232/422/485 (2x5 pin, P=2.54) · 1 x 12-bit Digital I/O (2x7 pin)",
      },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 인증 규격",
    rows: [
      { label: "전원 방식", value: "AT / ATX 전원 공급 모드 지원" },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "PCIE-AM5-R10",
    category: "PICMG 1.3 SBC 본품",
    desc: "AMD Socket AM5 Ryzen™ 7000/8000G PHX1 지원 풀사이즈 PICMG 1.3 CPU 카드, 288-pin DDR5, 듀얼 디스플레이, Dual Intel® 2.5GbE, USB 3.2, M.2, RoHS",
  },
];

export default function PcieAm5Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("cpu-ddr5");
  const [diagramView, setDiagramView] = useState<"angled" | "io" | "back">("angled");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    expansion: true,
    io: false,
    power: false,
  });

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) || FEATURE_TABS[0];

  const datasheetHref =
    product.datasheetUrl?.trim() ||
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/PCIE-AM5_20240523_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "io"
      ? "/images/products/pcie-am5/PCIE-AM5-IO.png"
      : diagramView === "back"
        ? "/images/products/pcie-am5/PCIE-AM5-back.png"
        : "/images/products/pcie-am5/PCIE-AM5-right.png";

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
              핵심 설계 특징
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
            href="/contact?product=PCIE-AM5"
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
                IEI AMD AM5 PICMG 1.3 CPU CARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                AMD A620 · Socket AM5
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              PCIE-AM5
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              PICMG 1.3 풀사이즈 싱글보드 컴퓨터 · AMD Ryzen™ 7000/8000G 지원
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              산업용 백플레인 시스템을 위한 풀사이즈(338 x 126 mm) PICMG 1.3 CPU 카드입니다.
              AMD Socket AM5 Ryzen™ 프로세서와 DDR5 5200MHz(최대 64GB), M.2 PCIe Gen4 x4 NVMe,
              USB 3.2 Gen2 Type-C(10Gb/s), Dual Intel® 2.5GbE LAN 및 유연한 PICMG 1.3 확장을
              지원합니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">AMD AM5</div>
                <div className="text-[11px] text-slate-400">Ryzen™ 7000 / 8000G</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 64GB</div>
                <div className="text-[11px] text-slate-400">5200MHz 듀얼 채널</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">M.2 Gen4 x4</div>
                <div className="text-[11px] text-slate-400">PICMG 1.3 x16/x1</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">Intel® I226V · USB-C</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=PCIE-AM5"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                PCIE-AM5 견적 · 샘플 문의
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
                href={product.externalUrl || "https://www.ieiworld.com/kr/product/PCIE-AM5.php"}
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
                    setGalleryIdx((prev) => (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)
                  }
                  aria-label="이전 이미지"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full border border-slate-200 bg-white/90 p-2 text-slate-700 shadow-md transition hover:bg-blue-600 hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryIdx((prev) => (prev + 1) % GALLERY_ITEMS.length)}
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
                {GALLERY_ITEMS.map((item, idx) => {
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
      <section id="features" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              KEY DESIGN FEATURES
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              PCIE-AM5 핵심 설계 특징
            </h2>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-2.5">
            {FEATURE_TABS.map((tab) => {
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
      <section id="io-dimensions" className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                I/O 인터페이스 및 외형 치수 (338 mm x 126 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "angled", label: "전체 입체 I/O 뷰" },
                { key: "io", label: "후면 브라켓 I/O" },
                { key: "back", label: "후면 PCB · 백플레이트" },
              ].map((btn) => {
                const active = diagramView === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setDiagramView(btn.key as typeof diagramView)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                      active
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-6 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex max-h-[400px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-white p-4">
                <img
                  src={diagramSrc}
                  alt="PCIE-AM5 I/O 및 외형"
                  className="max-h-[360px] w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  후면 외부 I/O 브라켓
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  2 x USB 3.2 Gen2 (Type-A) · 1 x USB 3.2 Gen2 Type-C (10Gb/s) · 1 x HDMI™ · Dual Intel® 2.5GbE
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  온보드 내부 헤더 · 스토리지
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  1 x 내부 180° DP 1.4 · 1 x M.2 Gen4 x4 NVMe · 4 x SATA 6Gb/s · 2 x RS-232/422/485 · 12-bit DIO
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  물리 규격 및 인증
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  338 mm x 126 mm (Full-Size PICMG 1.3) · 500 g · CE / FCC / KC / RoHS
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Spec Accordion */}
      <section id="specs" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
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
            {SPEC_SECTIONS.map((sec) => {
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
                {ORDERING_ITEMS.map((item) => (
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
                PICMG 1.3 백플레인 및 랙마운트 섀시 통합 지원
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                아이씨테크는 <strong className="text-slate-900">PCIE-AM5</strong>와 호환되는 IEI
                PICMG 1.3 패시브 백플레인, 4U 랙마운트 섀시, AMD Ryzen™ CPU / DDR5 메모리 / 산업용
                쿨러 통합 조립 및 에이징 테스트 후 납품을 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• PCIE-AM5 보드 x 1</li>
                <li>• I/O 실드 브라켓 x 1</li>
                <li>• SATA 데이터 케이블 x 1</li>
                <li>• 빠른 시작 가이드 (QIG) x 1</li>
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
