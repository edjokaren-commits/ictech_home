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
    src: "/images/products/kino-adl-h610/KINO-ADL-H610.png",
    caption: "IEI KINO-ADL-H610 LGA1700 Mini-ITX 산업용 메인보드",
  },
  {
    id: "io-top",
    label: "보드 레이아웃",
    src: "/images/products/kino-adl-h610/P2-1.webp",
    caption: "KINO-ADL-H610 온보드 커넥터 및 M.2 · DDR4 SO-DIMM 배치",
  },
  {
    id: "io-rear",
    label: "외부 I/O 포트",
    src: "/images/products/kino-adl-h610/P2-2.webp",
    caption: "후면 I/O (Dual 2.5GbE, HDMI, DP, USB 3.2 Gen2/Gen1, COM)",
  },
  {
    id: "dimension",
    label: "외형 치수 도면",
    src: "/images/products/kino-adl-h610/Dimensions.svg",
    caption: "Mini-ITX 외형 치수 도면 (170 mm x 170 mm)",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr4",
    label: "12~14세대 Core™ · DDR4",
    badge: "COMPACT COMPUTING",
    title: "170×170mm 초소형 Mini-ITX 폼팩터에 응축된 12~14세대 Intel® Core™ 성능",
    description:
      "비용 효율성과 산업용 신뢰성을 모두 갖춘 KINO-ADL-H610은 Intel® H610/H610E 칩셋을 기반으로 LGA1700 소켓의 12·13·14세대 Intel® Core™(최대 65W TDP) 프로세서를 지원합니다. 2개의 260-pin DDR4 3200MHz SO-DIMM 슬롯(최대 64GB)으로 공간 제약이 큰 AMR·키오스크·광학 검사 장비에 이상적입니다.",
    bullets: [
      "LGA1700 Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®/Celeron® (최대 65W)",
      "2 x 260-pin DDR4 3200MHz 듀얼 채널 SO-DIMM (최대 64GB)",
      "콤팩트 Mini-ITX (170 x 170 mm) 규격으로 슬림 팬리스 섀시 최적화",
      "-10°C ~ 60°C 산업용 동작 온도 및 장기 공급 보장",
    ],
    image: "/images/products/kino-adl-h610/P2-1.webp",
    imageCaption: "KINO-ADL-H610 고집적 Mini-ITX 보드 배치",
  },
  {
    id: "display-idpm",
    label: "4K 트리플 디스플레이 · iDPM",
    badge: "TRIPLE 4K DISPLAY",
    title: "HDMI 2.0b + DP 1.4a + IEI iDPM 모듈로 구현하는 3중 독립 4K 출력",
    description:
      "최대 4096 x 2304@60Hz를 지원하는 DisplayPort 1.4a와 HDMI™를 기본 탑재했으며, 온보드 IEI iDPM 슬롯을 통해 eDP, LVDS 또는 VGA 디스플레이 변환 보드를 추가하여 리테일 키오스크·산업용 패널에 맞춘 트리플 독립 디스플레이를 구성할 수 있습니다.",
    bullets: [
      "1 x DisplayPort 1.4a (최대 4096 x 2304 @60Hz)",
      "1 x HDMI™ (최대 4096 x 2304 @60Hz)",
      "1 x IEI iDPM 슬롯 (eDP / LVDS / VGA 디스플레이 모듈 지원)",
      "1 x HD Audio (iAUDIO 헤더, IEI AC-KIT-888S 오디오 키트 지원)",
    ],
    image: "/images/products/kino-adl-h610/P5.webp",
    imageCaption: "iDPM 인터페이스 및 4K 트리플 디스플레이 출력",
  },
  {
    id: "pcie-m2",
    label: "PCIe Gen4 x16 · M.2 NVMe",
    badge: "MODULAR EXPANSION",
    title: "PCIe Gen4 x16 확장 슬롯과 M.2 M-Key(NVMe) + A-Key(Wi-Fi/BT) 지원",
    description:
      "작은 크기에도 PCIe Gen4 x16 확장 슬롯 1개를 제공해 외장 GPU 또는 고속 캡처 카드를 장착할 수 있습니다. 또한 M.2 2242/2280 M-Key(PCIe Gen3 x4 NVMe SSD), M.2 2230 A-Key(Wi-Fi/Bluetooth 무선 모듈) 및 2개의 SATA 포트로 스토리지와 무선 연결을 모두 지원합니다.",
    bullets: [
      "1 x PCIe Gen4 x16 슬롯 (외장 그래픽 카드 및 AI/스토리지 장치 지원)",
      "1 x M.2 2242/2280 M-Key (PCIe Gen3 x4 NVMe SSD)",
      "1 x M.2 2230 A-Key (PCIe Gen3 x1 & USB 2.0, Wi-Fi/BT 모듈용)",
      "2 x SATA 6Gb/s 포트 기본 탑재",
    ],
    image: "/images/products/kino-adl-h610/P4-1.webp",
    imageCaption: "PCIe Gen4 x16 및 M.2 듀얼 확장 아키텍처",
  },
  {
    id: "lan-com-usb",
    label: "Dual 2.5GbE · 6x COM · USB",
    badge: "INDUSTRIAL CONNECTIVITY",
    title: "Dual Intel® 2.5GbE LAN, 6x COM(RS-485 AFC) 및 최대 10Gbps USB 3.2",
    description:
      "2개의 Intel® I225V/I226V 2.5GbE 이더넷 포트로 대용량 영상 및 현장 네트워크를 안정적으로 연결합니다. 또한 외부 RS-232/422/485 2포트(RS-485 자동 흐름 제어 지원)와 내부 RS-232 4포트 등 총 6개의 시리얼 포트, USB 3.2 Gen2(10Gb/s) 포함 총 8개 USB 포트를 지원합니다.",
    bullets: [
      "2 x Intel® I225V/I226V 2.5GbE RJ-45 LAN 포트",
      "총 6개 COM: 외부 RS-232/422/485(AFC) x2 + 내부 RS-232 x4",
      "총 8개 USB: 외부 USB 3.2 Gen2(10Gb/s) x2 + Gen1 x2 + USB 2.0 x2 + 내부 x2",
      "AT / ATX 전원 공급 모드 지원 (ErP/EuP 준수)",
    ],
    image: "/images/products/kino-adl-h610/P2-2.webp",
    imageCaption: "후면 외부 I/O 포트 및 산업용 인터페이스",
  },
];

const APPLICATION_CASES = [
  {
    id: "amr",
    tab: "자율주행 로봇 (AMR/AGV)",
    title: "공간 제약이 큰 자율주행 물류 로봇(AMR/AGV) 및 비전 제어기",
    description:
      "170 x 170 mm Mini-ITX 콤팩트 크기와 65W 이하 저발열 CPU, M.2 A-Key 무선 통신(Wi-Fi/BT), Dual 2.5GbE 및 6x COM 포트를 결합해 배터리 구동 기반의 AMR/AGV 제어 유닛에 손쉽게 탑재됩니다.",
    points: [
      "170 x 170 mm 소형 폼팩터로 로봇 내부 공간 효율 극대화",
      "M.2 2230 A-Key 무선(Wi-Fi/BT) + Dual 2.5GbE LiDAR/카메라 연동",
      "RS-232/422/485 포트로 모터 드라이버 및 초음파 센서 직접 제어",
    ],
    image: "/images/products/kino-adl-h610/P3.webp",
  },
  {
    id: "kiosk",
    tab: "키오스크 · MES 터미널",
    title: "리테일 키오스크 · 물류 분류기 · 생산 라인 MES 공정 단말",
    description:
      "합리적인 가격의 Intel® H610 칩셋과 4K 트리플 디스플레이(iDPM LVDS/eDP 직결 가능), 다수의 USB/COM 포트를 제공해 무인 결제 키오스크, 산업용 패널 PC 내부 보드, 공장 MES 터미널 양산 프로젝트에 최적입니다.",
    points: [
      "iDPM 모듈을 통한 산업용 TFT LCD(LVDS/eDP) 패널 직접 연결",
      "카드 리더기·영수증 프린터·스캐너 연동을 위한 6x COM & 8x USB",
      "일반 상용 보드 대비 뛰어난 전원 내구성 및 5년+ 장기 공급",
    ],
    image: "/images/products/kino-adl-h610/P6-1.webp",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "모델명", value: "KINO-ADL-H610" },
      { label: "폼 팩터", value: "Mini-ITX 산업용 마더보드 (170 mm x 170 mm)" },
      {
        label: "지원 CPU",
        value:
          "LGA1700 소켓 · Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®, Celeron® 프로세서 (최대 65W TDP)",
      },
      { label: "칩셋", value: "Intel® H610 / H610E" },
      {
        label: "시스템 메모리",
        value: "2 x 260-pin 듀얼 채널 DDR4 3200MHz SO-DIMM (최대 64GB)",
      },
      { label: "쿨링 / 팬 커넥터", value: "1 x CPU 팬 커넥터 (1x4 pin) + 1 x 시스템 팬 커넥터 (1x4 pin)" },
      { label: "순중량", value: "700 g" },
    ],
  },
  {
    id: "expansion",
    title: "확장 슬롯 · 스토리지 인터페이스",
    rows: [
      {
        label: "PCIe x16",
        value: "1 x PCIe Gen4 x16 슬롯 (x16 신호 · 외장 그래픽 및 스토리지 카드 지원)",
      },
      {
        label: "M.2 (NGFF)",
        value:
          "1 x M.2 M-Key (2242/2280, PCIe Gen3 x4 NVMe) · 1 x M.2 A-Key (2230, PCIe Gen3 x1 & USB 2.0 Wi-Fi/BT)",
      },
      { label: "SATA 스토리지", value: "2 x SATA 6Gb/s 포트" },
    ],
  },
  {
    id: "io",
    title: "디스플레이 · 네트워크 · I/O 인터페이스",
    rows: [
      {
        label: "디스플레이 (트리플 출력)",
        value:
          "1 x HDMI™ (최대 4096 x 2304@60Hz) · 1 x DisplayPort (최대 4096 x 2304@60Hz) · 1 x iDPM (eDP/LVDS/VGA 모듈 지원)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x Intel® I225V/I226V 2.5GbE 컨트롤러",
      },
      {
        label: "시리얼 (COM)",
        value: "2 x 외부 RS-232/422/485 (RS-485 AFC 지원) + 4 x 내부 RS-232 (2x5 pin, P=2.0)",
      },
      {
        label: "USB 포트 (총 8개)",
        value:
          "2 x 외부 USB 3.2 Gen2 (10Gb/s Type-A) · 2 x 외부 USB 3.2 Gen1 (5Gb/s Type-A) · 2 x 외부 USB 2.0 · 2 x 내부 USB 2.0 (2x4 pin)",
      },
      { label: "오디오", value: "1 x HD Audio (1 x iAUDIO 헤더 2x5 pin, IEI AC-KIT-888S 지원)" },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 안전 규격",
    rows: [
      { label: "전원 방식", value: "ATX / AT 전원 공급 모드 지원 (ErP/EuP 규격 준수)" },
      {
        label: "소비 전력 (참고)",
        value: "3.3V@0.96A, 5V@6.49A, 12V@5.95A, 5VSB@1.05A (i9-12900E + DDR4 16GB x2 최대 부하 기준)",
      },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "KINO-ADL-H610-R11",
    category: "메인보드 본품",
    desc: "LGA1700 12/13/14세대 Intel® Core™ 지원 Mini-ITX SBC, H610/H610E, DDR4 64GB, 트리플 디스플레이, Dual 2.5GbE, PCIe Gen4 x16, M.2, USB 3.2, SATA 6Gb/s, RoHS",
  },
  {
    partNo: "AC-KIT-888S-R10",
    category: "옵션 · 오디오 키트",
    desc: "Realtek ALC888S 7.1채널 HD Audio 키트 (iAUDIO 2x5 pin 연결)",
  },
  {
    partNo: "iDPM-eDP / VGA / LVDS",
    category: "옵션 · 디스플레이 모듈",
    desc: "iDPM 슬롯 장착용 eDP, VGA 또는 LVDS 변환 보드",
  },
];

export default function KinoAdlH610Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("cpu-ddr4");
  const [activeCaseId, setActiveCaseId] = useState<string>("amr");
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
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/KINO-ADL-H610_20251113_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "external"
      ? "/images/products/kino-adl-h610/P2-2.webp"
      : diagramView === "dim"
        ? "/images/products/kino-adl-h610/Dimensions.svg"
        : "/images/products/kino-adl-h610/P2-1.webp";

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
            href="/contact?product=KINO-ADL-H610"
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
        className="relative scroll-mt-[128px] overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 py-14 text-white sm:py-20 md:scroll-mt-[160px]"
      >
        <div className="bg-tech-grid pointer-events-none absolute inset-0 opacity-40" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold tracking-wider text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                IEI MINI-ITX INDUSTRIAL SBC
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® H610E · 170x170mm
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              KINO-ADL-H610
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              {product.name} · LGA1700 12/13/14세대 Core™ 지원
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              공간 제약이 있는 산업 현장을 위해 170 x 170 mm Mini-ITX 폼팩터에 12~14세대 Intel®
              Core™ 연산 성능과 AI 확장성을 응축한 가성비 산업용 메인보드입니다. Dual 2.5GbE
              LAN, 4K 트리플 디스플레이, PCIe Gen4 x16, M.2 NVMe 및 6x COM 포트를 지원합니다.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">LGA1700</div>
                <div className="text-[11px] text-slate-400">12~14th (65W)</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR4 64GB</div>
                <div className="text-[11px] text-slate-400">SO-DIMM x2</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">PCIe Gen4 x16</div>
                <div className="text-[11px] text-slate-400">+ M.2 M/A-Key</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">6x COM · 8x USB</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=KINO-ADL-H610"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                KINO-ADL-H610 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={datasheetHref}
                {...(datasheetHref.startsWith("/")
                  ? { download: "KINO-ADL-H610_Datasheet" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-300" />
                데이터시트 다운로드
              </a>

              <a
                href={
                  product.externalUrl || "https://www.ieiworld.com/kr/product/KINO-ADL-H610.php"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 px-4 py-3.5 text-xs font-semibold text-slate-300 transition hover:text-white"
              >
                IEI 공식 원문
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Gallery */}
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
              <p className="mt-2 text-center text-xs text-slate-500">{currentGallery.caption}</p>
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
              KINO-ADL-H610 핵심 설계 특장점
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
      <section
        id="applications"
        className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                INDUSTRIAL APPLICATIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                자율주행 로봇(AMR) · 키오스크 · MES 단말 적용 분야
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

      {/* 4. Interactive I/O & Dimensions */}
      <section
        id="io-dimensions"
        className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O LAYOUT &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                내·외부 I/O 배치도 및 Mini-ITX 외형 치수 (170 x 170 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "internal", label: "보드 레이아웃" },
                { key: "external", label: "후면 외부 I/O" },
                { key: "dim", label: "외형 치수 (170 x 170 mm)" },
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
                alt="KINO-ADL-H610 I/O 및 치수 도면"
                className="max-h-[460px] w-full object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Spec Accordion */}
      <section
        id="specs"
        className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]"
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
      <section
        id="ordering"
        className="scroll-mt-[128px] bg-slate-50 py-16 md:scroll-mt-[160px]"
      >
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
                IEI iDPM · 무선 Wi-Fi 확장 옵션
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                온보드 <strong className="text-slate-900">iDPM 슬롯</strong>으로 eDP/LVDS/VGA 패널
                연결이 가능하며, <strong className="text-slate-900">M.2 2230 A-Key</strong>에 Wi-Fi/BT
                모듈을 장착해 무선 자율주행·키오스크 시스템을 손쉽게 구축할 수 있습니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• KINO-ADL-H610 보드 x 1</li>
                <li>• SATA 데이터 케이블 x 2</li>
                <li>• 후면 I/O 실드 브라켓 x 1</li>
                <li>• 빠른 시작 가이드 (QIG) x 1</li>
              </ul>
            </div>
          </div>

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

      {/* Lightbox */}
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
