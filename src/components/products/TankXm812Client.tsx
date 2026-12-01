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
  ShieldCheck,
  Sparkles,
  Thermometer,
  Wrench,
  X,
  Zap,
} from "lucide-react";
import type { Product } from "@/data/products";
import TankXm81ExpansionSection from "@/components/products/TankXm81ExpansionSection";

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
    src: "/images/products/tank-xm812/TANK-XM812.png",
    caption: "TANK-XM812 압출 알루미늄 합금 팬리스 섀시 (230.6 x 255 x 68.7 mm)",
  },
  {
    id: "front",
    label: "전면부 I/O",
    src: "/images/products/tank-xm812/TANK-XM812-Front.png",
    caption: "전면부 I/O (Dual 2.5GbE, 6x USB 3.2 Gen2, 2x USB-C, DP++, HDMI, 2x COM, 듀얼 전원)",
  },
  {
    id: "back",
    label: "후면부 I/O",
    src: "/images/products/tank-xm812/TANK-XM812-Back.png",
    caption: "후면부 I/O (4x RS-232, 12-bit DIO, Mic/Line-out, Remote Power, SYS_FAN)",
  },
  {
    id: "fan",
    label: "외부 팬 키트",
    src: "/images/products/tank-xm812/TANK-XM812-Fan.png",
    caption: "고부하 환경 대응 외부 4-pin 시스템 팬 키트 장착 구성",
  },
];

const FEATURE_TABS = [
  {
    id: "amd-am5",
    label: "AMD AM5 · B650 · DDR5",
    badge: "AMD RYZEN™ AM5 PLATFORM",
    title: "AMD Ryzen™ 7000/8000 AM5 프로세서 & B650 · DDR5 96GB 지원",
    description:
      "AMD Socket AM5 기반의 Ryzen™ 7 8700G(8코어, 최대 5.1GHz) 및 Ryzen™ 5 8600G(6코어, 최대 5.0GHz) 프로세서와 AMD B650 칩셋을 탑재한 러기드 팬리스 임베디드 컴퓨터입니다. 2개의 SO-DIMM DDR5 5200MHz 슬롯(기본 8GB 탑재, 최대 96GB)과 2x 2.5\" SATA RAID 0/1, M.2 NVMe를 지원합니다.",
    bullets: [
      "AMD Ryzen™ 7 8700G (8코어, 65W) / Ryzen™ 5 8600G (6코어, 65W)",
      "2 x SO-DIMM DDR5 5200MHz (8GB 기본 탑재, 최대 96GB 확장)",
      "2 x 2.5\" SATA 6Gb/s HDD/SSD 베이 (RAID 0/1) + M.2 2280 M-key (PCIe Gen4 x4)",
      "1 x M.2 2230 A-key (USB 2.0 + PCIe Gen3 x1) 및 백플레인 확장 옵션",
    ],
    image: "/images/products/tank-xm812/TANK-XM812.png",
    imageCaption: "TANK-XM812 AMD AM5 팬리스 산업용 컴퓨터 본체",
  },
  {
    id: "display-io",
    label: "쿼드 출력 · USB-C · 2.5GbE",
    badge: "DISPLAY & INDUSTRIAL I/O",
    title: "HDMI · DP++ · 2x USB-C 디스플레이와 6x USB 3.2 Gen2 · Dual 2.5GbE",
    description:
      "전면부에 HDMI, DP++, 그리고 디스플레이 출력과 10Gbps 데이터 전송을 겸하는 2개의 USB Type-C 포트를 갖춰 다중 모니터 구성이 가능합니다. 또한 Dual Intel® 2.5GbE LAN(I226-V, I226-LM colay), 6x USB 3.2 Gen2, 6x COM, 12-bit DIO를 기본 제공합니다.",
    bullets: [
      "1 x HDMI + 1 x DP++ + 2 x USB Type-C (Display + USB 3.2 Gen2)",
      "2 x RJ-45 2.5GbE (Intel® I226-V, I226-LM colay)",
      "6 x USB 3.2 Gen2 + 2 x RS-232/422/485 + 4 x RS-232 + 12-bit DIO (6-in/6-out)",
      "12~28V DC 듀얼 전원 입력 (DC Jack & Terminal Block) 및 AT/ATX 스위치",
    ],
    image: "/images/products/tank-xm812/TANK-XM812-Front.png",
    imageCaption: "전면부 듀얼 전원, 디스플레이, USB-C, 2.5GbE 및 COM 포트 구성",
  },
  {
    id: "thermal-rugged",
    label: "팬리스 · -20°C~60°C · MIL-STD",
    badge: "RUGGED RELIABILITY",
    title: "팬리스 알루미늄 방열 구조와 MIL-STD-810H 내진동·광온도 신뢰성",
    description:
      "압출 알루미늄 합금 히트싱크 바디로 50W TDP CPU 기준 -20°C ~ 60°C, 65W TDP CPU 기준 -20°C ~ 50°C 환경에서 팬 없이 안정적으로 동작합니다. 고부하 환경에서는 외부 4-pin 시스템 팬 커넥터를 통해 옵션 팬 키트를 장착할 수 있으며, MIL-STD-810H 내진동 규격을 충족합니다.",
    bullets: [
      "-20°C ~ 60°C (CPU TDP 50W & SSD) / -20°C ~ 50°C (CPU TDP 65W & SSD)",
      "MIL-STD-810H 514.8C-I 내진동 및 IEC68-2-27 5G(11ms) 내충격 규격 (SSD 기준)",
      "후면 4x RS-232, 12-bit DIO, Remote Power 및 외부 4-pin 팬 커넥터",
      "CE / FCC / KC / RoHS 산업용 안전·전자파 인증 규격 준수",
    ],
    image: "/images/products/tank-xm812/TANK-XM812-Fan.png",
    imageCaption: "팬리스 알루미늄 히트싱크 및 외부 팬 키트 확장 구조",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 스토리지",
    rows: [
      { label: "모델명", value: "TANK-XM812" },
      {
        label: "지원 CPU",
        value:
          "AMD Socket AM5 Ryzen™ 7000/8000 시리즈 (Ryzen™ 7 8700G 4.2~5.1GHz 8코어 65W / Ryzen™ 5 8600G 4.3~5.0GHz 6코어 65W)",
      },
      { label: "칩셋", value: "AMD B650" },
      {
        label: "시스템 메모리",
        value: "2 x SO-DIMM DDR5 5200MHz (8GB 기본 탑재, 최대 96GB 지원)",
      },
      {
        label: "스토리지 베이",
        value: "2 x 2.5\" SATA 6Gb/s HDD/SSD 베이 (RAID 0/1 지원)",
      },
      {
        label: "M.2 / 확장",
        value: "1 x M.2 2280 M-key (PCIe Gen4 x4) · 1 x M.2 2230 A-key (USB 2.0 + PCIe Gen3 x1) · 백플레인 옵션",
      },
    ],
  },
  {
    id: "io",
    title: "I/O 인터페이스 · 디스플레이 · 네트워크 · 보안",
    rows: [
      {
        label: "디스플레이 출력",
        value: "1 x HDMI · 1 x DP++ · 2 x USB Type-C (Display 출력 + USB 3.2 Gen2 지원)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x RJ-45 2.5GbE (Intel® I226-V, I226-LM colay)",
      },
      { label: "USB 포트", value: "6 x USB 3.2 Gen 2 + 2 x USB Type-C" },
      {
        label: "시리얼 (COM) / DIO",
        value: "2 x RS-232/422/485 · 4 x RS-232 · 12-bit Digital I/O (6-in / 6-out)",
      },
      { label: "오디오", value: "1 x Mic · 1 x Line-out" },
      {
        label: "보안 / 워치독",
        value: "1 x 20-pin TPM 커넥터 (옵션 TPM-IN03 모듈) · 워치독 타이머 (1~255초/분 프로그래밍)",
      },
    ],
  },
  {
    id: "power-physical",
    title: "전원 · 쿨링 · 외형 · 물리 사양",
    rows: [
      {
        label: "전원 입력",
        value: "DC Jack (12V ~ 28V DC) · Terminal Block (12V ~ 28V DC)",
      },
      {
        label: "소비 전력 (참고)",
        value: "12V @ 6.95A (AMD Ryzen™ 7 8700G + 8GB 메모리 기준)",
      },
      {
        label: "버튼 / 상태 LED",
        value: "전원 버튼, 리셋 버튼, AT/ATX 스위치 · 전원 LED(녹색), HDD LED(황색)",
      },
      {
        label: "쿨링 방식",
        value: "팬리스 (Fanless) · 외부 4-pin 시스템 팬 커넥터 기본 제공",
      },
      { label: "섀시 재질 / 색상", value: "압출 알루미늄 합금 (Extruded aluminum alloy) / 블랙" },
      { label: "외형 치수 (WxDxH)", value: "230.6 x 255 x 68.7 mm" },
      { label: "중량 (순중량 / 총중량)", value: "3.18 kg / 5 kg" },
    ],
  },
  {
    id: "environment",
    title: "내환경 신뢰성 · 인증 · 지원 OS",
    rows: [
      {
        label: "동작 온도",
        value: "-20°C ~ 60°C (CPU TDP 50W & SSD) · -20°C ~ 50°C (CPU TDP 65W & SSD)",
      },
      { label: "동작 습도", value: "10% ~ 95% (비응축)" },
      {
        label: "내충격 / 내진동",
        value: "IEC68-2-27 반정현파 5G, 11ms, 100회 (SSD) · MIL-STD-810H 514.8C-I 랜덤 진동 (SSD)",
      },
      { label: "안전 · 전자파 인증", value: "CE / FCC / KC / RoHS 준수" },
      { label: "지원 운영체제", value: "Microsoft Windows 10 / Windows 11, Linux" },
    ],
  },
];

const ORDERING_MODELS = [
  {
    partNo: "TANK-XM812-87AC-R10",
    cpu: "AMD Ryzen™ 7 8700G (최대 5.1GHz, 8코어, TDP 65W)",
    ram: "DDR5 8GB 탑재",
    ioPower: "PCIe x8/x4/x1 확장 대응, HDMI/DP/USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM812-85AC-R10",
    cpu: "AMD Ryzen™ 5 8600G (최대 5.0GHz, 6코어, TDP 65W)",
    ram: "DDR5 8GB 탑재",
    ioPower: "PCIe x8/x4/x1 확장 대응, HDMI/DP/USB4, 12~28V DC, RoHS",
  },
];

export default function TankXm812Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("amd-am5");
  const [ioView, setIoView] = useState<"front" | "back" | "fan">("front");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    io: true,
    "power-physical": false,
    environment: false,
  });

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) || FEATURE_TABS[0];

  const datasheetHref =
    product.datasheetUrl?.trim() ||
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Industrial_System/TANK-XM812_20250731.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({
      system: open,
      io: open,
      "power-physical": open,
      environment: open,
    });
  };

  const ioImageSrc =
    ioView === "back"
      ? "/images/products/tank-xm812/TANK-XM812-Back.png"
      : ioView === "fan"
        ? "/images/products/tank-xm812/TANK-XM812-Fan.png"
        : "/images/products/tank-xm812/TANK-XM812-Front.png";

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
            <a href="#flexible-expansion" className="hover:text-blue-600">
              확장 섀시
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
            href="/contact?product=TANK-XM812"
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
                IEI AMD AM5 FANLESS SYSTEM
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                AMD B650 · Socket AM5
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              TANK-XM812
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              AMD Ryzen™ 7000/8000 AM5 탑재 러기드 팬리스 산업용 컴퓨터
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              AMD Socket AM5 Ryzen™ 7 8700G / Ryzen™ 5 8600G 프로세서와 AMD B650 칩셋, DDR5
              5200MHz(최대 96GB) 메모리를 탑재한 팬리스 임베디드 시스템입니다. HDMI, DP++, 2x
              USB-C 디스플레이 출력과 Dual 2.5GbE LAN, 6x COM, 12-bit DIO 및 -20°C ~ 60°C 광온도
              운전을 지원합니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">AMD Ryzen™ AM5</div>
                <div className="text-[11px] text-slate-400">8700G / 8600G (65W)</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 5200MHz</div>
                <div className="text-[11px] text-slate-400">최대 96GB SO-DIMM</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">6x USB · 2x USB-C</div>
                <div className="text-[11px] text-slate-400">Dual 2.5GbE · 6x COM</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Thermometer className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">-20°C ~ 60°C</div>
                <div className="text-[11px] text-slate-400">팬리스 · MIL-STD-810H</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=TANK-XM812"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                TANK-XM812 견적 · 샘플 문의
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
                href={product.externalUrl || "https://www.ieiworld.com/en/product/TANK-XM812.php"}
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
      <section
        id="features"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-slate-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              KEY DESIGN FEATURES
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              TANK-XM812 핵심 설계 특징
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

      <TankXm81ExpansionSection modelCode="TANK-XM812" />

      {/* 3. I/O & Dimensions Viewer */}
      <section
        id="io-dimensions"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                전·후면 I/O 인터페이스 및 외형 치수 (230.6 x 255 x 68.7 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "front", label: "전면부 I/O" },
                { key: "back", label: "후면부 I/O" },
                { key: "fan", label: "외부 팬 키트 구성" },
              ].map((btn) => {
                const active = ioView === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setIoView(btn.key as typeof ioView)}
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
                  src={ioImageSrc}
                  alt="TANK-XM812 I/O 및 외형"
                  className="max-h-[360px] w-full object-contain"
                />
              </div>
            </div>
            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  전면부 I/O 인터페이스
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  Dual 2.5GbE LAN · 6x USB 3.2 Gen2 · 2x USB Type-C · HDMI · DP++ · 2x RS-232/422/485 · Dual Power
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  후면부 I/O 인터페이스
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  4x RS-232 (COM3~6) · 12-bit DIO · Mic/Line-out Audio · Remote Power · 외부 4-pin SYS_FAN
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  물리 규격 및 인증
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  230.6 x 255 x 68.7 mm · 3.18 / 5 kg · CE / FCC / KC / RoHS 준수
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Spec Accordion */}
      <section
        id="specs"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-slate-50 py-16"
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
      <section id="ordering" className="scroll-mt-[128px] md:scroll-mt-[160px] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            ORDERING INFORMATION
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            주문 정보 (Part No.) 및 기본 구성품
          </h2>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-900 text-xs text-white">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">품번 (Part No.)</th>
                  <th className="px-5 py-3.5 font-semibold">프로세서</th>
                  <th className="px-5 py-3.5 font-semibold">기본 메모리</th>
                  <th className="px-5 py-3.5 font-semibold">확장 · 디스플레이 · 전원</th>
                  <th className="px-5 py-3.5 text-right font-semibold">문의</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ORDERING_MODELS.map((m) => (
                  <tr key={m.partNo} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-blue-700">
                      {m.partNo}
                    </td>
                    <td className="px-5 py-3.5 font-medium text-slate-900">{m.cpu}</td>
                    <td className="px-5 py-3.5 text-slate-600">{m.ram}</td>
                    <td className="px-5 py-3.5 text-slate-600">{m.ioPower}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/contact?product=${encodeURIComponent(m.partNo)}`}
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
                맞춤형 스토리지 · OS 사전 설치 지원
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                아이씨테크는 <strong className="text-slate-900">TANK-XM812</strong> 출고 전 DDR5
                메모리 증설(최대 96GB), 산업용 NVMe/SATA SSD 장착, Windows IoT / Linux OS 설치 및
                에이징 테스트를 일괄 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• 월 마운팅 키트 x 1</li>
                <li>• 마운팅 나사 세트 x 1</li>
                <li>• 터미널 블록 x 2</li>
                <li>• SATA 케이블 x 1</li>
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
