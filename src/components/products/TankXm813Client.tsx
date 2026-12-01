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
    src: "/images/products/tank-xm813/TANK-XM813.png",
    caption: "TANK-XM813 압출 알루미늄 합금 팬리스 섀시 (230.6 x 255 x 68.7 mm)",
  },
  {
    id: "angle",
    label: "사선 외관 뷰",
    src: "/images/products/tank-xm813/TANK-XM813-2.png",
    caption: "TANK-XM813 상단 히트싱크 및 전면 I/O 배치",
  },
  {
    id: "top-io",
    label: "상단부 I/O",
    src: "/images/products/tank-xm813/XM813-Top-view.png",
    caption: "상단부 I/O (Dual 2.5GbE, 7x USB 3.2 Gen2, USB4, DP++, HDMI, 2x COM, 듀얼 전원)",
  },
  {
    id: "front-io",
    label: "전면부 I/O",
    src: "/images/products/tank-xm813/XM813-Front-view.png",
    caption: "전면부 I/O (4x RS-232, 12-bit DIO, Audio, System Fan, Remote Power)",
  },
];

const FEATURE_TABS = [
  {
    id: "ultra-npu",
    label: "Intel® Core™ Ultra · NPU",
    badge: "ARROW LAKE-S & W880",
    title: "Intel® Core™ Ultra Series 2 프로세서 & 내장 NPU AI 가속",
    description:
      "LGA1851 소켓 기반의 Intel® Core™ Ultra 9/7/5 (Series 2, Arrow Lake-S, 최대 65W TDP) 프로세서와 Intel® W880 칩셋을 탑재했습니다. CPU에 내장된 전용 NPU(신경망 처리 장치)와 최대 24코어 하이브리드 아키텍처, DDR5 5600MHz(최대 96GB) 메모리로 멀티코어 성능을 최대 1.4배 끌어올렸습니다.",
    bullets: [
      "LGA1851 Intel® Core™ Ultra 9 285/285T · Ultra 7 265/265T · Ultra 5 225/225T",
      "내장 NPU 기반 저전력 엣지 AI 추론 및 하이브리드 워크로드 가속",
      "2 x SO-DIMM DDR5 5600MHz (기본 16GB 탑재, 최대 96GB 확장)",
      "2 x 2.5\" SATA 6Gb/s HDD/SSD 베이 (RAID 0/1) + M.2 2280 PCIe Gen4 x4 NVMe",
    ],
    image: "/images/products/tank-xm813/TANK-XM813-3.png",
    imageCaption: "Intel® Core™ Ultra (Series 2) 기반 고성능 팬리스 엣지 플랫폼",
  },
  {
    id: "gpu-expansion",
    label: "3슬롯 GPU · 백플레인 확장",
    badge: "MODULAR GPU EXPANSION",
    title: "풀렝스 3슬롯 GPU 카드 및 다중 백플레인(eBP) 유연한 확장",
    description:
      "기본 팬리스 시스템(68.7mm 슬림 바디)에 IEI 전용 백플레인(eBP)과 확장 섀시(eChassis)를 결합하면 풀렝스(Full-Length) 3슬롯 고성능 GPU 카드 또는 다수의 PCIe/PCI 확장 카드를 장착할 수 있어 대규모 AI 추론 및 다채널 비전 검사에 완벽하게 대응합니다.",
    bullets: [
      "기본형부터 3슬롯(3S) / 4슬롯(4S) / GPU 확장형(G1/G2)까지 모듈형 구성",
      "M.2 2280 M-key (PCIe Gen4 x4) + M.2 2230 A-key (Wi-Fi / vPro 지원)",
      "옵션 GPOE-XM81-8P 모듈 장착 시 8포트 PoE+ 산업용 카메라 직결",
      "4단계 선택 가이드(System → Backplane → Chassis → Power)로 맞춤 구축",
    ],
    image: "/images/products/tank-xm813/Product-1.png",
    imageCaption: "풀렝스 3슬롯 GPU 카드 장착이 가능한 확장형 AI 아키텍처",
  },
  {
    id: "fanless-thermal",
    label: "팬리스 방열 · -20°C~60°C",
    badge: "RUGGED THERMAL DESIGN",
    title: "60°C 환경에서도 스로틀링 없는 100% CPU 성능 유지 팬리스 설계",
    description:
      "대형 압출 알루미늄 합금 히트싱크 바디로 35W CPU 기준 -20°C ~ 60°C, 65W CPU 기준 -20°C ~ 50°C 광온도 환경에서 팬 없이 100% 연산 성능을 유지합니다. 고부하 환경 시 외부 4-pin 시스템 팬 키트(SF-TANK-XM81) 추가 장착도 지원합니다.",
    bullets: [
      "-20°C ~ 60°C (TDP 35W) / -20°C ~ 50°C (TDP 65W) 광온도 동작",
      "MIL-STD-810G 514.6C-1 내진동 및 5G(11ms) 내충격 산업용 신뢰성",
      "월 마운팅, 사이드 마운팅, 데스크톱 마운팅 등 3가지 설치 방식 지원",
      "외부 4-pin 팬 커넥터 및 옵션 팬 키트(SF-TANK-XM81) 지원",
    ],
    image: "/images/products/tank-xm813/XM813-Fanless.png",
    imageCaption: "압출 알루미늄 히트싱크 기반 전방향 팬리스 방열 구조",
  },
  {
    id: "dual-power",
    label: "듀얼 전원 · IDD 파워 보드",
    badge: "DUAL POWER & GPU POWER",
    title: "12~28V DC 듀얼 입력과 GPU/AI 카드 전용 파워 보드(IDD-X1228150-R10)",
    description:
      "DC Jack(12~28V DC)과 터미널 블록(12~28V DC) 듀얼 전원 입력을 지원해 공장 설비 전원 환경에 유연하게 대응합니다. 또한 고출력 GPU·AI 가속 카드를 안정적으로 구동하기 위해 전용 전원 보드(IDD-X1228150-R10, 12V 또는 16~28V DC) 확장을 제공합니다.",
    bullets: [
      "Power 1 (DC Jack 12~28V DC) + Power 2 (Terminal Block 12~28V DC)",
      "GPU / AI 카드용 IEI 파워 보드(IDD-X1228150-R10) 확장 지원",
      "AT / ATX 전원 모드 스위치 및 원격 전원(Remote Power) 단자 제공",
      "1 ~ 255초/분 프로그래밍 가능 워치독 타이머(WDT) 및 TPM 2.0",
    ],
    image: "/images/products/tank-xm813/Dual-power.png",
    imageCaption: "12~28V DC 듀얼 전원 입력 및 GPU 파워 보드(IDD-X1228150-R10)",
  },
];

const USE_CASES = [
  {
    id: "vision-poe",
    tab: "머신비전 · PoE 다채널",
    title: "고속 머신비전 검사 및 다채널 PoE+ 카메라 통합 제어",
    description:
      "Intel® I226-LM 및 I226-V 기반 Dual 2.5GbE LAN과 7개의 USB 3.2 Gen2(10Gbps) 포트를 기본 탑재했으며, 옵션 PoE LAN 모듈(GPOE-XM81-8P)을 추가해 최대 8대의 산업용 GigE Vision 카메라에 데이터와 전원을 동시에 공급할 수 있습니다.",
    points: [
      "Dual Intel® 2.5GbE + 옵션 8포트 PoE+ LAN 모듈(GPOE-XM81-8P)",
      "7 x USB 3.2 Gen2 (10Gb/s) + 6 x COM(RS-232/422/485 2개 포함)",
      "12-bit DIO(6-in / 6-out)로 조명 컨트롤러·트리거 센서 즉각 연동",
    ],
    image: "/images/products/tank-xm813/XM813-2.5GbE.png",
  },
  {
    id: "edge-ai",
    tab: "엣지 AI · 4K 트리플 출력",
    title: "USB4 · DP++ · HDMI 기반 4K 트리플 디스플레이 AI 관제",
    description:
      "1개의 HDMI, 1개의 DP++, 그리고 디스플레이 출력과 20Gbps 데이터 전송을 겸하는 USB4(USB 3.2 Gen 2x2) 포트를 통해 최대 3대의 4K 고해상도 모니터를 동시 구동하며 실시간 AI 추론 대시보드를 모니터링합니다.",
    points: [
      "1 x HDMI + 1 x DP++ + 1 x USB4 (Display + USB 3.2 Gen 2x2)",
      "Intel® Core™ Ultra 내장 NPU + 외장 3슬롯 GPU 확장 대응",
      "Windows 10 / Windows 11 및 Linux OS 완벽 호환",
    ],
    image: "/images/products/tank-xm813/4K-resolution.png",
  },
  {
    id: "amr-wireless",
    tab: "무인 로봇(AMR) · 무선 5G",
    title: "자율주행 물류 로봇(AMR) 및 원격 무선 관제 플랫폼",
    description:
      "M.2 2230 A-Key 슬롯과 전용 무선 확장 키트(EMB-WIFI-KIT02I3-R10)를 통해 Wi-Fi 6/6E 및 Bluetooth 무선 통신을 손쉽게 추가하며, MIL-STD-810G 내진동 규격과 12~28V DC 광범위 전원 입력으로 이동형 설비에 최적화되어 있습니다.",
    points: [
      "M.2 2230 A-Key 무선 확장 (Wi-Fi 6 / Bluetooth / Intel® vPro 지원)",
      "12~28V DC 광범위 직류 입력으로 배터리·차량 전원 직결",
      "MIL-STD-810G 내진동 및 5G 내충격 규격 충족",
    ],
    image: "/images/products/tank-xm813/XM813-wireless.png",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 스토리지",
    rows: [
      { label: "모델명", value: "TANK-XM813" },
      {
        label: "지원 CPU",
        value:
          "LGA1851 소켓 · Intel® Core™ Ultra 9/7/5 프로세서 (Series 2, Arrow Lake-S, 최대 65W TDP)",
      },
      { label: "칩셋", value: "Intel® W880" },
      {
        label: "시스템 메모리",
        value: "2 x SO-DIMM DDR5 5600MHz (16GB 기본 탑재, 최대 96GB 지원)",
      },
      {
        label: "스토리지 베이",
        value: "2 x 2.5\" SATA 6Gb/s HDD/SSD 베이 (RAID 0/1 지원)",
      },
      {
        label: "M.2 확장 슬롯",
        value: "1 x M.2 2280 M-key (PCIe Gen4 x4 NVMe) · 1 x M.2 2230 A-key (USB+PCIe x1, vPro 지원)",
      },
      { label: "백플레인 확장", value: "옵션 (eBP 백플레인 및 eChassis 결합 시 PCIe/PCI/GPU 확장)" },
    ],
  },
  {
    id: "io",
    title: "I/O 인터페이스 · 디스플레이 · 네트워크 · 보안",
    rows: [
      {
        label: "디스플레이 출력",
        value: "1 x HDMI · 1 x DP++ · 1 x USB4 (Display 출력 + USB 3.2 Gen 2x2 지원)",
      },
      {
        label: "이더넷 (LAN)",
        value: "1 x 2.5GbE (Intel® I226-LM) · 1 x 2.5GbE (Intel® I226-V)",
      },
      { label: "USB 포트", value: "7 x USB 3.2 Gen 2 (10Gbps) + 1 x USB4" },
      {
        label: "시리얼 (COM) / DIO",
        value: "2 x RS-232/422/485 · 4 x RS-232 · 12-bit Digital I/O (6-in / 6-out)",
      },
      { label: "오디오", value: "1 x Mic · 1 x Line-out" },
      {
        label: "보안 / 워치독",
        value: "Intel® PTT · 2x10 pin TPM 커넥터 · 워치독 타이머 (1 ~ 255초/분 프로그래밍)",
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
        label: "버튼 / 상태 LED",
        value: "전원 버튼, 리셋 버튼, AT/ATX 스위치 · 전원 LED(적색), HDD LED(녹색)",
      },
      {
        label: "쿨링 방식",
        value: "팬리스 (Fanless) · 외부 4-pin 시스템 팬 커넥터 기본 제공",
      },
      { label: "섀시 재질 / 색상", value: "압출 알루미늄 합금 (Extruded aluminum alloy) / 블랙" },
      { label: "외형 치수 (WxDxH)", value: "230.6 x 255 x 68.7 mm" },
      { label: "중량 (순중량 / 총중량)", value: "3.2 kg / 3.6 kg" },
    ],
  },
  {
    id: "environment",
    title: "내환경 신뢰성 · 인증 · 지원 OS",
    rows: [
      {
        label: "동작 온도",
        value: "-20°C ~ 60°C (CPU TDP 35W & SSD) · -20°C ~ 50°C (CPU TDP 65W & SSD)",
      },
      { label: "동작 습도", value: "10% ~ 95% (비응축)" },
      { label: "내진동 / 내충격", value: "MIL-STD-810G 514.6C-1 (SSD) · 반정현파 5G, 11ms, 축당 100회" },
      { label: "안전 · 전자파 인증", value: "CE / FCC / KC / RoHS 준수" },
      { label: "지원 운영체제", value: "Microsoft Windows 10 / Windows 11, Linux" },
    ],
  },
];

const ORDERING_MODELS = [
  {
    partNo: "TANK-XM813-U9BD-R10",
    cpu: "Intel® Core™ Ultra 9 285 (2.5~5.6GHz, 24코어, TDP 65W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM813-U9AD-R10",
    cpu: "Intel® Core™ Ultra 9 285T (1.4~5.4GHz, 24코어, TDP 35W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM813-U7BD-R10",
    cpu: "Intel® Core™ Ultra 7 265 (2.4~5.3GHz, 20코어, TDP 65W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM813-U7AD-R10",
    cpu: "Intel® Core™ Ultra 7 265T (1.5~5.3GHz, 20코어, TDP 35W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM813-U5BD-R10",
    cpu: "Intel® Core™ Ultra 5 225 (3.4~4.9GHz, 10코어, TDP 65W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
  {
    partNo: "TANK-XM813-U5AD-R10",
    cpu: "Intel® Core™ Ultra 5 225T (2.5~4.9GHz, 10코어, TDP 35W)",
    ram: "DDR5 16GB 탑재",
    ioPower: "1x HDMI, 1x DP++, USB4, 12~28V DC, RoHS",
  },
];

export default function TankXm813Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("ultra-npu");
  const [activeCaseId, setActiveCaseId] = useState<string>("vision-poe");
  const [ioView, setIoView] = useState<"top" | "front" | "exp" | "mount">("top");
  const [openAccordions, setOpenAccordions] = useState<Record<string, boolean>>({
    system: true,
    io: true,
    "power-physical": false,
    environment: false,
  });

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const activeTab = FEATURE_TABS.find((t) => t.id === activeTabId) || FEATURE_TABS[0];
  const activeCase = USE_CASES.find((u) => u.id === activeCaseId) || USE_CASES[0];

  const datasheetHref =
    product.datasheetUrl?.trim() ||
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Industrial_System/TANK-XM813_20250722.pdf";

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
    ioView === "front"
      ? "/images/products/tank-xm813/XM813-Front-view.png"
      : ioView === "exp"
        ? "/images/products/tank-xm813/XM81-default.png"
        : ioView === "mount"
          ? "/images/products/tank-xm813/Wall-mounting.png"
          : "/images/products/tank-xm813/XM813-Top-view.png";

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
              핵심 설계 특장점
            </a>
            <a href="#vision-ai" className="hover:text-blue-600">
              산업 적용 사례
            </a>
            <a href="#flexible-expansion" className="hover:text-blue-600">
              확장 섀시
            </a>
            <a href="#io-dimensions" className="hover:text-blue-600">
              I/O 및 확장·치수
            </a>
            <a href="#specs" className="hover:text-blue-600">
              상세 스펙
            </a>
            <a href="#ordering" className="hover:text-blue-600">
              주문 정보
            </a>
          </nav>

          <Link
            href="/contact?product=TANK-XM813"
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
                IEI CORE ULTRA AIoT EDGE SYSTEM
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® W880 · LGA1851
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              TANK-XM813
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              Intel® Core™ Ultra (Series 2) 탑재 팬리스 고확장 산업용 컴퓨터
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              LGA1851 소켓의 Intel® Core™ Ultra 9/7/5 프로세서(Series 2, Arrow Lake-S)와 Intel®
              W880 칩셋, 내장 NPU AI 가속, DDR5 5600MHz(최대 96GB)를 탑재한 러기드 팬리스 엣지
              컴퓨터입니다. 백플레인 결합 시 3슬롯 GPU 확장과 -20°C ~ 60°C 광온도 운전을 지원합니다.
            </p>

            {/* Quick Key Metrics */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Core™ Ultra 9/7/5</div>
                <div className="text-[11px] text-slate-400">내장 NPU · 최대 24코어</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR5 5600MHz</div>
                <div className="text-[11px] text-slate-400">최대 96GB SO-DIMM</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">3-Slot GPU 확장</div>
                <div className="text-[11px] text-slate-400">모듈형 eBP 백플레인</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Thermometer className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">-20°C ~ 60°C</div>
                <div className="text-[11px] text-slate-400">팬리스 · MIL-STD-810G</div>
              </div>
            </div>

            {/* CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=TANK-XM813"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                TANK-XM813 견적 · 샘플 문의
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
                href={product.externalUrl || "https://www.ieiworld.com/kr/product/TANK-XM813.php"}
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

      {/* 2. Interactive Architecture Tabs */}
      <section
        id="architecture"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-slate-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              KEY DESIGN FEATURES
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              TANK-XM813 핵심 설계 특장점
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
        id="vision-ai"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                INDUSTRIAL APPLICATIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                주요 산업 적용 사례
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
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

      <TankXm81ExpansionSection modelCode="TANK-XM813" />

      {/* 4. Interactive I/O, Expansion & Mounting Viewer */}
      <section
        id="io-dimensions"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-slate-50 py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                I/O &amp; EXPANSION &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                전·후면 I/O 배치, 모듈형 확장 및 외형 치수 (230.6 x 255 x 68.7 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "top", label: "상단부 I/O" },
                { key: "front", label: "전면부 I/O" },
                { key: "exp", label: "모듈형 확장 구조" },
                { key: "mount", label: "월 마운팅 설치" },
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
            <div className="flex max-h-[480px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
              <img
                src={ioImageSrc}
                alt="TANK-XM813 I/O 및 확장 다이어그램"
                className="max-h-[460px] w-full object-contain"
              />
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold text-blue-600">상단부 I/O 인터페이스</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  Dual 2.5GbE LAN · 7x USB 3.2 Gen2 · 1x USB4 · 1x HDMI · 1x DP++ · 2x
                  RS-232/422/485 · Dual Power (DC Jack + Terminal Block)
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold text-blue-600">전면부 I/O 인터페이스</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  4x RS-232 · 12-bit DIO (6-in/6-out) · Mic/Line-out Audio · 4-pin System Fan ·
                  Remote Power 단자
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div className="text-xs font-bold text-blue-600">마운팅 및 인증 규격</div>
                <p className="mt-1 text-xs leading-relaxed text-slate-700">
                  월 마운팅 · 사이드 마운팅 · 데스크톱 마운팅 지원 · CE / FCC / KC / RoHS 준수
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Spec Accordion */}
      <section
        id="specs"
        className="scroll-mt-[128px] md:scroll-mt-[160px] border-b border-slate-200 bg-white py-16"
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
      <section id="ordering" className="scroll-mt-[128px] md:scroll-mt-[160px] bg-slate-50 py-16">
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
                  <th className="px-5 py-3.5 font-semibold">디스플레이 · 전원</th>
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
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Wrench className="h-4 w-4 text-blue-600" />
                주요 옵션 모듈 및 맞춤 구성
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                • 무선 확장 키트: <strong className="text-slate-900">EMB-WIFI-KIT02I3-R10</strong>
                <br />• 8포트 PoE+ 모듈: <strong className="text-slate-900">GPOE-XM81-8P</strong>
                <br />• GPU 파워 보드: <strong className="text-slate-900">IDD-X1228150-R10</strong> ·
                외부 팬 키트: <strong className="text-slate-900">SF-TANK-XM81</strong>
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• 월 마운팅 키트 x 1</li>
                <li>• 마운팅 나사 세트 x 1</li>
                <li>• 터미널 블록 x 2</li>
                <li>• 퀵 가이드 (QIG)</li>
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
