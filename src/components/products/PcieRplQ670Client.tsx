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
    src: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670.png",
    caption: "IEI PCIE-RPL-Q670 풀사이즈 PICMG 1.3 싱글보드 컴퓨터 (338 x 126 mm)",
  },
  {
    id: "angled",
    label: "사선 입체 뷰",
    src: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-view4.png",
    caption: "PCIE-RPL-Q670 사선 뷰 — M.2 M-Key, 4x SATA, DP 180°, PICMG 1.3 골든핑거",
  },
  {
    id: "io",
    label: "후면 외부 I/O",
    src: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-IO.png",
    caption: "후면 I/O 브라켓 구성 (1x HDMI™ 1.4, 2x USB 3.2 Gen2 10Gb/s, Dual Intel® 2.5GbE)",
  },
  {
    id: "back",
    label: "보드 후면 뷰",
    src: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-view3.png",
    caption: "PCIE-RPL-Q670 후면 PCB 및 LGA1700 백플레이트 구조",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr5",
    label: "LGA1700 · DDR5 96GB",
    badge: "PICMG 1.3 COMPUTING",
    title: "Intel® 12/13/14세대 Core™ (최대 65W) & Q670E · DDR5 96GB 지원",
    description:
      "LGA1700 소켓 기반의 Intel® 12/13/14세대 Alder Lake-S / Raptor Lake 프로세서(최대 65W TDP)와 Intel® Q670E/Q670 칩셋을 탑재한 풀사이즈 PICMG 1.3 싱글보드 컴퓨터입니다. 2개의 288-pin 5200MHz 듀얼 채널 DDR5 U-DIMM 슬롯으로 최대 96GB 메모리를 지원합니다.",
    bullets: [
      "LGA1700 Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®, Celeron® (최대 65W)",
      "Intel® Q670E / Q670 산업용 칩셋 탑재",
      "2 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM U-DIMM (최대 96GB)",
      "TPM 2.0 (TPM-IN03 모듈) 및 Intel® PTT 하드웨어 보안 지원",
    ],
    image: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670.png",
    imageCaption: "PCIE-RPL-Q670 LGA1700 소켓 및 듀얼 채널 DDR5 DIMM 레이아웃",
  },
  {
    id: "display-lan",
    label: "HDMI · DP · Dual 2.5GbE",
    badge: "DISPLAY & 2.5GbE NETWORK",
    title: "4K HDMI/DisplayPort 출력과 Dual Intel® 2.5GbE 고속 네트워크",
    description:
      "후면 I/O 브라켓에 HDMI™ 1.4(4K@30Hz), 2개의 USB 3.2 Gen2(10Gb/s), Dual Intel® 2.5GbE LAN(I226-LM / I226-V)을 집약했습니다. 온보드 DisplayPort 1.4(4K@60Hz, 180°) 및 IEI iDPM 디스플레이 모듈 지원으로 다중 모니터 구성을 구현합니다.",
    bullets: [
      "1 x HDMI™ 1.4 (4K@30Hz) + 1 x DP 1.4 (4K@60Hz, 180°) + 옵션 DP 1.4(MOQ 100)",
      "LAN1: Intel® I226-LM 2.5GbE · LAN2: Intel® I226-V 2.5GbE 컨트롤러",
      "후면 2x USB 3.2 Gen2 (10Gb/s) + 내부 Type-A 180° USB 3.2 Gen2 (10Gb/s)",
      "내부 4x USB 3.2 Gen1 (5Gb/s) + 백플레인 4x USB 2.0 연결",
    ],
    image: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-IO.png",
    imageCaption: "후면 외부 I/O (HDMI 1.4, 2x USB 3.2 Gen2, Dual 2.5GbE LAN)",
  },
  {
    id: "picmg-io",
    label: "PICMG 1.3 · M.2 · SATA RAID",
    badge: "BACKPLANE & INDUSTRIAL I/O",
    title: "PICMG 1.3 백플레인 확장과 M.2 NVMe · SATA RAID 0/1/5/10",
    description:
      "PICMG 1.3 골든핑거를 통해 백플레인으로 1x PCIe Gen3 x16, 4x PCIe Gen3 x1 및 4x PCI 신호를 전달해 다수의 확장 카드를 수용합니다. 온보드 M.2 M-Key(2242/2280, PCIe Gen3 x4 NVMe)와 4x SATA 6Gb/s(RAID 0/1/5/10), 4x COM(RS-485 AFC 포함), 12-bit DIO를 갖췄습니다.",
    bullets: [
      "PICMG 1.3 골든핑거: 1 x PCIe Gen3 x16 + 4 x PCIe Gen3 x1 + 4 x PCI 신호",
      "1 x M.2 M-Key (2242/2280, PCIe Gen3 x4 NVMe) + 4 x SATA 6Gb/s (RAID 0/1/5/10)",
      "4 x 내부 COM: RS-232 x2 + RS-232/422/485(AFC 지원) x2",
      "1 x 12-bit DIO (2x7 pin), 1 x I²C (1x4 pin), iAUDIO(AC-KIT-888S 지원)",
    ],
    image: "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-view4.png",
    imageCaption: "온보드 M.2 NVMe, 4x SATA, 시리얼/USB 헤더 및 PICMG 1.3 골든핑거",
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
        value:
          "LGA1700 소켓 · Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®, Celeron® 프로세서 (최대 65W)",
      },
      { label: "칩셋", value: "Intel® Q670E / Q670" },
      {
        label: "시스템 메모리",
        value: "2 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM Unbuffered DIMM (최대 96GB)",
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
        label: "백플레인 확장 (골든핑거)",
        value: "1 x PCIe Gen3 x16 신호 · 4 x PCIe Gen3 x1 신호 · 4 x PCI 신호 (PICMG 1.3)",
      },
      {
        label: "M.2 (카드 슬롯)",
        value: "1 x M.2 M-Key (2242/2280, PCIe Gen3 x4 NVMe 지원)",
      },
      {
        label: "SATA 스토리지",
        value: "4 x SATA 6Gb/s (RAID 0/1/5/10 지원)",
      },
    ],
  },
  {
    id: "io",
    title: "디스플레이 · 네트워크 · I/O · 보안",
    rows: [
      {
        label: "디스플레이 출력",
        value:
          "1 x HDMI™ 1.4 (4K@30Hz) · 1 x DisplayPort 1.4 (4K@60Hz, 180°) · 1 x DP 1.4 옵션(MOQ 100) · iDPM 모듈 지원",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x 2.5GbE (LAN1: Intel® I226-LM · LAN2: Intel® I226-V)",
      },
      {
        label: "오디오",
        value: "HD Audio · 1 x iAUDIO 헤더 (IEI AC-KIT-888S 오디오 모듈 지원, 2x5 pin)",
      },
      {
        label: "시리얼 (COM)",
        value:
          "2 x 내부 RS-232 (2x5 pin, P=2.54) · 2 x 내부 RS-232/422/485 (2x5 pin, P=2.54, RS-485 AFC 지원)",
      },
      {
        label: "USB 인터페이스",
        value:
          "2 x 외부 USB 3.2 Gen2x1 (10Gb/s) · 1 x 내부 USB 3.2 Gen2x1 (Type-A 180°) · 4 x 내부 USB 3.2 Gen1x2 (2x10 pin, 5Gb/s) · 4 x 내부 USB 2.0 (백플레인 연결)",
      },
      {
        label: "기타 I/O / 보안",
        value: "1 x 12-bit DIO (2x7 pin) · 1 x I²C (1x4 pin) · TPM 2.0 (TPM-IN03 모듈) & Intel® PTT",
      },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 인증 규격",
    rows: [
      { label: "전원 방식", value: "AT / ATX 전원 공급 모드 지원 (ErP/EuP 준수)" },
      {
        label: "소비 전력 (참고)",
        value:
          "3.3V@2.39A, 5V@9.68A, 12V@6.56A, 5VSB@0.35A (Intel® Core™ i9-12900 + DDR5 5600MHz 16GB 기준, EuP 비활성)",
      },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "PCIE-RPL-Q670-R10",
    category: "PICMG 1.3 SBC 본품",
    desc: "LGA1700 Intel® 12/13/14세대 Core™(최대 65W) 지원 풀사이즈 PICMG 1.3 CPU 카드, Q670E, DDR5, HDMI, iDPM, Dual Intel® 2.5GbE, USB 3.2, SATA 6Gb/s, M.2, HD Audio, RoHS",
  },
];

export default function PcieRplQ670Client({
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
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/PCIE-RPL-Q670_20251113_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "io"
      ? "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-IO.png"
      : diagramView === "back"
        ? "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-view3.png"
        : "/images/products/pcie-rpl-q670/PCIE-RPL-Q670-view4.png";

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
            href="/contact?product=PCIE-RPL-Q670"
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
                IEI FULL-SIZE PICMG 1.3 CPU CARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® Q670E · LGA1700
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              PCIE-RPL-Q670
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              PICMG 1.3 풀사이즈 싱글보드 컴퓨터 · Intel® 12/13/14세대 지원
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              산업용 4U 랙마운트 백플레인 시스템을 위한 풀사이즈(338 x 126 mm) PICMG 1.3 CPU
              카드입니다. LGA1700 Intel® Core™ 프로세서(최대 65W), DDR5 5200MHz(최대 96GB),
              Dual Intel® 2.5GbE LAN, M.2 NVMe, 4x SATA RAID 및 다중 PCIe/PCI 백플레인 확장을
              지원합니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">LGA1700</div>
                <div className="text-[11px] text-slate-400">12/13/14세대 (65W)</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 96GB</div>
                <div className="text-[11px] text-slate-400">5200MHz 듀얼 채널</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">PICMG 1.3</div>
                <div className="text-[11px] text-slate-400">PCIe x16/x1 + 4x PCI</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">I226-LM / I226-V</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=PCIE-RPL-Q670"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                PCIE-RPL-Q670 견적 · 샘플 문의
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
                href={product.externalUrl || "https://www.ieiworld.com/kr/product/PCIE-RPL-Q670.php"}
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
              PCIE-RPL-Q670 핵심 설계 특징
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
                  alt="PCIE-RPL-Q670 I/O 및 외형"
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
                  1 x HDMI™ 1.4 · 2 x USB 3.2 Gen2 (10Gb/s) · Dual Intel® 2.5GbE RJ-45
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600">
                  온보드 내부 헤더 · 스토리지
                </div>
                <p className="mt-1.5 text-sm font-semibold text-slate-900">
                  1 x DP 1.4 (180°) · 4 x SATA 6Gb/s · 1 x M.2 M-Key NVMe · 4 x COM · 12-bit DIO · USB 3.2 Gen2/Gen1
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
                PICMG 1.3 백플레인 및 4U 랙마운트 통합 지원
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                아이씨테크는 <strong className="text-slate-900">PCIE-RPL-Q670</strong>과 호환되는
                IEI PICMG 1.3 패시브 백플레인(예: PE-14S4), 4U 랙마운트 섀시, CPU/DDR5 메모리 및
                산업용 쿨러 통합 조립·에이징 테스트 납품을 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• PCIE-RPL-Q670 보드 x 1</li>
                <li>• 미니 점퍼 팩 x 1</li>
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
