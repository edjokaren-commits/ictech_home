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
    src: "/images/products/imba-r680/IMBA-R680.png",
    caption: "IEI IMBA-R680 LGA1700 ATX 산업용 메인보드",
  },
  {
    id: "internal-io",
    label: "내부 I/O 배치",
    src: "/images/products/imba-r680/P1_3_1.png",
    caption: "IMBA-R680 내부 커넥터 · DDR5 DIMM · PCIe 확장 슬롯 배치도",
  },
  {
    id: "external-io",
    label: "후면 외부 I/O",
    src: "/images/products/imba-r680/P1_4_1.png",
    caption: "후면 I/O 브라켓 구성 (Dual 2.5GbE, USB 3.2 Gen2, COM, DP/HDMI)",
  },
  {
    id: "dimension",
    label: "외형 치수 도면",
    src: "/images/products/imba-r680/Dimensions.svg",
    caption: "표준 ATX 외형 치수 도면 (305 mm x 244 mm)",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr5",
    label: "LGA1700 · DDR5 메모리",
    badge: "COMPUTING & MEMORY",
    title: "Intel® 12/13/14세대 및 Core Series 2 (Bartlett Lake S) + ECC DDR5 지원",
    description:
      "LGA1700 소켓 기반으로 12·13·14세대 Intel® Core™ i9/i7/i5/i3 및 차세대 Intel® Core™ Processors (Series 2, Bartlett Lake S)까지 폭넓게 지원합니다. 4개의 288-pin DDR5 U-DIMM 슬롯을 통해 ECC 및 Non-ECC 메모리를 최대 192GB(4400MHz 듀얼 채널)까지 구성할 수 있어 대용량 비전·AI 연산에 탁월합니다.",
    bullets: [
      "Intel® R680E 임베디드 칩셋 기반 장기 공급 로드맵 보장",
      "4 x 288-pin DDR5 U-DIMM (최대 192GB, ECC & Non-ECC 지원)",
      "DDR4 대비 대폭 향상된 메모리 대역폭으로 실시간 데이터 처리 가속",
      "CPU 팬(1x 4-pin) 및 시스템 팬(2x 4-pin) 스마트 쿨링 제어",
    ],
    image: "/images/products/imba-r680/P2_1.png",
    imageCaption: "Intel® 하이브리드 아키텍처 (P-코어 + E-코어) 성능 최적화",
  },
  {
    id: "pcie-nvme",
    label: "PCIe Gen5 · NVMe 확장",
    badge: "HIGH-SPEED EXPANSION",
    title: "2x PCIe Gen5 x16 및 다중 Gen4/Gen3 슬롯으로 극대화한 확장성",
    description:
      "고성능 GPU 카드, 고속 프레임 그래버, 모션 제어 보드, 다채널 PoE 카드를 동시에 장착할 수 있도록 총 7개의 PCIe 확장 슬롯을 제공합니다. 여기에 2개의 M.2 M-Key(PCIe x4 NVMe)와 4개의 SATA 6Gb/s(RAID 0/1/5/10)를 더해 초고속 스토리지와 데이터 이중화를 구현합니다.",
    bullets: [
      "2 x PCIe Gen5 x16 슬롯 (x8 신호 구성, 고성능 GPU / 비전 보드 대응)",
      "3 x PCIe Gen4 x4 (Open-end) + 2 x PCIe Gen3 x1 확장 슬롯",
      "2 x M.2 M-Key (2242/2280, PCIe x4) NVMe SSD 초고속 부팅·저장",
      "4 x SATA 6Gb/s 포트 (하드웨어 RAID 0/1/5/10 데이터 보호 지원)",
    ],
    image: "/images/products/imba-r680/P4_1.png",
    imageCaption: "PCIe Gen5 / Gen4 확장 슬롯 및 고대역폭 인터페이스 구조",
  },
  {
    id: "display-lan",
    label: "4K 트리플 디스플레이 · 2.5GbE",
    badge: "DISPLAY & NETWORK",
    title: "4K 트리플 독립 디스플레이 출력과 Dual Intel® 2.5GbE 고속 네트워크",
    description:
      "Intel® Xe 아키텍처 기반 UHD 그래픽으로 DisplayPort 1.4a(4K@60Hz), HDMI™(4K@30Hz) 및 IEI 전용 iDPM 슬롯(eDP/LVDS/VGA 모듈 선택)을 통한 3중 독립 디스플레이를 지원합니다. 또한 듀얼 Intel® 2.5GbE LAN 포트로 고해상도 머신비전 카메라와 대용량 영상 데이터를 지연 없이 전송합니다.",
    bullets: [
      "DP 1.4a (최대 4096 x 2304@60Hz) + HDMI™ (최대 3840 x 2160@30Hz)",
      "IEI iDPM 인터페이스 지원 (eDP / LVDS / VGA 디스플레이 모듈 확장)",
      "Dual 2.5GbE LAN (Intel® I225LM/I226LM + I225V/I226V, vPro 지원)",
      "고대역폭·저지연 스위칭 인프라 구축으로 스마트 관제·검사 최적화",
    ],
    image: "/images/products/imba-r680/P6_1_1.png",
    imageCaption: "4K 트리플 독립 디스플레이 및 고해상도 출력 구성",
  },
  {
    id: "usb-com",
    label: "12x USB · 6x COM(AFC)",
    badge: "INDUSTRIAL I/O",
    title: "최대 10Gbps USB 12포트 및 자동 흐름 제어(AFC) 지원 6x COM 포트",
    description:
      "고속 비전 카메라와 주변 장치를 연결하기 위한 총 12개의 USB 포트(후면 USB 3.2 Gen2 10Gb/s 4개, Gen1 2개 + 내부 헤더 6개)를 제공합니다. 또한 6개의 시리얼 COM 포트(후면 RS-232/422/485 2개 + 내부 RS-232 4개)는 RS-485 자동 흐름 제어(AFC)를 지원해 레거시 PLC·계측 장비와 데이터 유실 없이 통신합니다.",
    bullets: [
      "총 12개 USB: 후면 USB 3.2 Gen2(10Gb/s) x4 + Gen1 x2 / 내부 x6",
      "총 6개 COM: 후면 RS-232/422/485 x2 (RS-485 AFC 지원) + 내부 RS-232 x4",
      "HD Audio (iAUDIO 헤더, IEI AC-KIT-888S 오디오 키트 호환)",
      "AT / ATX 전원 모드 전환 및 ErP/EuP 친환경 저전력 설계 준수",
    ],
    image: "/images/products/imba-r680/P1_4_1.png",
    imageCaption: "풍부한 후면 외부 I/O 및 레거시 산업용 인터페이스",
  },
];

const APPLICATION_CASES = [
  {
    id: "vision",
    tab: "반도체 AOI · 머신비전",
    title: "고해상도 다채널 카메라 기반 반도체 광학 검사(AOI) 및 AI 판정",
    description:
      "PCIe Gen5 x16 듀얼 슬롯에 고성능 AI GPU와 프레임 그래버 카드를 동시에 장착하고, Dual 2.5GbE 및 다중 USB 3.2 Gen2(10Gb/s) 포트로 고속 산업용 카메라 데이터를 병목 없이 수집합니다. ECC DDR5 메모리 지원으로 장시간 연속 검사 중 발생할 수 있는 메모리 오류를 방지합니다.",
    points: [
      "2 x PCIe Gen5 x16(x8 신호) 기반 GPU + 캡처 카드 동시 확장",
      "ECC DDR5 메모리(최대 192GB)로 초고신뢰성 연산 환경 유지",
      "Dual Intel® 2.5GbE LAN으로 GigE Vision 카메라 대역폭 확보",
    ],
    image: "/images/products/imba-r680/P7_1.png",
  },
  {
    id: "automation",
    tab: "4U 랙마운트 · 설비 제어",
    title: "4U 산업용 랙마운트 제어기 및 레거시 자동화 설비 통합 플랫폼",
    description:
      "표준 ATX(305 x 244 mm) 폼팩터로 4U 랙마운트 IPC 섀시에 완벽히 장착되며, 4개의 SATA 6Gb/s RAID(0/1/5/10) 구성과 6개의 시리얼 COM 포트(RS-485 AFC)로 공장 내 PLC, 모션 컨트롤러, 계측 장비를 단일 시스템에서 안정적으로 통합 제어합니다.",
    points: [
      "4 x SATA 6Gb/s RAID 0/1/5/10 구성으로 생산 데이터 이중화 보호",
      "RS-485 자동 흐름 제어(AFC) 지원으로 PLC 통신 데이터 유실 방지",
      "-10°C ~ 60°C 산업용 동작 온도 및 장기 공급(EOL 관리) 보장",
    ],
    image: "/images/products/imba-r680/P5_1.jpg",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "폼 팩터", value: "ATX 산업용 마더보드 (305 mm x 244 mm)" },
      {
        label: "지원 CPU",
        value:
          "LGA1700 소켓 · Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®, Celeron® 및 Intel® Core™ Processors (Series 2, Bartlett Lake S)",
      },
      { label: "칩셋", value: "Intel® R680E" },
      {
        label: "시스템 메모리",
        value: "4 x 288-pin 듀얼 채널 DDR5 U-DIMM (최대 4400MHz, ECC & Non-ECC 지원)",
      },
      { label: "최대 메모리 용량", value: "최대 192GB" },
      { label: "쿨링 / 팬 커넥터", value: "1 x CPU 팬 커넥터 (1x4 pin) + 2 x 시스템 팬 커넥터 (1x4 pin)" },
      { label: "순중량", value: "700 g" },
    ],
  },
  {
    id: "expansion",
    title: "확장 슬롯 · 스토리지 인터페이스",
    rows: [
      { label: "PCIe x16", value: "2 x PCIe Gen5 x16 슬롯 (x8 신호)" },
      { label: "PCIe x4", value: "3 x PCIe Gen4 x4 슬롯 (Open-end)" },
      { label: "PCIe x1", value: "2 x PCIe Gen3 x1 슬롯" },
      { label: "M.2 (NGFF)", value: "2 x M.2 M-Key (2242/2280, PCIe x4 NVMe SSD 지원)" },
      { label: "SATA 스토리지", value: "4 x SATA 6Gb/s (RAID 0/1/5/10 지원)" },
    ],
  },
  {
    id: "io",
    title: "디스플레이 · 네트워크 · I/O 인터페이스",
    rows: [
      {
        label: "디스플레이 (트리플 출력)",
        value:
          "1 x HDMI™ (최대 3840 x 2160@30Hz) · 1 x DisplayPort 1.4a (최대 4096 x 2304@60Hz) · 1 x iDPM (IEI eDP/LVDS/VGA 모듈 지원)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x 2.5GbE (LAN1: Intel® I225LM/I226LM · LAN2: Intel® I225V/I226V)",
      },
      {
        label: "시리얼 (COM)",
        value: "2 x 외부 RS-232/422/485 (RS-485 AFC 지원) + 4 x 내부 RS-232 (2x5 pin, P=2.54)",
      },
      {
        label: "USB 포트 (총 12개)",
        value:
          "4 x 외부 USB 3.2 Gen2 (10Gb/s Type-A) · 2 x 외부 USB 3.2 Gen1 (5Gb/s Type-A) · 2 x 내부 USB 3.2 Gen1 (2x10 pin) · 4 x 내부 USB 2.0 (2x4 pin)",
      },
      {
        label: "오디오",
        value: "1 x HD Audio (iAUDIO 헤더 2x5 pin, IEI AC-KIT-888S 오디오 키트 지원)",
      },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 안전 규격",
    rows: [
      { label: "전원 방식", value: "ATX / AT 전원 공급 모드 지원 (ErP/EuP 규격 준수)" },
      {
        label: "소비 전력 (참고)",
        value:
          "3.3V@0.89A, 5V@10.05A, 12V@6.05A, 5VSB@0.64A (i7-12700E + DDR5 16GB x4 기준)",
      },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "IMBA-R680-R11",
    category: "메인보드 본품",
    desc: "LGA1700 12/13/14세대 Intel® Core™ & Core Series 2 지원 ATX 마더보드, R680E 칩셋, DDR5, 트리플 디스플레이, Dual 2.5GbE, M.2, USB 3.2, SATA 6Gb/s, RoHS",
  },
  {
    partNo: "AC-KIT-888S-R10",
    category: "옵션 · 오디오 키트",
    desc: "Realtek ALC888S 7.1채널 HD Audio 확장 키트 (iAUDIO 2x5 pin 헤더 연결)",
  },
];

export default function ImbaR680Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("cpu-ddr5");
  const [activeCaseId, setActiveCaseId] = useState<string>("vision");
  const [diagramView, setDiagramView] = useState<"internal" | "external" | "dim">("internal");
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
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMBA-R680_20260311_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "external"
      ? "/images/products/imba-r680/P1_4_1.png"
      : diagramView === "dim"
        ? "/images/products/imba-r680/Dimensions.svg"
        : "/images/products/imba-r680/P1_3_1.png";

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
            href="/contact?product=IMBA-R680"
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
                IEI INDUSTRIAL ATX MOTHERBOARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® R680E · LGA1700
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              IMBA-R680
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              {product.name} · Intel® 12/13/14세대 &amp; Core Series 2 지원
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              고연산·대용량 데이터 처리를 요구하는 산업 현장을 위해 설계된 플래그십 ATX 산업용
              메인보드입니다. Intel® R680E 칩셋, ECC/Non-ECC DDR5 메모리(최대 192GB), PCIe Gen5
              x16 듀얼 확장 슬롯, 4K 트리플 디스플레이 및 Dual 2.5GbE LAN을 통합해 반도체 검사·AI
              비전·4U 자동화 서버에 최적의 성능을 제공합니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">LGA1700</div>
                <div className="text-[11px] text-slate-400">12~14th &amp; Series 2</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 192GB</div>
                <div className="text-[11px] text-slate-400">ECC / Non-ECC 지원</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">PCIe Gen5</div>
                <div className="text-[11px] text-slate-400">2x x16 + Gen4/Gen3</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">Intel® I226LM/V</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=IMBA-R680"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                IMBA-R680 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={datasheetHref}
                {...(datasheetHref.startsWith("/")
                  ? { download: "IMBA-R680_Datasheet" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-300" />
                데이터시트 다운로드
              </a>

              {product.externalUrl && (
                <a
                  href={product.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3.5 text-xs font-semibold text-slate-300 transition hover:text-white"
                >
                  IEI 공식 원문
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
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
              IMBA-R680 핵심 설계 특장점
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
                반도체 검사 · 머신비전 · 4U 자동화 적용 분야
              </h2>
            </div>

            <div className="flex gap-2">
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
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
                <img
                  src={activeCase.image}
                  alt={activeCase.title}
                  className="max-h-[380px] w-full rounded-xl object-contain"
                />
              </div>
            </div>
            <div className="lg:col-span-5">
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

      {/* 4. Interactive I/O & Dimension Explorer */}
      <section id="io-dimensions" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O LAYOUT &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                내·외부 I/O 배치도 및 ATX 외형 치수 도면
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "internal", label: "내부 I/O 배치도" },
                { key: "external", label: "후면 외부 I/O 포트" },
                { key: "dim", label: "외형 치수 (305 x 244 mm)" },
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
                alt="IMBA-R680 I/O 배치 및 치수 도면"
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
            주문 정보 및 옵션 · 기본 구성품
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
                IEI iDPM 디스플레이 확장 옵션
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                온보드 iDPM 커넥터를 통해 현장 패널 규격에 맞춰 <strong className="text-slate-900">eDP</strong>,{" "}
                <strong className="text-slate-900">LVDS</strong> 또는 <strong className="text-slate-900">VGA</strong>{" "}
                디스플레이 모듈을 추가 구성할 수 있습니다. (맞춤형 4U 랙마운트/박스형 조립 납품 가능)
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• IMBA-R680 메인보드 x 1</li>
                <li>• SATA 데이터 케이블 x 2</li>
                <li>• 후면 I/O 실드 브라켓 x 1</li>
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
