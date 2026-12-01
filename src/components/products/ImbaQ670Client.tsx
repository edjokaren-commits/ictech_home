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
    src: "/images/products/imba-q670/IMBA-ADL-Q670.png",
    caption: "IEI IMBA-ADL-Q670 (IMBA-Q670) LGA1700 ATX 산업용 메인보드",
  },
  {
    id: "gen4x16",
    label: "PCIe Gen4 x16",
    src: "/images/products/imba-q670/gen4x16.png",
    caption: "PCIe Gen4 x16 고속 그래픽 · AI 가속 확장 슬롯",
  },
  {
    id: "gen4x4",
    label: "PCIe Gen4 x4",
    src: "/images/products/imba-q670/gen4x4.png",
    caption: "Open-end PCIe Gen4 x4 (3슬롯) 다중 비전/캡처 보드 확장",
  },
  {
    id: "pci",
    label: "레거시 PCI 슬롯",
    src: "/images/products/imba-q670/PCI.png",
    caption: "레거시 산업용 제어/모션 카드를 지원하는 32-bit PCI 슬롯",
  },
];

const FEATURE_TABS = [
  {
    id: "cpu-ddr4",
    label: "LGA1700 · DDR4 128GB",
    badge: "PERFORMANCE & VALUE",
    title: "12/13/14세대 Intel® Core™ (최대 125W) & 듀얼 채널 DDR4 128GB 지원",
    description:
      "Intel® Q670/Q670E 칩셋 기반으로 LGA1700 소켓의 12·13·14세대 Intel® Core™ i9/i7/i5/i3, Pentium®, Celeron® 프로세서(최대 125W TDP)를 지원합니다. 최대 8개 P-코어와 16개 E-코어의 하이브리드 아키텍처와 4개의 DDR4 3200MHz U-DIMM 슬롯(최대 128GB)으로 지능형 자동화 및 데이터 분석 워크로드를 안정적으로 처리합니다.",
    bullets: [
      "LGA1700 12/13/14세대 Intel® Core™ (최대 125W TDP 프로세서 대응)",
      "4 x 288-pin DDR4 3200MHz 듀얼 채널 U-DIMM (최대 128GB)",
      "Intel® Q670E 임베디드 칩셋 기반 7년 장기 공급 로드맵",
      "1 x CPU 팬 + 2 x 시스템 팬 커넥터(4-pin)로 4U 랙마운트 방열 최적화",
    ],
    image: "/images/products/imba-q670/IMBA-ADL-Q670.png",
    imageCaption: "IMBA-ADL-Q670 표준 ATX(305 x 244 mm) 메인보드 레이아웃",
  },
  {
    id: "display-idpm",
    label: "4K 트리플 디스플레이 · iDPM",
    badge: "TRIPLE 4K DISPLAY",
    title: "HDMI™ + DisplayPort 1.4a + IEI iDPM 모듈 기반 3중 독립 4K 출력",
    description:
      "Intel® Xe 아키텍처 기반 UHD 그래픽으로 최대 3대의 4K 디스플레이를 동시에 독립 구동합니다. 온보드 HDMI™ 1.4(4096 x 2304@30Hz), DP 1.4a(4096 x 2304@60Hz) 외에 IEI 전용 iDPM 슬롯을 통해 eDP, LVDS 또는 VGA 디스플레이 변환 모듈을 자유롭게 선택해 연결할 수 있습니다.",
    bullets: [
      "1 x DisplayPort 1.4a (최대 4096 x 2304 @60Hz)",
      "1 x HDMI™ 1.4 (최대 4096 x 2304 @30Hz)",
      "1 x IEI iDPM 슬롯 (iDPM-eDP / iDPM-VGA / iDPM-LVDS 선택 지원)",
      "TFT LCD 직결 및 레거시 산업용 모니터 호환성 확보",
    ],
    image: "/images/products/imba-q670/idpm-display.png",
    imageCaption: "HDMI™ + DisplayPort 1.4a 및 온보드 IEI iDPM 확장 슬롯 기반 3중 독립 4K 출력",
  },
  {
    id: "ipmi-lan",
    label: "IPMI 2.0 원격 관리 · 2.5GbE",
    badge: "OUT-OF-BAND MANAGEMENT",
    title: "IEI iRIS IPMI 2.0 대역 외 원격 관리 및 Dual Intel® 2.5GbE vPro 지원",
    description:
      "IEI의 IPMI 2.0 규격 원격 관리 카드(iRIS2-2620 / iRIS2-2600)를 지원하여 OS가 동작하지 않는 상태에서도 웹 UI 및 KVM 리다이렉션을 통해 원격 전원 제어, BIOS 설정, 상태 모니터링이 가능합니다. 또한 Dual Intel® 2.5GbE LAN(I225/I226-LM co-lay 시 vPro 지원)으로 고속 네트워크 환경을 제공합니다.",
    bullets: [
      "IEI iRIS2-2620 / iRIS2-2600 IPMI 2.0 원격 관리 모듈 지원",
      "OS 비의존 대역 외(Out-of-Band) 원격 KVM 리다이렉션 및 전원 복구",
      "2 x Intel® 2.5GbE RJ-45 (I225V/I226V, LM 모델 시 Intel® vPro 지원)",
      "AT / ATX 전원 모드 및 ErP/EuP 친환경 규격 준수",
    ],
    image: "/images/products/imba-q670/ipmi-remote.png",
    imageCaption: "IEI iRIS IPMI 2.0 대역 외 원격 관리 모듈 및 iMAN 클라우드 관제 아키텍처",
  },
  {
    id: "expansion-com",
    label: "PCIe/PCI 확장 · 6x COM",
    badge: "LEGACY & MODERN I/O",
    title: "PCIe Gen4 + 레거시 PCI 슬롯, M.2 NVMe x2, SATA RAID & 6x COM(AFC)",
    description:
      "최신 PCIe Gen4 x16(1개), Open-end PCIe Gen4 x4(3개), PCIe Gen3 x1(2개)과 함께 기존 설비 카드를 그대로 재사용할 수 있는 레거시 PCI 슬롯 1개를 모두 갖췄습니다. 2개의 M.2 M-Key(NVMe), 4개의 SATA RAID(0/1/5/10), 6개의 COM(RS-485 AFC 지원), 총 12개 USB 포트로 모든 산업용 주변 장치를 연결합니다.",
    bullets: [
      "확장 슬롯: PCIe Gen4 x16 x1 + Gen4 x4 x3 + Gen3 x1 x2 + PCI x1",
      "스토리지: 2 x M.2 M-Key (PCIe x4 / x2 NVMe) + 4 x SATA 6Gb/s (RAID)",
      "시리얼 6포트: 외부 RS-232/422/485(AFC) x2 + 내부 RS-232 x4",
      "USB 12포트: 외부 USB 3.2 Gen2(10Gb/s) x4 + Gen1 x2 / 내부 x6",
    ],
    image: "/images/products/imba-q670/PCI.png",
    imageCaption: "최신 PCIe와 레거시 PCI를 동시에 수용하는 하이브리드 슬롯 구성",
  },
];

const APPLICATION_CASES = [
  {
    id: "fa",
    tab: "공장 자동화 (FA) 제어기",
    title: "기존 PCI 모션 카드와 최신 PCIe 비전 보드를 동시 수용하는 FA 메인 제어기",
    description:
      "레거시 PCI 슬롯과 다수의 PCIe Gen4 슬롯, 6개의 COM 포트(RS-485 AFC)를 하나의 ATX 메인보드에 통합해 기존 반도체·디스플레이 공정 설비의 제어 보드를 그대로 유지하면서 CPU/메모리 성능만 세대교체할 수 있습니다.",
    points: [
      "레거시 32-bit PCI 슬롯 + PCIe Gen4 x16/x4 동시 지원",
      "6x COM 포트로 PLC, 서보 드라이브, 바코드 리더 직접 연동",
      "4 x SATA RAID 0/1/5/10으로 공정 제어 데이터 손실 방지",
    ],
    image: "/images/products/imba-q670/IMBA-ADL-Q670-S1.png",
  },
  {
    id: "scada",
    tab: "SCADA · 원격 관제 서버",
    title: "IPMI 2.0 & Intel® vPro 기반 무인 설비 SCADA 관제 서버",
    description:
      "무인 변전소, 상하수도 SCADA, 교통 관제센터 등 원격지 설비에서 시스템 장애가 발생해도 IPMI 2.0(iRIS 모듈) 및 Dual 2.5GbE를 통해 본사 엔지니어가 원격으로 전원 재부팅, BIOS 복구 및 화면 제어를 수행할 수 있습니다.",
    points: [
      "IEI iRIS2-2620 / iRIS2-2600 IPMI 2.0 대역 외 원격 제어",
      "Dual 2.5GbE LAN 이중화 네트워크 및 -10°C ~ 60°C 동작 온도",
      "7년 장기 공급(EOL 관리)으로 설비 유지보수 리스크 최소화",
    ],
    image: "/images/products/imba-q670/dual-25gbe.png",
  },
];

const SPEC_SECTIONS = [
  {
    id: "system",
    title: "시스템 · 프로세서 · 메모리 · 물리 사양",
    rows: [
      { label: "모델명", value: "IMBA-ADL-Q670 (IMBA-Q670)" },
      { label: "폼 팩터", value: "ATX 산업용 마더보드 (244 mm x 305 mm)" },
      {
        label: "지원 CPU",
        value:
          "LGA1700 소켓 · Intel® 12/13/14세대 Core™ i9/i7/i5/i3, Pentium®, Celeron® 프로세서 (최대 125W TDP)",
      },
      { label: "칩셋", value: "Intel® Q670 / Q670E" },
      {
        label: "시스템 메모리",
        value: "4 x 288-pin 3200MHz 듀얼 채널 DDR4 SDRAM U-DIMM (최대 128GB)",
      },
      { label: "쿨링 / 팬 커넥터", value: "1 x CPU 팬 커넥터 (1x4 pin) + 2 x 시스템 팬 커넥터 (1x4 pin)" },
      { label: "순중량", value: "700 g" },
    ],
  },
  {
    id: "expansion",
    title: "확장 슬롯 · 스토리지 인터페이스",
    rows: [
      { label: "PCIe x16", value: "1 x PCIe Gen4 x16 슬롯 (x16 신호)" },
      { label: "PCIe x4", value: "3 x PCIe Gen4 x4 슬롯 (Open-end)" },
      { label: "PCIe x1", value: "2 x PCIe Gen3 x1 슬롯" },
      { label: "레거시 PCI", value: "1 x PCI 슬롯" },
      {
        label: "M.2 (NGFF)",
        value: "1 x M.2 M-Key (2242/2280, PCIe x4 NVMe) · 1 x M.2 M-Key (2242/2280, PCIe x2 NVMe)",
      },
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
          "1 x HDMI™ 1.4 (최대 4096 x 2304@30Hz) · 1 x DisplayPort 1.4a (최대 4096 x 2304@60Hz) · 1 x iDPM (eDP/LVDS/VGA 모듈 지원)",
      },
      {
        label: "이더넷 (LAN)",
        value: "2 x Intel® I225V/I226V 2.5GbE (Co-lay I225-LM vPro 지원)",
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
      { label: "오디오", value: "1 x HD Audio (iAUDIO 헤더 2x5 pin, IEI AC-KIT-888S 지원)" },
    ],
  },
  {
    id: "power",
    title: "전원 · 환경 · 안전 규격",
    rows: [
      { label: "전원 방식", value: "ATX / AT 전원 공급 모드 지원 (ErP/EuP 규격 준수)" },
      {
        label: "소비 전력 (참고)",
        value: "3.3V@1.04A, 5V@10.38A, 12V@5.76A, 5VSB@0.39A (i9-12900E + DDR4 8GB 기준)",
      },
      { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
      { label: "보관 온도", value: "-30°C ~ 70°C" },
      { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
    ],
  },
];

const ORDERING_ITEMS = [
  {
    partNo: "IMBA-ADL-Q670-R11",
    category: "메인보드 본품",
    desc: "LGA1700 12/13/14세대 Intel® Core™ 지원 ATX 마더보드, Q670/Q670E 칩셋, DDR4 128GB, 트리플 디스플레이, Dual 2.5GbE, M.2 x2, USB 3.2, SATA RAID, iAUDIO, RoHS",
  },
  {
    partNo: "iRIS2-2620 / iRIS2-2600",
    category: "옵션 · IPMI 2.0 카드",
    desc: "IPMI 2.0 대역 외(Out-of-Band) 원격 KVM · 전원 제어 모듈",
  },
  {
    partNo: "iDPM-eDP / VGA / LVDS",
    category: "옵션 · 디스플레이 모듈",
    desc: "iDPM 슬롯 장착용 eDP, VGA 또는 LVDS 변환 보드",
  },
];

export default function ImbaQ670Client({
  product,
  relatedProducts,
}: {
  product: Product;
  relatedProducts: Product[];
}) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTabId, setActiveTabId] = useState<string>("cpu-ddr4");
  const [activeCaseId, setActiveCaseId] = useState<string>("fa");
  const [slotView, setSlotView] = useState<"gen4x16" | "gen4x4" | "gen3x1" | "pci">("gen4x16");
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
    "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMBA-ADL-Q670_20251113_EN.pdf";

  const toggleAccordion = (id: string) => {
    setOpenAccordions((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const setAllAccordions = (open: boolean) => {
    setOpenAccordions({ system: open, expansion: open, io: open, power: open });
  };

  const slotImageMap: Record<typeof slotView, { src: string; desc: string }> = {
    gen4x16: {
      src: "/images/products/imba-q670/gen4x16.png",
      desc: "1 x PCIe Gen4 x16 슬롯 (고성능 GPU / 고속 프레임 그래버 지원)",
    },
    gen4x4: {
      src: "/images/products/imba-q670/gen4x4.png",
      desc: "3 x PCIe Gen4 x4 Open-end 슬롯 (x4/x8/x16 카드 물리적 수용)",
    },
    gen3x1: {
      src: "/images/products/imba-q670/gen3x1.png",
      desc: "2 x PCIe Gen3 x1 슬롯 (시리얼·DIO·네트워크 확장 카드)",
    },
    pci: {
      src: "/images/products/imba-q670/PCI.png",
      desc: "1 x 레거시 PCI 32-bit 슬롯 (기존 산업용 제어 보드 완벽 호환)",
    },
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
            <a href="#applications" className="hover:text-blue-600">
              산업 적용 사례
            </a>
            <a href="#expansion-io" className="hover:text-blue-600">
              확장 슬롯 · 치수
            </a>
            <a href="#specs" className="hover:text-blue-600">
              상세 스펙
            </a>
            <a href="#ordering" className="hover:text-blue-600">
              주문 정보
            </a>
          </nav>

          <Link
            href="/contact?product=IMBA-ADL-Q670"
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
                IEI INDUSTRIAL ATX MOTHERBOARD
              </span>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 font-mono text-xs font-semibold text-slate-200">
                Intel® Q670E · LGA1700
              </span>
            </div>

            <h1 className="mt-4 font-mono text-3xl font-bold tracking-tight sm:text-5xl">
              IMBA-ADL-Q670
            </h1>
            <p className="mt-2 text-lg font-semibold text-sky-300 sm:text-xl">
              IMBA-Q670 · Q670E ATX 산업용 메인보드 (12/13/14세대 Core™)
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              Intel® Q670/Q670E 칩셋을 탑재해 합리적인 도입 비용과 프리미엄 하드웨어 확장성의
              균형을 맞춘 ATX 산업용 마더보드입니다. DDR4 128GB, 4K 트리플 디스플레이(iDPM
              포함), Dual 2.5GbE, IPMI 2.0(iRIS) 원격 관리 및 PCIe Gen4 + 레거시 PCI 슬롯을
              동시에 지원합니다.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Cpu className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">LGA1700</div>
                <div className="text-[11px] text-slate-400">12~14th (125W)</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Zap className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">DDR4 128GB</div>
                <div className="text-[11px] text-slate-400">3200MHz 듀얼 채널</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Layers className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">PCIe + PCI</div>
                <div className="text-[11px] text-slate-400">총 7개 확장 슬롯</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                <Network className="h-4 w-4 text-sky-400" />
                <div className="mt-1.5 text-xs font-bold">Dual 2.5GbE</div>
                <div className="text-[11px] text-slate-400">vPro / IPMI 2.0</div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact?product=IMBA-ADL-Q670"
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:bg-blue-500"
              >
                IMBA-ADL-Q670 견적 · 샘플 문의
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={datasheetHref}
                {...(datasheetHref.startsWith("/")
                  ? { download: "IMBA-ADL-Q670_Datasheet" }
                  : { target: "_blank", rel: "noopener noreferrer" })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <Download className="h-4 w-4 text-sky-300" />
                데이터시트 다운로드
              </a>

              <a
                href={
                  product.externalUrl || "https://www.ieiworld.com/kr/product/IMBA-ADL-Q670.php"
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
              IMBA-ADL-Q670 핵심 설계 특장점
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
                공장 자동화 · SCADA 원격 관제 적용 사례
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

      {/* 4. Expansion Slots & Dimensions */}
      <section
        id="expansion-io"
        className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                EXPANSION SLOTS &amp; DIMENSIONS
              </span>
              <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                확장 슬롯 구성 및 ATX 규격 (244 x 305 mm)
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "gen4x16", label: "PCIe Gen4 x16" },
                { key: "gen4x4", label: "PCIe Gen4 x4 (x3)" },
                { key: "gen3x1", label: "PCIe Gen3 x1 (x2)" },
                { key: "pci", label: "레거시 PCI" },
              ].map((btn) => {
                const active = slotView === btn.key;
                return (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => setSlotView(btn.key as typeof slotView)}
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
            <div className="flex max-h-[380px] items-center justify-center overflow-hidden rounded-2xl bg-white p-2">
              <img
                src={slotImageMap[slotView].src}
                alt={slotImageMap[slotView].desc}
                className="max-h-[340px] w-full object-contain"
              />
            </div>
            <p className="mt-3 text-center text-sm font-semibold text-slate-700">
              {slotImageMap[slotView].desc}
            </p>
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
                IEI iDPM · iRIS 원격 관리 확장 옵션
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                현장 디스플레이 규격에 맞춰 <strong className="text-slate-900">iDPM-eDP / VGA / LVDS</strong>{" "}
                모듈 선택이 가능하며, <strong className="text-slate-900">iRIS2-2620 / 2600</strong> IPMI 2.0
                모듈 장착 시 무인 현장의 OS 비의존 원격 제어를 지원합니다.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
                <Layers className="h-4 w-4 text-blue-600" />
                기본 구성품 (패킹 리스트)
              </div>
              <ul className="mt-3 grid grid-cols-2 gap-2 text-xs text-slate-600 sm:text-sm">
                <li>• IMBA-ADL-Q670 메인보드 x 1</li>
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
