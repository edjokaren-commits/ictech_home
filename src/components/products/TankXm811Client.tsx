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
import TankXm811BrochureSection from "@/components/products/TankXm811BrochureSection";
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
    src: "/images/tank-xm811/TANK-XM811.png",
    caption: "TANK-XM811 / TANK-XM811AI-RPL 압출 알루미늄 합금 바디",
  },
  {
    id: "io-all",
    label: "전·후면 I/O",
    src: "/images/tank-xm811/img_6.png",
    caption: "전면부 및 후면부 통합 I/O 인터페이스 배치",
  },
  {
    id: "expansion",
    label: "모듈형 확장",
    src: "/images/tank-xm811/img_1_new.png",
    caption: "2x PCIe x8 백플레인 및 PoE LAN · M.2 확장 아키텍처",
  },
  {
    id: "dimension",
    label: "외형 치수 도면",
    src: "/images/tank-xm811/img_7.png",
    caption: "외형 치수 도면 (단위: mm · 137.9 x 255.4 x 230.6 mm)",
  },
];

const FEATURE_TABS = [
  {
    id: "hybrid",
    label: "Intel® 하이브리드 기술",
    badge: "13·14세대 Core™ & R680E",
    title: "P-코어와 E-코어의 지능형 워크로드 분담으로 극대화된 멀티태스킹",
    description:
      "Intel® 7 공정 기반의 13·14세대 Intel® Core™ 프로세서(최대 24코어 32스레드)를 탑재했습니다. 고성능 P-코어(Performance-core)가 핵심 AI 추론 및 싱글스레드 연산을 가속화하고, 고효율 E-코어(Efficient-core)가 백그라운드 작업과 다중 센서 데이터 수집을 병렬 처리하여 전력 소모와 발열을 낮춥니다.",
    bullets: [
      "최대 24코어(8P + 16E) / 32스레드 고성능 엣지 컴퓨팅",
      "싱글스레드(ST) 응답성과 멀티스레드(MT) 처리량의 균형 최적화",
      "35W 저전력 TDP 프로세서 지원으로 장시간 연속 가동 시 안정성 확보",
      "내장 Intel® Iris® Xe 그래픽 및 Intel® Arc™ 외장 GPU 확장 지원",
    ],
    image: "/images/tank-xm811/img_1_new.png",
    imageCaption: "모듈형 백플레인 및 고효율 방열 설계 구조",
  },
  {
    id: "expansion",
    label: "풍부한 I/O · 모듈형 확장성",
    badge: "MODULAR EXPANSION",
    title: "현장 설비와 AI 가속 카드를 유연하게 수용하는 산업용 확장 플랫폼",
    description:
      "8개의 USB 3.2 Gen 2(10Gb/s), 6개의 시리얼 COM 포트(RS-232/422/485 2개 + RS-232 4개), 2개의 Intel® 2.5GbE LAN 포트를 기본 제공해 PLC, 바코드 리더, 산업용 카메라를 별도 허브 없이 연결합니다. 또한 2개의 PCIe x8 슬롯(총 75W FHHL)으로 프레임 그래버, PoE LAN 카드, AI 가속 카드를 자유롭게 장착할 수 있습니다.",
    bullets: [
      "2 x PCIe x8 확장 슬롯 (FHHL 카드 지원, 총 소비전력 최대 75W)",
      "8 x USB 3.2 Gen 2 (10Gbps) + 6 x COM + 12-bit DIO (6-in / 6-out)",
      "2 x 2.5GbE RJ-45 (Intel® I226LM / I226-V) + 옵션 8포트 PoE+ 확장",
      "M.2 2280 M-key (PCIe x4 NVMe) + M.2 2230 A-key (Wi-Fi 6E / vPro)",
    ],
    image: "/images/tank-xm811/img_6.png",
    imageCaption: "전면·후면 통합 I/O 인터페이스 구성",
  },
  {
    id: "openvino",
    label: "Intel® OpenVINO™ AI",
    badge: "EDGE AI ACCELERATION",
    title: "사전 학습된 딥러닝 모델을 즉시 최적화·배포하는 엣지 AI 개발 환경",
    description:
      "Intel® Distribution of OpenVINO™ 툴킷을 완벽 지원하여 Caffe, TensorFlow, PyTorch, ONNX 등 100여 종 이상의 딥러닝 모델을 엣지 장비에 맞게 경량화·가속화할 수 있습니다. CPU, 내장 GPU, 외장 GPU 또는 VPU 전반에서 이기종 크로스 플랫폼 추론을 손쉽게 구현합니다.",
    bullets: [
      "20개 이상의 사전 검증 모델 및 100개 이상 커스텀 모델 최적화 지원",
      "CPU · iGPU · Intel® Arc™ GPU · VPU 간 코드 수정 없는 크로스 플랫폼 배포",
      "컴퓨터 비전, 딥러닝 개발자, OEM/SI 엔지니어의 개발 기간 단축",
      "4K 듀얼 디스플레이(DP++ 60Hz + HDMI 30Hz)로 실시간 추론 모니터링",
    ],
    image: "/images/tank-xm811/img_2.png",
    imageCaption: "Intel® Distribution of OpenVINO™ 툴킷 아키텍처",
  },
];

const USE_CASES = [
  {
    id: "aoi",
    tab: "AOI 자동 광학 검사",
    title: "AOI(자동 광학 검사) 결함 분류 및 불량 판정",
    description:
      "로보틱스, 고속 IP 카메라, AGV/AMR 설비와 유기적으로 연동되어 생산 라인의 미세 결함을 실시간으로 탐지·분류합니다. PCIe 4.0 기반 확장 슬롯에 고성능 GPU 또는 PoE 카드를 장착하여 초고속 영상 전송과 정밀 AI 추론을 동시에 수행하고, 재검토 및 수리 비용을 획기적으로 절감합니다.",
    points: [
      "다채널 고속 머신비전 카메라 연동을 위한 다중 USB 3.2 Gen 2 & 2.5GbE",
      "PCIe x8 슬롯을 통한 AI 가속 카드 및 프레임 그래버 장착",
      "실시간 불량 분류로 생산 수율 향상 및 공정 다운타임 최소화",
    ],
    image: "/images/tank-xm811/img_14-1.png",
  },
  {
    id: "safety",
    tab: "공장 AI 영상 보안·관제",
    title: "스마트팩토리 내 AI 지능형 영상 보안 및 작업자 안전 관제",
    description:
      "다채널 IP 카메라와 현장 안전 센서를 단일 플랫폼에 통합하여 작업자의 위험 행동, 보호구 미착용, 제한 구역 진입을 실시간으로 감지합니다. OpenVINO™ 툴킷과 결합한 즉각적인 엣지 추론으로 클라우드 지연 없이 현장에서 즉시 경보와 관제 분석 결과를 도출합니다.",
    points: [
      "외부 네트워크 의존 없는 엣지 기반 실시간 영상 분석 및 경보",
      "다수의 COM/DIO 포트로 현장 경광등·차단기·PLC 즉각 연동",
      "-20°C ~ 60°C 광온도 및 MIL-STD-810G 내진동 규격으로 거친 공장 환경 대응",
    ],
    image: "/images/tank-xm811/img_15-1.png",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 스토리지",
    rows: [
      { label: "모델명", value: "TANK-XM811 / TANK-XM811AI-RPL" },
      {
        label: "지원 CPU",
        value:
          "13·14세대 Intel® Core™ 프로세서 (Intel® Core™ i9-13900TE / i7-13700TE / i9-14900T / i7-14700T, TDP 35W)",
      },
      { label: "칩셋", value: "Intel® R680E" },
      {
        label: "시스템 메모리",
        value:
          "2 x 260-pin SO-DIMM DDR4 3200MHz (2 x 16GB 기본 구성 가능, 최대 64GB, ECC SKU 지원)",
      },
      {
        label: "스토리지",
        value:
          "1 x 2.5\" SATA 6Gb/s HDD/SSD 베이 (256GB / 512GB SSD 옵션) + 1 x M.2 2280 M-key (PCIe x4 NVMe)",
      },
      { label: "섀시 재질 / 색상", value: "압출 알루미늄 합금 (Extruded Aluminum Alloy) / 블랙" },
      { label: "크기 (W x D x H)", value: "137.9 x 255.4 x 230.6 mm (확장 섀시 구성 기준)" },
      { label: "중량 (순중량 / 총중량)", value: "4.6 kg / 5.6 kg" },
    ],
  },
  {
    id: "io",
    title: "I/O 인터페이스 · 디스플레이 · 확장 슬롯",
    rows: [
      {
        label: "이더넷 (LAN)",
        value: "2 x RJ-45 2.5GbE (1 x Intel® I226LM + 1 x Intel® I226-V)",
      },
      { label: "USB 포트", value: "8 x USB 3.2 Gen 2 (10Gb/s)" },
      { label: "시리얼 (COM)", value: "2 x RS-232/422/485 + 4 x RS-232 (총 6포트)" },
      { label: "디지털 I/O (DIO)", value: "12-bit Digital I/O (6-in / 6-out)" },
      {
        label: "디스플레이 출력",
        value: "1 x DP++ (최대 4096 x 2160@60Hz) + 1 x HDMI (최대 4096 x 2160@30Hz)",
      },
      {
        label: "M.2 확장 슬롯",
        value:
          "1 x M.2 2230 A-key (PCIe x1 / USB 2.0, Intel® vPro & Wi-Fi 6E 지원) · 1 x M.2 2280 M-key (PCIe x4)",
      },
      {
        label: "백플레인 확장",
        value: "2 x PCIe x8 슬롯 (총 소비전력 최대 75W, FHHL 애드온 카드 지원)",
      },
    ],
  },
  {
    id: "env",
    title: "전원 · 내환경 신뢰성 · 인증 · 운영체제",
    rows: [
      {
        label: "전원 입력",
        value: "DC Jack (12V ~ 28V DC) + 터미널 블록 (12V ~ 28V DC), 2-Pin 원격 전원 스위치",
      },
      {
        label: "동작 온도",
        value: "-20°C ~ 60°C (공기 흐름 및 SSD 장착 기준, 10% ~ 95% 비응축)",
      },
      { label: "보관 온도", value: "-40°C ~ 80°C (10% ~ 95% 비응축)" },
      {
        label: "내충격 / 내진동",
        value:
          "동작 충격 5G (Half-sine 11ms, 축당 100회) / 동작 진동 MIL-STD-810G 514.6C-1 (SSD 기준)",
      },
      { label: "안전 · 전자파 인증", value: "CE / FCC / KC / RoHS 준수" },
      { label: "와치독 타이머", value: "프로그래밍 가능 1 ~ 255초/분" },
      { label: "지원 운영체제", value: "Windows® 10/11 IoT Enterprise / Linux" },
    ],
  },
];

const ORDERING_SKUS = [
  {
    partNo: "TANK-XM811AI-RPL01/2A-R10",
    cpu: "Intel® Core™ i9-13900TE (24C, 35W)",
    memorySsd: "2 x 16GB DDR4 · 2.5\" 256GB SSD",
    expansion: "2 x PCIe x8 · 12~28V DC · 180W 어댑터 포함",
  },
  {
    partNo: "TANK-XM811AI-RPL02/2A-R10",
    cpu: "Intel® Core™ i7-13700TE (16C, 35W)",
    memorySsd: "2 x 16GB DDR4 · 2.5\" 256GB SSD",
    expansion: "2 x PCIe x8 · 12~28V DC · 180W 어댑터 포함",
  },
  {
    partNo: "TANK-XM811AI-RPLR01/2A-R10",
    cpu: "Intel® Core™ i9-14900T (24C, 35W)",
    memorySsd: "2 x 16GB DDR4 · 2.5\" 512GB SSD",
    expansion: "2 x PCIe x8 · 12~28V DC · 180W 어댑터 포함",
  },
  {
    partNo: "TANK-XM811AI-RPLR02/2A-R10",
    cpu: "Intel® Core™ i7-14700T (16C, 35W)",
    memorySsd: "2 x 16GB DDR4 · 2.5\" 512GB SSD",
    expansion: "2 x PCIe x8 · 12~28V DC · 180W 어댑터 포함",
  },
];

export default function TankXm811Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("hybrid");
  const [activeCaseId, setActiveCaseId] = useState<string>("aoi");
  const [ioView, setIoView] = useState<"combined" | "front" | "rear" | "dim">("combined");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    io: true,
    env: false,
  });

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) || FEATURE_TABS[0];
  const activeCase = USE_CASES.find((c) => c.id === activeCaseId) || USE_CASES[0];

  const datasheetHref = product.datasheetUrl?.trim();

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, io: open, env: open });
  };

  const ioImageSrc =
    ioView === "front"
      ? "/images/tank-xm811/m-img_4.png"
      : ioView === "rear"
        ? "/images/tank-xm811/m-img_5.png"
        : ioView === "dim"
          ? "/images/tank-xm811/img_7.png"
          : "/images/tank-xm811/img_6.png";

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
            <a href="#architecture" className="hover:text-blue-600">
              핵심 아키텍처
            </a>
            <a href="#vision-ai" className="hover:text-blue-600">
              비전 AI 사례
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
            href="/contact?product=TANK-XM811"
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
                IEI AIoT EDGE PLATFORM
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® R680E · 13/14th Gen
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              TANK-XM811
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              {product.name} · 차세대 AIoT 엣지 컴퓨팅 플랫폼
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              13·14세대 Intel® Core™ 프로세서(최대 24코어 32스레드)와 Intel® R680E 칩셋을
              기반으로 2개의 PCIe x8 확장 슬롯, 8x USB 3.2 Gen 2, 6x COM, Dual 2.5GbE LAN을
              통합한 고확장 산업용 컴퓨터입니다. 머신비전 AOI, 공장 지능형 관제, 자율주행 제어 등
              고성능 엣지 AI 환경에 최적화되어 있습니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">최대 24코어</div>
                <div className="text-[11px] text-slate-400">13/14세대 Core™</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">2x PCIe x8</div>
                <div className="text-[11px] text-slate-400">모듈형 확장 슬롯</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Thermometer className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">-20°C ~ 60°C</div>
                <div className="text-[11px] text-slate-400">광온도 산업 설계</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">12~28V DC</div>
                <div className="text-[11px] text-slate-400">광대역 전원 입력</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=TANK-XM811"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                TANK-XM811 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              {datasheetHref && (
                <a
                  href={datasheetHref}
                  {...(datasheetHref.startsWith("/")
                    ? { download: "TANK-XM811_Datasheet" }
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

      {/* 2. Interactive Architecture Tabs */}
      <section id="architecture" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              CORE ARCHITECTURE
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              TANK-XM811 핵심 기술 및 확장 아키텍처
            </h2>
          </div>

          {/* Tab Buttons */}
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

          {/* Active Tab Content */}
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

      {/* 3. Vision AI Use Cases Switcher */}
      <section id="vision-ai" className="scroll-mt-[128px] border-b border-slate-200 bg-white py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                VISION AI USE CASES
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                스마트팩토리 비전 AI · 관제 현장 적용 사례
              </h2>
            </div>

            <div className="flex gap-2">
              {USE_CASES.map((uc) => {
                const active = uc.id === activeCaseId;
                return (
                  <button
                    key={uc.id}
                    type="button"
                    onClick={() => setActiveCaseId(uc.id)}
                    className={`rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {uc.tab}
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
                  className="w-full rounded-xl object-contain"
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

      <TankXm81ExpansionSection modelCode="TANK-XM811" />

      {/* 4. Interactive I/O & Dimension Explorer */}
      <section id="io-dimensions" className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O &amp; MECHANICAL DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                전·후면 통합 I/O 인터페이스 및 외형 치수
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "combined", label: "전·후면 통합 보기" },
                { key: "front", label: "전면부 확대" },
                { key: "rear", label: "후면부 확대" },
                { key: "dim", label: "외형 치수 (mm)" },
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
            <div className="flex max-h-[460px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
              <img
                src={ioImageSrc}
                alt="TANK-XM811 I/O 인터페이스 및 치수"
                className="max-h-[440px] w-full object-contain"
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

      {/* 6. Ordering Information & Options */}
      <section id="ordering" className="scroll-mt-[128px] bg-slate-50 py-16 md:scroll-mt-[160px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            ORDERING INFORMATION
          </span>
          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            주문 가능 모델 및 옵션 구성
          </h2>

          <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[680px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-900 text-xs text-white">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">품번 (Part No.)</th>
                  <th className="px-5 py-3.5 font-semibold">프로세서</th>
                  <th className="px-5 py-3.5 font-semibold">기본 메모리 · SSD</th>
                  <th className="px-5 py-3.5 font-semibold">확장 · 전원</th>
                  <th className="px-5 py-3.5 text-right font-semibold">문의</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {ORDERING_SKUS.map((sku) => (
                  <tr key={sku.partNo} className="hover:bg-slate-50">
                    <td className="px-5 py-3.5 font-mono text-xs font-bold text-blue-700">
                      {sku.partNo}
                    </td>
                    <td className="px-5 py-3.5 text-slate-800">{sku.cpu}</td>
                    <td className="px-5 py-3.5 text-slate-700">{sku.memorySsd}</td>
                    <td className="px-5 py-3.5 text-slate-600">{sku.expansion}</td>
                    <td className="px-5 py-3.5 text-right">
                      <Link
                        href={`/contact?product=${encodeURIComponent(sku.partNo)}`}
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
                옵션 키트 (Wi-Fi 6E &amp; AI 가속)
              </div>
              <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                <li>
                  <strong className="font-mono text-slate-900">EMB-WIFI-KIT02I3-R10</strong> :
                  Intel® Wi-Fi 6E AX210 + Bluetooth 5.2 2T2R M.2 AE Key 모듈, RF 케이블 2개 및
                  안테나 2개 포함
                </li>
                <li>
                  <strong className="font-mono text-slate-900">GPOE-XM81-8P</strong> : 8포트 2.5GbE
                  PoE 확장 모듈 옵션 (머신비전 다채널 카메라 연결)
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• 월 마운팅 키트 x 1</li>
                <li>• 마운팅 나사 세트 x 1</li>
                <li>• (옵션주문) 180W AC/DC 어댑터 x 1</li>
                <li>• (옵션주문) 전원 코드 &amp; 퀵 가이드</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Extracted IEI Official Korean Brochure Sections */}
      <TankXm811BrochureSection />

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-slate-200 bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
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
        </section>
      )}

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
