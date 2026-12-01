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
    src: "/images/products/imba-am5/IMBA-AM5.png",
    caption: "IEI IMBA-AM5 AMD AM5 Ryzen™ ATX 산업용 메인보드",
  },
  {
    id: "internal-io",
    label: "내부 I/O 배치",
    src: "/images/products/imba-am5/img_38.webp",
    caption: "IMBA-AM5 내부 커넥터 · DDR5 DIMM · PCIe Gen4 확장 슬롯 배치도",
  },
  {
    id: "external-io",
    label: "후면 외부 I/O",
    src: "/images/products/imba-am5/img_39.webp",
    caption: "후면 I/O 브라켓 구성 (Dual 2.5GbE, 2x HDMI, DP, USB 3.2 Gen2, COM, 오디오)",
  },
  {
    id: "expansion",
    label: "PCIe · 확장 구조",
    src: "/images/products/imba-am5/img_12.webp",
    caption: "PCIe Gen4 x16 / x4 / x1 및 M.2 M-Key NVMe 고속 확장 아키텍처",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr5",
    label: "AMD AM5 · DDR5 5200MHz",
    badge: "NEXT-GEN AMD PLATFORM",
    title: "AMD Ryzen™ 7000 · 8000G · 9000 PHX1 프로세서 & DDR5 128GB 지원",
    description:
      "최신 AMD Socket AM5 플랫폼과 AMD B650 칩셋을 채택하여 고성능 AMD Ryzen™ 7000 / 8000G / 9000 PHX1 시리즈 데스크톱 프로세서를 지원합니다. 4개의 288-pin DDR5 5200MHz 듀얼 채널 U-DIMM 슬롯으로 최대 128GB까지 확장할 수 있어 차세대 AI 비전 및 대용량 산업 연산에 최적화되어 있습니다.",
    bullets: [
      "AMD Socket AM5: Ryzen™ 7000 · 8000G · 9000 PHX1 시리즈 지원",
      "4 x 288-pin 5200MHz 듀얼 채널 DDR5 U-DIMM (최대 128GB)",
      "고속 메모리 대역폭으로 실시간 영상 처리 및 AI 추론 응답성 극대화",
      "-10°C ~ 60°C 산업용 동작 온도 및 장기 공급 로드맵 지원",
    ],
    image: "/images/products/imba-am5/img_38.webp",
    imageCaption: "AMD AM5 소켓 및 4x DDR5 DIMM 내부 레이아웃",
  },
  {
    id: "pcie-raid",
    label: "PCIe Gen4 · RAID 0/1/10",
    badge: "EXPANSION & STORAGE",
    title: "총 7개 PCIe Gen4 슬롯과 M.2 NVMe · SATA RAID 0/1/10 데이터 보호",
    description:
      "고성능 GPU 카드, 고속 프레임 그래버, 모션 제어 카드를 유연하게 장착할 수 있도록 PCIe Gen4 x16(1개), Open-end PCIe Gen4 x4(2개), Open-end PCIe Gen4 x1(4개) 슬롯을 제공합니다. 여기에 M.2 M-Key(PCIe Gen4 x2 NVMe)와 4개의 SATA 6Gb/s(RAID 0/1/10)를 결합해 고속 스토리지와 데이터 이중화를 보장합니다.",
    bullets: [
      "1 x PCIe Gen4 x16 (Ryzen™ 8000G PHX1 장착 시 x8 신호 지원)",
      "2 x PCIe Gen4 x4 (Open-end) + 4 x PCIe Gen4 x1 (Open-end)",
      "1 x M.2 M-Key (2242/2280, PCIe Gen4 x2 NVMe SSD 지원)",
      "4 x SATA 6Gb/s 포트 (RAID 0/1/10 데이터 보호 및 성능 향상)",
    ],
    image: "/images/products/imba-am5/img_12.webp",
    imageCaption: "PCIe Gen4 다중 확장 슬롯 및 스토리지 구성",
  },
  {
    id: "display-lan",
    label: "4K 트리플 디스플레이 · 2.5GbE",
    badge: "DISPLAY & NETWORK",
    title: "2x HDMI + DP 4K 트리플 독립 출력과 Dual Intel® 2.5GbE 고속 네트워크",
    description:
      "후면 I/O에 2개의 HDMI™(최대 4096 x 2304@30Hz)와 1개의 DisplayPort(최대 4096 x 2304@60Hz)를 기본 탑재하여 별도 그래픽 카드 없이도 3중 독립 4K 디스플레이를 구현합니다. 또한 2개의 Intel® I226V 2.5GbE LAN 포트로 고속 카메라 및 공장 네트워크와 안정적으로 연동됩니다.",
    bullets: [
      "2 x HDMI™ (최대 4096 x 2304@30Hz) + 1 x DisplayPort (4096 x 2304@60Hz)",
      "Dual Intel® I226V 2.5GbE 컨트롤러 기반 저지연 고속 네트워크",
      "Realtek ALC888S HD Audio 코덱 (후면 3단 오디오 잭 + 전면 오디오 헤더)",
      "USB 3.2 Gen2(10Gb/s) 4포트 포함 총 10개 USB 인터페이스 지원",
    ],
    image: "/images/products/imba-am5/img_15.webp",
    imageCaption: "4K 트리플 디스플레이 및 고속 네트워크 연동",
  },
  {
    id: "cooling-io",
    label: "AIO 수랭 지원 · AFC 시리얼",
    badge: "COOLING & INDUSTRIAL I/O",
    title: "전용 AIO 수랭 펌프 헤더와 RS-485 자동 흐름 제어(AFC) 6x COM 포트",
    description:
      "고성능 Ryzen™ 프로세서의 발열을 안정적으로 제어하기 위해 CPU 팬·시스템 팬(2개) 외에 전용 AIO 수랭 펌프 커넥터(1x4 pin)를 기본 탑재했습니다. 또한 6개의 COM 포트(RS-232/422/485 2개 + RS-232 4개)는 RS-485 AFC(자동 흐름 제어)를 지원하고, 12-bit DIO로 현장 설비를 정밀하게 제어합니다.",
    bullets: [
      "1 x AIO PUMP 커넥터 (1x4 pin) + 1 x CPU 팬 + 2 x 시스템 팬 커넥터",
      "6 x COM: 외부 RS-232/422/485 x1 + 내부 RS-232/422/485 x1 (AFC) + 내부 RS-232 x4",
      "1 x 12-bit 디지털 I/O (DIO, 2x7 pin) 현장 센서·릴레이 직결",
      "AT / ATX 전원 공급 모드 지원",
    ],
    image: "/images/products/imba-am5/img_39.webp",
    imageCaption: "후면 외부 I/O 포트 및 산업용 인터페이스 구성",
  },
];

const APPLICATION_CASES = [
  {
    id: "automation",
    tab: "산업 자동화 (FA)",
    title: "스마트팩토리 공정 자동화 및 다중 설비 제어",
    description:
      "다수의 PCIe Gen4 확장 슬롯과 RS-485 AFC 지원 시리얼 포트, 12-bit DIO를 결합해 공장 내 PLC, 모션 컨트롤러, 검사 센서를 단일 ATX 보드에서 실시간 제어합니다.",
    points: [
      "6x COM 포트 및 12-bit DIO로 레거시 공장 설비 완벽 호환",
      "SATA RAID 0/1/10 구성으로 생산 이력 데이터 손실 방지",
      "-10°C ~ 60°C 산업용 동작 환경 대응",
    ],
    image: "/images/products/imba-am5/img_27.webp",
  },
  {
    id: "medical",
    tab: "의료 영상 · 진단",
    title: "고해상도 의료 영상 진단 및 정밀 계측 워크스테이션",
    description:
      "AMD Ryzen™ 고성능 연산과 128GB DDR5 대용량 메모리, 4K 트리플 디스플레이 출력으로 CT·초음파·내시경 등 고정밀 의료 영상 처리와 다중 모니터 판독 환경을 구현합니다.",
    points: [
      "4K@60Hz DP + 듀얼 HDMI 트리플 독립 디스플레이",
      "AIO 수랭 펌프 지원으로 고부하 영상 재구성 시 저소음·저발열 유지",
      "Realtek ALC888S HD Audio 및 다중 USB 3.2 Gen2 (10Gb/s)",
    ],
    image: "/images/products/imba-am5/img_28.webp",
  },
  {
    id: "signage",
    tab: "디지털 사이니지",
    title: "초고화질 멀티 스크린 디지털 사이니지 · 관제 월",
    description:
      "별도 외장 그래픽 카드 없이 2x HDMI와 DisplayPort를 통해 최대 3대의 4K 대형 디스플레이를 독립 구동하며, 2.5GbE 듀얼 랜으로 고화질 미디어 콘텐츠를 빠르게 동기화합니다.",
    points: [
      "3중 독립 4K 출력 지원 (2x HDMI™ + 1x DP)",
      "Dual 2.5GbE LAN 기반 원격 관제 및 대용량 영상 스트리밍",
      "AT/ATX 전원 모드 지원으로 무인 키오스크·전광판 자동 복구",
    ],
    image: "/images/products/imba-am5/img_29.webp",
  },
  {
    id: "vision",
    tab: "머신비전 · 영상처리",
    title: "고속 머신비전 검사 및 AI 이미지 프로세싱",
    description:
      "PCIe Gen4 x16 슬롯에 AI 가속 GPU를 장착하고, Dual 2.5GbE와 4개의 USB 3.2 Gen2(10Gb/s) 포트에 다채널 산업용 카메라를 연결해 실시간 불량 검사를 수행합니다.",
    points: [
      "PCIe Gen4 x16 + x4/x1 Open-end 슬롯으로 GPU·캡처 보드 동시 장착",
      "5200MHz DDR5 듀얼 채널 메모리로 초고속 프레임 버퍼링",
      "Dual Intel® I226V 2.5GbE GigE Vision 카메라 최적화",
    ],
    image: "/images/products/imba-am5/img_30.webp",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "폼 팩터", value: "ATX 산업용 마더보드 (244 mm x 305 mm)" },
      {
        label: "지원 CPU",
        value: "AMD Socket AM5 · AMD Ryzen™ 7000 / 8000G / 9000 PHX1 시리즈 데스크톱 프로세서",
      },
      { label: "칩셋", value: "AMD B650" },
      {
        label: "시스템 메모리",
        value: "4 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM U-DIMM (최대 128GB)",
      },
      {
        label: "쿨링 / 팬 커넥터",
        value:
          "1 x CPU 팬 커넥터 (1x4 pin) · 1 x AIO 수랭 PUMP 커넥터 (1x4 pin) · 2 x 시스템 팬 커넥터 (1x4 pin)",
      },
      { label: "중량 (순중량 / 총중량)", value: "700 g / 1,200 g" },
    ],
  },
  {
    id: "expansion",
    title: "확장 슬롯 · 스토리지 인터페이스",
    rows: [
      {
        label: "PCIe x16",
        value: "1 x PCIe Gen4 x16 슬롯 (Ryzen™ 8000G PHX1 프로세서 장착 시 x8 신호)",
      },
      { label: "PCIe x4", value: "2 x PCIe Gen4 x4 슬롯 (Open-end, Slot 3 & 4)" },
      { label: "PCIe x1", value: "4 x PCIe Gen4 x1 슬롯 (Open-end)" },
      { label: "M.2 (NGFF)", value: "1 x M.2 M-Key (2242/2280, PCIe Gen4 x2 NVMe 지원)" },
      { label: "SATA 스토리지", value: "4 x SATA 6Gb/s (RAID 0/1/10 지원)" },
    ],
  },
  {
    id: "io",
    title: "디스플레이 · 네트워크 · I/O 인터페이스",
    rows: [
      {
        label: "디스플레이 (트리플 출력)",
        value: "2 x HDMI™ (최대 4096 x 2304@30Hz) · 1 x DisplayPort (최대 4096 x 2304@60Hz)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x 2.5GbE (LAN1: Intel® I226V · LAN2: Intel® I226V)",
      },
      {
        label: "시리얼 (COM)",
        value:
          "1 x 외부 RS-232/422/485 (AFC 지원) · 1 x 내부 RS-232/422/485 (AFC, 2x5 pin) · 4 x 내부 RS-232 (2x5 pin)",
      },
      {
        label: "USB 포트 (총 10개)",
        value:
          "4 x 외부 USB 3.2 Gen2 (10Gb/s Type-A) · 2 x 외부 USB 3.2 Gen1 (5Gb/s Type-A) · 2 x 내부 USB 3.2 Gen1 (2x10 pin) · 2 x 내부 USB 2.0 (2x4 pin)",
      },
      { label: "디지털 I/O (DIO)", value: "1 x 12-bit Digital I/O (2x7 pin)" },
      {
        label: "오디오",
        value:
          "Realtek ALC888S 2.1채널 HD Audio (후면 3단 오디오 잭 + 전면 오디오 헤더 2x5 pin)",
      },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 인증 규격",
    rows: [
      { label: "전원 방식", value: "AT / ATX 전원 공급 모드 지원" },
      {
        label: "소비 전력 (참고)",
        value:
          "3.3V@1.62A, 5V@11.63A, 12V@19.46A, 5VSB@0.04A (Ryzen™ 9 7950X / 7900 + DDR5 32GB 기준)",
      },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "IMBA-AM5-R10",
    category: "메인보드 본품",
    desc: "AMD Socket AM5 Ryzen™ 7000/8000G/9000 PHX1 지원 ATX 마더보드, DDR5, 트리플 디스플레이, Dual 2.5GbE, M.2, USB 3.2, SATA 6Gb/s, HD Audio, RoHS",
  },
  {
    partNo: "IMBA-RZ7000-R10",
    category: "메인보드 본품 (리비전)",
    desc: "AMD 7000 시리즈 프로세서 지원 ATX 마더보드, DDR5, 트리플 디스플레이, Dual 2.5GbE, M.2, USB 3.2, SATA 6Gb/s, HD Audio, RoHS",
  },
  {
    partNo: "19800-003100-100-RS",
    category: "옵션 · 케이블",
    desc: "듀얼 포트 USB 2.0 브라켓 케이블 (길이 300mm, 2x 4-pin 1x4 P=2.54)",
  },
  {
    partNo: "19800-010500-200-RS",
    category: "옵션 · 케이블",
    desc: "USB 3.0 브라켓 케이블 (길이 450mm, 20-pin 2x10 P=2.00)",
  },
  {
    partNo: "32205-000702-200-RS",
    category: "옵션 · 케이블",
    desc: "RS-232 시리얼 케이블 (길이 230mm, 10-pin 2x5 P=2.54)",
  },
];

export default function ImbaAm5Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("cpu-ddr5");
  const [activeCaseId, setActiveCaseId] = useState<string>("automation");
  const [diagramView, setDiagramView] = useState<"internal" | "external">("internal");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    expansion: true,
    io: false,
    power: false,
  });

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) || FEATURE_TABS[0];
  const activeCase =
    APPLICATION_CASES.find((c) => c.id === activeCaseId) || APPLICATION_CASES[0];

  const datasheetHref =
    product.datasheetUrl?.trim() ||
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMBA-AM5_20251209_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "external"
      ? "/images/products/imba-am5/img_39.webp"
      : "/images/products/imba-am5/img_38.webp";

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
            <a href="#applications" className="hover:text-blue-600">
              산업 적용 사례
            </a>
            <a href="#io-dimensions" className="hover:text-blue-600">
              I/O 배치도
            </a>
            <a href="#specs" className="hover:text-blue-600">
              상세 스펙
            </a>
            <a href="#ordering" className="hover:text-blue-600">
              주문 정보
            </a>
          </nav>

          <Link
            href="/contact?product=IMBA-AM5"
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
                IEI AMD AM5 ATX MOTHERBOARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                AMD B650 · Socket AM5
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              IMBA-AM5
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              AMD Ryzen™ 7000 · 8000G · 9000 PHX1 지원 ATX 산업용 메인보드
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              최신 AMD Socket AM5 플랫폼과 AMD B650 칩셋을 기반으로 고성능 DDR5 5200MHz 메모리(최대
              128GB), 7개의 PCIe Gen4 확장 슬롯, 4K 트리플 독립 디스플레이(2x HDMI + DP), Dual
              Intel® 2.5GbE LAN 및 AIO 수랭 펌프 헤더를 통합한 차세대 산업용 마더보드입니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">AMD AM5</div>
                <div className="text-[11px] text-slate-400">Ryzen™ 7000/8000/9000</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 128GB</div>
                <div className="text-[11px] text-slate-400">5200MHz 듀얼 채널</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">7x PCIe Gen4</div>
                <div className="text-[11px] text-slate-400">x16 + x4 + x1 확장</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">Intel® I226V 컨트롤러</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=IMBA-AM5"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                IMBA-AM5 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={datasheetHref}
                {...(datasheetHref.startsWith("/")
                  ? { download: "IMBA-AM5_Datasheet" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-300" />
                데이터시트 다운로드
              </a>

              <a
                href={product.externalUrl || "https://www.ieiworld.com/kr/product/IMBA-AM5.php"}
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
              IMBA-AM5 핵심 설계 특장점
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

      {/* 3. Industrial Application Switcher */}
      <section id="applications" className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                INDUSTRIAL APPLICATIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                주요 산업 현장 적용 분야
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {APPLICATION_CASES.map((ac) => {
                const active = ac.id === activeCaseId;
                return (
                  <button
                    key={ac.id}
                    type="button"
                    onClick={() => setActiveCaseId(ac.id)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {ac.tab}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <img
                  src={activeCase.image}
                  alt={activeCase.title}
                  className="max-h-[340px] w-full rounded-xl object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-6">
              <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                {activeCase.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {activeCase.description}
              </p>
              <ul className="mt-5 space-y-2.5">
                {activeCase.points.map((pt) => (
                  <li
                    key={pt}
                    className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs font-medium text-slate-700 sm:text-sm"
                  >
                    <Zap className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive I/O Layout Explorer */}
      <section id="io-dimensions" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O LAYOUT
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                내부 · 외부 I/O 인터페이스 배치도 (ATX 244 x 305 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "internal", label: "내부 I/O 배치도" },
                { key: "external", label: "후면 외부 I/O 포트" },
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
                        : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {btn.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex max-h-[480px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
              <img
                src={diagramSrc}
                alt="IMBA-AM5 I/O 배치도"
                className="max-h-[460px] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Spec Accordion */}
      <section id="specs" className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]">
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
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                모두 펼치기
              </button>
              <button
                type="button"
                onClick={() => setAllAccordions(false)}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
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

      {/* 6. Ordering Information & Package Contents */}
      <section id="ordering" className="scroll-mt-[128px] bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            ORDERING INFORMATION
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            주문 정보 및 옵션 케이블 · 기본 구성품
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Wrench className="h-4 w-4 text-blue-600" />
                수랭 쿨러(AIO) 및 섀시 통합 지원
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                온보드 전용 <strong className="text-slate-900">AIO PUMP 커넥터(1x4 pin)</strong>로
                일체형 수랭 쿨러 연동이 가능하며, 아이씨테크에서 4U 랙마운트 섀시 및 CPU/메모리/쿨러
                완제품 조립·에이징 테스트 후 납품을 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• IMBA-AM5 메인보드 x 1</li>
                <li>• 후면 I/O 실드 브라켓 x 1</li>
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
