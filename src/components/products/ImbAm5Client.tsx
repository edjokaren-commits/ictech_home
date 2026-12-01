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
    src: "/images/products/imb-am5/IMB-AM5.png",
    caption: "IEI IMB-AM5 AMD AM5 Ryzen™ Micro-ATX 산업용 메인보드",
  },
  {
    id: "right",
    label: "사선 입체 뷰",
    src: "/images/products/imb-am5/IMB-AM5-right.png",
    caption: "IMB-AM5 사선 뷰 — 소켓 AM5, 4x DDR5 DIMM, PCIe Gen4 및 후면 I/O",
  },
  {
    id: "io",
    label: "후면 외부 I/O",
    src: "/images/products/imb-am5/IMB-AM5-IO.png",
    caption: "후면 I/O 브라켓 구성 (RS-232/422/485, 2x HDMI, DP, USB 3.2, Dual 2.5GbE, 오디오)",
  },
  {
    id: "back",
    label: "보드 후면 뷰",
    src: "/images/products/imb-am5/IMB-AM5-back.png",
    caption: "IMB-AM5 Micro-ATX (244 x 244 mm) 산업용 PCB 후면 설계",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr5",
    label: "AMD AM5 · DDR5 192GB",
    badge: "NEXT-GEN MICRO-ATX PLATFORM",
    title: "AMD Ryzen™ 7000 · 8000G · 9000 PHX1 프로세서 & DDR5 192GB 지원",
    description:
      "최신 AMD Socket AM5 플랫폼을 Micro-ATX(244 x 244 mm) 콤팩트 폼팩터에 구현해 AMD Ryzen™ 7000 / 8000G / 9000 PHX1 시리즈 데스크톱 프로세서를 지원합니다. 4개의 288-pin DDR5 5200MHz 듀얼 채널 U-DIMM 슬롯으로 최대 192GB(On-die ECC 지원)까지 확장해 차세대 AI 비전 및 고부하 산업 연산에 최적화되어 있습니다.",
    bullets: [
      "AMD Socket AM5: Ryzen™ 7000 · 8000G · 9000 PHX1 시리즈 지원",
      "4 x 288-pin 5200MHz 듀얼 채널 DDR5 U-DIMM (최대 192GB, On-die ECC)",
      "컴팩트한 244 x 244 mm Micro-ATX 규격으로 중소형 산업용 섀시 완벽 대응",
      "0°C ~ 60°C 산업용 동작 온도 및 장기 공급 로드맵 지원",
    ],
    image: "/images/products/imb-am5/img_11.webp",
    imageCaption: "4 x DDR5 5200MHz DIMM 슬롯 (최대 192GB · On-die ECC 지원)",
  },
  {
    id: "pcie-m2",
    label: "PCIe Gen4 · Dual M.2 NVMe",
    badge: "EXPANSION & NVME RAID",
    title: "PCIe Gen4 확장 슬롯과 Dual M.2 M-Key NVMe RAID 0/1 고속 스토리지",
    description:
      "고성능 AI 가속기, 프레임 그래버, 모션 제어 카드를 장착할 수 있는 PCIe Gen4 x16(x8 신호), Open-end PCIe Gen4 x4(2개), PCIe Gen4 x1 슬롯을 제공합니다. 또한 2개의 M.2 M-Key(2242/2280) NVMe 슬롯(NVMe RAID 0/1 지원)과 4개의 SATA 6Gb/s 포트로 초고속 스토리지 구성을 지원합니다.",
    bullets: [
      "1 x PCIe Gen4 x16 (x8 신호) + 2 x PCIe Gen4 x4 (Open-end) + 1 x PCIe Gen4 x1",
      "2 x M.2 M-Key (2242/2280): PCIe Gen4 x4 NVMe + PCIe Gen4 x2 NVMe (RAID 0/1)",
      "4 x SATA 6Gb/s 대용량 스토리지 포트 기본 제공",
      "Ryzen™ 8000G PHX1 장착 시 대역폭 분배에 따라 Slot 3 및 M.2 x4 비활성화",
    ],
    image: "/images/products/imb-am5/img_21.webp",
    imageCaption: "PCIe Gen4 x16 / x4 / x1 다중 확장 슬롯 배치",
  },
  {
    id: "display-lan",
    label: "4K 트리플 출력 · 2.5GbE",
    badge: "DISPLAY & NETWORK",
    title: "2x HDMI + DP 4K 트리플 독립 디스플레이 및 Dual Intel® 2.5GbE LAN",
    description:
      "내장 Radeon™ 그래픽과 후면 2개의 HDMI™(4096 x 2304@30Hz), 1개의 DisplayPort(4096 x 2304@60Hz)를 통해 별도 외장 GPU 없이도 3중 독립 4K 화면 출력이 가능합니다. 또한 Dual Intel® I226-V 2.5GbE 컨트롤러로 고속 머신비전 카메라와 공장 네트워크를 안정적으로 연결합니다.",
    bullets: [
      "2 x HDMI™ (최대 4096 x 2304@30Hz) + 1 x DisplayPort (4096 x 2304@60Hz)",
      "Dual Intel® I226-V 2.5GbE LAN 포트 기반 저지연 고속 네트워크",
      "외부 USB 3.2 Gen2 (10Gb/s) x2 + USB 3.2 Gen1 (5Gb/s) x4 + 내부 USB 2.0 x4",
      "1 x iAUDIO 헤더 (IEI AC-KIT-888S 오디오 모듈 지원) 및 후면 3단 오디오 잭",
    ],
    image: "/images/products/imb-am5/img_12.webp",
    imageCaption: "Dual Intel® I226-V 2.5GbE 고속 네트워크 인터페이스",
  },
  {
    id: "cooling-io",
    label: "수랭 펌프 · AFC 시리얼",
    badge: "COOLING & INDUSTRIAL I/O",
    title: "전용 수랭 펌프(PUMP) 커넥터와 RS-485 AFC 지원 6x COM · 12-bit DIO",
    description:
      "고성능 Ryzen™ 프로세서 발열을 안정적으로 제어하기 위해 CPU 팬·시스템 팬(2개) 외에 전용 수랭 펌프(PUMP) 커넥터(1x4 pin)를 탑재했습니다. 6개의 COM 포트(RS-232/422/485 2개 + RS-232 4개)는 RS-485 자동 흐름 제어(AFC)를 지원하며 12-bit DIO로 현장 설비를 직접 제어합니다.",
    bullets: [
      "1 x CPU 팬(1x4 pin) + 1 x 수랭 PUMP(1x4 pin) + 2 x 시스템 팬 커넥터",
      "6 x COM: 외부 RS-232/422/485 x1 (AFC) + 내부 RS-232/422/485 x1 (AFC) + 내부 RS-232 x4",
      "1 x 12-bit 디지털 I/O (DIO, 2x7 pin) 현장 센서·릴레이 직결",
      "AT / ATX 전원 공급 모드 지원",
    ],
    image: "/images/products/imb-am5/img_08.webp",
    imageCaption: "CPU 수랭 펌프(Water Pump) 및 다중 팬 커넥터 쿨링 지원",
  },
];

const APPLICATION_CASES = [
  {
    id: "vision",
    tab: "머신비전 · AOI 검사",
    title: "고속 머신비전 및 광학 외관 검사(AOI) 시스템",
    description:
      "컴팩트한 Micro-ATX 보드 위에 Dual Intel® 2.5GbE와 PCIe Gen4 확장 슬롯, 다수의 USB 3.2 포트를 결합해 다채널 GigE Vision 카메라와 조명 컨트롤러, 프레임 그래버를 동시 연동합니다.",
    points: [
      "Dual Intel® I226-V 2.5GbE로 고해상도 산업용 카메라 대역폭 확보",
      "PCIe Gen4 x16 + x4/x1 슬롯으로 GPU 추론 및 캡처 보드 동시 장착",
      "5200MHz DDR5 최대 192GB 메모리로 대용량 이미지 버퍼링",
    ],
    image: "/images/products/imb-am5/img_14.webp",
  },
  {
    id: "iiot",
    tab: "산업용 IoT · FA",
    title: "스마트팩토리 산업용 IoT 게이트웨이 및 공정 제어",
    description:
      "6개의 COM 포트(RS-485 AFC 지원)와 12-bit DIO, Dual 2.5GbE를 통해 공장 내 PLC, 인버터, 계측 장비를 수집·제어하고 상위 MES/SCADA 서버로 데이터를 실시간 전송합니다.",
    points: [
      "외부/내부 RS-232/422/485(AFC) 포함 6x COM 포트 제공",
      "Dual M.2 M-Key NVMe RAID 0/1로 공정 로그 데이터 안정성 보장",
      "Micro-ATX(244 x 244 mm) 규격으로 콤팩트 제어반·랙 섀시 탑재",
    ],
    image: "/images/products/imb-am5/img_15.webp",
  },
  {
    id: "robotics",
    tab: "로보틱스 · 모션 제어",
    title: "정밀 로보틱스 및 다축 모션 컨트롤 시스템",
    description:
      "AMD Ryzen™의 빠른 싱글/멀티스레드 연산과 PCIe Gen4 모션 제어 카드 확장성, 전용 수랭 펌프 커넥터를 바탕으로 고속 다축 로봇 궤적 연산을 안정적으로 수행합니다.",
    points: [
      "전용 수랭 PUMP 팬 헤더 지원으로 고부하 연속 운전 시 열적 스로틀링 방지",
      "12-bit DIO 및 6x COM 포트로 서보 드라이브·안전 센서 직결",
      "AT / ATX 전원 모드로 산업용 설비 자동 기동 구현",
    ],
    image: "/images/products/imb-am5/img_16.webp",
  },
  {
    id: "ai",
    tab: "AI · 엣지 머신러닝",
    title: "현장형 엣지 AI 추론 및 대용량 데이터 분석 워크스테이션",
    description:
      "최대 192GB DDR5 메모리와 PCIe Gen4 고속 스토리지, 4K 트리플 디스플레이를 결합해 설비 예지보전, 결함 분류 등 엣지 AI 머신러닝 워크로드를 단일 장비에서 처리합니다.",
    points: [
      "AMD Ryzen™ 7000/8000G/9000 PHX1 기반 고성능 엣지 AI 연산",
      "2x HDMI + DP 4K 트리플 독립 출력으로 실시간 AI 대시보드 관제",
      "Dual M.2 NVMe 고속 모델 로딩 및 데이터셋 처리",
    ],
    image: "/images/products/imb-am5/img_17.webp",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "폼 팩터", value: "Micro-ATX 산업용 마더보드 (244 mm x 244 mm)" },
      {
        label: "지원 CPU",
        value: "AMD Socket AM5 · AMD Ryzen™ 7000 / 8000G / 9000 PHX1 시리즈 데스크톱 프로세서",
      },
      {
        label: "시스템 메모리",
        value: "4 x 288-pin 5200MHz 듀얼 채널 DDR5 SDRAM Unbuffered DIMM (최대 192GB)",
      },
      {
        label: "쿨링 / 팬 커넥터",
        value:
          "1 x CPU 팬 커넥터 (1x4 pin) · 1 x PUMP 수랭 펌프 커넥터 (1x4 pin) · 2 x 시스템 팬 커넥터 (1x4 pin)",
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
        value: "1 x PCIe Gen4 x16 슬롯 (Slot 1, x8 신호)",
      },
      {
        label: "PCIe x4",
        value: "2 x PCIe Gen4 x4 슬롯 (Open-end, Ryzen™ 8000G PHX1 장착 시 Slot 3 비활성화)",
      },
      { label: "PCIe x1", value: "1 x PCIe Gen4 x1 슬롯 (Slot 2)" },
      {
        label: "M.2 (NGFF)",
        value:
          "2 x M.2 M-Key (2242/2280): 1 x PCIe Gen4 x4 NVMe (8000G PHX1 시 비활성화) + 1 x PCIe Gen4 x2 NVMe (NVMe RAID 0/1 지원)",
      },
      { label: "SATA 스토리지", value: "4 x SATA 6Gb/s" },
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
        value: "2 x 2.5GbE (LAN1: Intel® I226-V · LAN2: Intel® I226-V)",
      },
      {
        label: "시리얼 (COM)",
        value:
          "1 x 외부 RS-232/422/485 (AFC 지원) · 1 x 내부 RS-232/422/485 (AFC, 2x5 pin) · 4 x 내부 RS-232 (2x5 pin)",
      },
      {
        label: "USB 포트 (총 10개)",
        value:
          "2 x 외부 USB 3.2 Gen2x1 (10Gb/s Type-A) · 4 x 외부 USB 3.2 Gen1x2 (5Gb/s Type-A) · 4 x 내부 USB 2.0 (2x4 pin)",
      },
      { label: "디지털 I/O (DIO)", value: "1 x 12-bit Digital I/O (2x7 pin)" },
      {
        label: "오디오",
        value: "1 x HD Audio (후면 3단 오디오 잭 + 1 x iAUDIO 2x5 pin, IEI AC-KIT-888S 모듈 지원)",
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
          "3.3V@1.66A, 5V@9.29A, 12V@16.33A, 5VSB@0.07A (Ryzen™ 9 7950X 170W + DDR5 64GB 기준)",
      },
      { label: "동작 온도 / 습도", value: "0°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "IMB-AM5-R10",
    category: "메인보드 본품",
    desc: "AMD Socket AM5 Ryzen™ 7000/8000G/9000 PHX1 지원 Micro-ATX 마더보드, DDR5, 트리플 디스플레이, Dual 2.5GbE, Dual M.2, USB 3.2, SATA 6Gb/s, HD Audio, RoHS",
  },
  {
    partNo: "IMB-RZ7000-R10",
    category: "메인보드 본품 (리비전)",
    desc: "AMD Ryzen™ 7000 시리즈 프로세서 지원 Micro-ATX 마더보드, DDR5, 트리플 디스플레이, Dual 2.5GbE, M.2, USB 3.2, SATA 6Gb/s, HD Audio, RoHS",
  },
];

export default function ImbAm5Client({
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
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMB-AM5_20260624_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const diagramSrc =
    diagramView === "external"
      ? "/images/products/imb-am5/img_18.webp"
      : "/images/products/imb-am5/img_19.webp";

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
            href="/contact?product=IMB-AM5"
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
                IEI AMD AM5 MICRO-ATX MOTHERBOARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Micro-ATX · Socket AM5
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              IMB-AM5
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              AMD Ryzen™ 7000 · 8000G · 9000 PHX1 지원 Micro-ATX 산업용 메인보드
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              콤팩트한 Micro-ATX(244 x 244 mm) 규격에 최신 AMD Socket AM5 플랫폼을 탑재하여
              최대 192GB DDR5 5200MHz 메모리, PCIe Gen4 확장 슬롯, Dual M.2 NVMe RAID 0/1, 4K 트리플
              독립 디스플레이 및 Dual Intel® 2.5GbE LAN을 통합한 차세대 산업용 마더보드입니다.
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
                <div className="mt-1.5 text-xs font-bold">DDR5 192GB</div>
                <div className="text-[11px] text-slate-400">5200MHz 듀얼 채널</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual M.2 NVMe</div>
                <div className="text-[11px] text-slate-400">RAID 0/1 · PCIe Gen4</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">Intel® I226-V 컨트롤러</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=IMB-AM5"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                IMB-AM5 견적 · 샘플 문의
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
                href={product.externalUrl || "https://www.ieiworld.com/kr/product/IMB-AM5.php"}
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
              IMB-AM5 핵심 설계 특장점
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
                I/O LAYOUT &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                내부 · 외부 I/O 인터페이스 배치도 (Micro-ATX 244 x 244 mm)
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
            <div className="flex max-h-[500px] items-center justify-center overflow-hidden rounded-2xl bg-slate-900 p-4">
              <img
                src={diagramSrc}
                alt="IMB-AM5 I/O 배치도"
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Wrench className="h-4 w-4 text-blue-600" />
                수랭 쿨러(PUMP) 및 섀시 통합 지원
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                온보드 전용 <strong className="text-slate-900">PUMP 팬 커넥터(1x4 pin)</strong>로
                수랭 쿨러 연동이 가능하며(수랭 쿨러 별매), 아이씨테크에서 2U/4U 랙마운트 및 월마운트
                섀시 완제품 조립·에이징 테스트 후 납품을 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• IMB-AM5 메인보드 x 1</li>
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
