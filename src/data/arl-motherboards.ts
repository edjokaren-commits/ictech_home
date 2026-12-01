export interface ArlGalleryItem {
  id: string;
  label: string;
  src: string;
  caption: string;
}

export interface ArlFeatureTab {
  id: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  bullets: string[];
  image: string;
  imageCaption: string;
}

export interface ArlSpecSection {
  id: string;
  title: string;
  rows: { label: string; value: string }[];
}

export interface ArlOrderingItem {
  partNo: string;
  category: string;
  desc: string;
}

export interface ArlBoardConfig {
  slug: string;
  modelCode: string;
  heroBadge: string;
  chipsetBadge: string;
  subtitle: string;
  heroDescription: string;
  metrics: { icon: "cpu" | "zap" | "layers" | "network"; title: string; sub: string }[];
  defaultDatasheetUrl: string;
  defaultExternalUrl: string;
  gallery: ArlGalleryItem[];
  featureTabs: ArlFeatureTab[];
  ioHeading: string;
  ioCards: { title: string; body: string }[];
  specSections: ArlSpecSection[];
  orderingItems: ArlOrderingItem[];
  integrationTitle: string;
  integrationBody: string;
  packingList: string[];
}

export const ARL_BOARD_CONFIGS: Record<
  "kino-arl-h810" | "imba-arl-q870" | "imba-arl-h810",
  ArlBoardConfig
> = {
  "kino-arl-h810": {
    slug: "kino-arl-h810",
    modelCode: "KINO-ARL-H810",
    heroBadge: "IEI MINI-ITX SBC · ARROW LAKE-S",
    chipsetBadge: "Intel® H810 · LGA1851",
    subtitle: "Intel® Core™ Ultra (Series 2) 탑재 Mini-ITX 산업용 메인보드",
    heroDescription:
      "컴팩트한 Mini-ITX(170 x 170 mm) 규격에 LGA1851 Intel® Core™ Ultra (Series 2, 최대 65W TDP) 프로세서와 DDR5 SO-DIMM(최대 96GB, CUDIMM 6400MHz 지원), USB4·DP 1.4·HDMI 2.0 4K 다중 출력, Dual Intel® 2.5GbE LAN 및 12V DC 단일 전원 입력을 통합한 산업용 SBC입니다.",
    metrics: [
      { icon: "cpu", title: "Core™ Ultra", sub: "LGA1851 · 최대 65W" },
      { icon: "zap", title: "DDR5 96GB", sub: "5600/6400MHz SO-DIMM" },
      { icon: "layers", title: "PCIe Gen4 x16", sub: "Dual M.2 (M / E-Key)" },
      { icon: "network", title: "Dual 2.5GbE", sub: "Intel® I226-V · USB4" },
    ],
    defaultDatasheetUrl:
      "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/KINO-ARL-H810_20251023.pdf",
    defaultExternalUrl: "https://www.ieiworld.com/kr/product/KINO-ARL-H810.php",
    gallery: [
      {
        id: "main",
        label: "제품 대표 뷰",
        src: "/images/products/kino-arl-h810/KINO-ARL-H810.png",
        caption: "IEI KINO-ARL-H810 LGA1851 Mini-ITX 산업용 메인보드 (170 x 170 mm)",
      },
      {
        id: "side",
        label: "사선 입체 뷰",
        src: "/images/products/kino-arl-h810/KINO-ARL-H810-side.png",
        caption: "KINO-ARL-H810 사선 뷰 — DDR5 SO-DIMM, PCIe Gen4 x16, Dual M.2 배치",
      },
      {
        id: "io",
        label: "후면 외부 I/O",
        src: "/images/products/kino-arl-h810/KINO-ARL-H810-IO.png",
        caption: "후면 I/O 구성 (12V DC Jack, 2x COM, HDMI 2.0, DP 1.4, USB4, Dual 2.5GbE, USB 3.2, 오디오)",
      },
      {
        id: "back",
        label: "보드 후면 뷰",
        src: "/images/products/kino-arl-h810/KINO-ARL-H810-back.png",
        caption: "KINO-ARL-H810 후면 PCB 및 LGA1851 백플레이트 구조",
      },
    ],
    featureTabs: [
      {
        id: "cpu-ddr5",
        label: "Core™ Ultra · DDR5 96GB",
        badge: "LGA1851 MINI-ITX",
        title: "Intel® Core™ Ultra (Series 2) & DDR5 SO-DIMM (CUDIMM 6400MHz) 지원",
        description:
          "LGA1851 소켓을 통해 최대 65W TDP의 Intel® Core™ Ultra 프로세서(Series 2)를 지원하며, 2개의 262-pin DDR5 SO-DIMM 슬롯으로 5600MHz 기본 지원 및 CSODIMM 장착 시 최대 6400MHz · 96GB까지 고대역폭 메모리를 구성할 수 있습니다.",
        bullets: [
          "LGA1851 Intel® Core™ Ultra 프로세서 (Series 2, 최대 65W TDP)",
          "2 x 262-pin 5600MHz DDR5 SO-DIMM (CSODIMM 6400MHz, 최대 96GB)",
          "12V DC 단일 전원 입력 (DC Jack) 및 AT / ATX 전원 모드 (ErP/EuP)",
          "-10°C ~ 60°C 산업용 동작 온도 및 170 x 170 mm Mini-ITX 규격",
        ],
        image: "/images/products/kino-arl-h810/KINO-ARL-H810.png",
        imageCaption: "KINO-ARL-H810 Mini-ITX 보드 상면 레이아웃",
      },
      {
        id: "display-usb4",
        label: "USB4 · DP · HDMI · 2.5GbE",
        badge: "4K DISPLAY & 2.5GbE",
        title: "DP 1.4 · HDMI 2.0 · USB4 4K@60Hz 출력과 Dual Intel® 2.5GbE",
        description:
          "후면 I/O에 DisplayPort 1.4(4K@60Hz), HDMI™ 2.0(4K@60Hz), USB4(4K@60Hz)를 탑재해 고화질 멀티 디스플레이를 구현합니다. 또한 2개의 Intel® I226-V 2.5GbE LAN, 2x 외부 RS-232/422/485, USB 3.2 Gen2/Gen1 포트를 집약했습니다.",
        bullets: [
          "1 x DisplayPort 1.4 (4K@60Hz) + 1 x HDMI™ 2.0 (4K@60Hz) + 1 x USB4 (4K@60Hz)",
          "2 x Intel® I226-V 2.5GbE 고속 이더넷 컨트롤러",
          "외부 2x USB 3.2 Gen2 (10Gb/s) + 1x USB 3.2 Gen1 (5Gb/s) + 2x USB 2.0",
          "Realtek ALC888S HD Audio (후면 Line-out/Mic-in + 내부 2x5 pin)",
        ],
        image: "/images/products/kino-arl-h810/KINO-ARL-H810-IO.png",
        imageCaption: "후면 외부 I/O (12V DC, 2x COM, HDMI 2.0, DP 1.4, USB4, Dual 2.5GbE)",
      },
      {
        id: "expansion-io",
        label: "PCIe Gen4 · Dual M.2 · 6x COM",
        badge: "EXPANSION & INDUSTRIAL I/O",
        title: "PCIe Gen4 x16 · M.2 NVMe/Wi-Fi 확장 및 6x COM · 12-bit DIO",
        description:
          "콤팩트 Mini-ITX 보드 위에 PCIe Gen4 x16 확장 슬롯과 M.2 M-Key(2280, PCIe Gen4 x4 NVMe), M.2 E-Key(2230, Wi-Fi/BT용), 2x SATA 6Gb/s를 배치했습니다. 총 6개의 시리얼(COM) 포트와 12-bit DIO, I²C, TPM 헤더로 산업 현장 설비와 직결됩니다.",
        bullets: [
          "1 x PCIe Gen4 x16 확장 슬롯 + 2 x SATA 6Gb/s",
          "1 x M.2 M-Key (2280, PCIe Gen4 x4 NVMe) + 1 x M.2 E-Key (2230, Wi-Fi/BT)",
          "6 x COM: 외부 RS-232/422/485 x2 + 내부 RS-232 x4 (2x5 pin)",
          "1 x 12-bit DIO (2x7 pin) · 1 x I²C (1x4 pin) · TPM (2x10 pin)",
        ],
        image: "/images/products/kino-arl-h810/KINO-ARL-H810-side.png",
        imageCaption: "PCIe Gen4 x16, Dual M.2 및 내부 시리얼/USB 확장 헤더",
      },
    ],
    ioHeading: "I/O 인터페이스 및 외형 치수 (Mini-ITX 170 x 170 mm)",
    ioCards: [
      {
        title: "후면 외부 I/O 포트",
        body: "12V DC Jack · 2x RS-232/422/485 · DP 1.4 · HDMI 2.0 · USB4 · Dual 2.5GbE · 2x USB 3.2 Gen2 · 1x USB 3.2 Gen1 · 2x USB 2.0 · Audio",
      },
      {
        title: "내부 확장 · 스토리지",
        body: "1x PCIe Gen4 x16 · 1x M.2 M-Key (2280) · 1x M.2 E-Key (2230) · 2x SATA 6Gb/s · 4x RS-232 · 3x USB 2.0 · 12-bit DIO · I²C · TPM",
      },
      {
        title: "물리 규격 및 인증",
        body: "170 mm x 170 mm (Mini-ITX) · 순중량 400 g / 총중량 900 g · CE / FCC / KC / RoHS",
      },
    ],
    specSections: [
      {
        id: "system",
        title: "시스템 · 프로세서 · 메모리 · 물리 사양",
        rows: [
          { label: "폼 팩터", value: "Mini-ITX SBC (170 mm x 170 mm)" },
          {
            label: "지원 CPU",
            value: "LGA1851 소켓 · Intel® Core™ Ultra 프로세서 (Series 2, 최대 65W TDP)",
          },
          {
            label: "시스템 메모리",
            value:
              "2 x 262-pin 5600MHz 듀얼 채널 DDR5 SO-DIMM (CSODIMM 장착 시 6400MHz 지원, 최대 96GB)",
          },
          {
            label: "쿨링 / 팬 커넥터",
            value: "1 x CPU 팬 커넥터 (1x4 pin) · 1 x 시스템 팬 커넥터 (1x4 pin)",
          },
          { label: "중량 (순중량 / 총중량)", value: "400 g / 900 g" },
        ],
      },
      {
        id: "expansion",
        title: "확장 슬롯 · 스토리지 인터페이스",
        rows: [
          { label: "PCIe 확장", value: "1 x PCIe Gen4 x16 슬롯 (x16 신호)" },
          {
            label: "M.2 (카드 슬롯)",
            value:
              "1 x M.2 M-Key (2280, PCIe Gen4 x4 NVMe) · 1 x M.2 E-Key (2230, PCIe Gen4 x1 & USB 2.0, Wi-Fi/BT용)",
          },
          { label: "SATA 스토리지", value: "2 x SATA 6Gb/s" },
        ],
      },
      {
        id: "io",
        title: "디스플레이 · 네트워크 · I/O · 보안",
        rows: [
          {
            label: "디스플레이 출력",
            value: "1 x DisplayPort 1.4 (4K@60Hz) · 1 x HDMI™ 2.0 (4K@60Hz) · 1 x USB4 (최대 4K@60Hz)",
          },
          {
            label: "이더넷 (LAN)",
            value: "2 x 2.5GbE (LAN1: Intel® I226-V · LAN2: Intel® I226-V)",
          },
          {
            label: "오디오",
            value: "Realtek ALC888S HD Audio (후면 Line-out/Mic-in 잭 + 내부 아날로그 오디오 2x5 pin)",
          },
          {
            label: "시리얼 (COM)",
            value: "2 x 외부 RS-232/422/485 · 4 x 내부 RS-232 (2x5 pin, P=2.0)",
          },
          {
            label: "USB 포트",
            value:
              "2 x 외부 USB 3.2 Gen2 (10Gb/s) · 1 x 외부 USB 3.2 Gen1 (5Gb/s) · 2 x 외부 USB 2.0 · 3 x 내부 USB 2.0 (2x4 pin x2 + Type-A 90° x1)",
          },
          {
            label: "기타 I/O / 보안",
            value: "1 x 12-bit DIO (2x7 pin) · 1 x I²C (1x4 pin) · TPM (2x10 pin)",
          },
        ],
      },
      {
        id: "power",
        title: "전원 · 환경 · 인증 규격",
        rows: [
          { label: "전원 방식", value: "12V DC 입력 (DC Jack), AT / ATX 모드 지원, ErP/EuP 준수" },
          {
            label: "소비 전력 (참고)",
            value: "12V @ 11.14A (Intel® Core™ Ultra 5 245 + 32GB 5600MHz DDR5 기준, EuP 비활성)",
          },
          { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
          { label: "보관 온도", value: "-30°C ~ 70°C" },
          { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
        ],
      },
    ],
    orderingItems: [
      {
        partNo: "KINO-ARL-H810-R10",
        category: "Mini-ITX SBC 본품",
        desc: "Intel® Core™ Ultra (Series 2) 지원 Mini-ITX SBC, DDR5 SO-DIMM, 쿼드 디스플레이 대응, Dual Intel® 2.5GbE, USB 3.2, M.2, RoHS",
      },
    ],
    integrationTitle: "12V DC 임베디드 섀시 및 완제품 통합 지원",
    integrationBody:
      "아이씨테크는 KINO-ARL-H810 보드 단품 공급은 물론 소형 Mini-ITX 팬리스/랙마운트 섀시, CPU·DDR5 SO-DIMM·NVMe SSD 조립 및 에이징 테스트를 일괄 지원합니다.",
    packingList: [
      "KINO-ARL-H810 보드 x 1",
      "후면 I/O 실드 브라켓 x 1",
      "SATA 데이터 케이블 x 2",
      "빠른 시작 가이드 (QIG) x 1",
    ],
  },

  "imba-arl-q870": {
    slug: "imba-arl-q870",
    modelCode: "IMBA-ARL-Q870",
    heroBadge: "IEI INDUSTRIAL ATX · ARROW LAKE-S",
    chipsetBadge: "Intel® Q870 · LGA1851",
    subtitle: "Intel® Core™ Ultra (Series 2, 최대 125W) 지원 ATX 산업용 메인보드",
    heroDescription:
      "고성능 자동화 및 머신비전 서버를 위한 ATX(244 x 305 mm) 산업용 메인보드입니다. LGA1851 Intel® Core™ Ultra 프로세서(최대 125W TDP)와 Intel® Q870 칩셋, DDR5 최대 192GB, 듀얼 PCIe Gen5 x16(x8 신호), 4x PCIe Gen4 x4, 쿼드 독립 디스플레이 및 Dual 2.5GbE LAN을 지원합니다.",
    metrics: [
      { icon: "cpu", title: "Core™ Ultra", sub: "최대 125W TDP · Q870" },
      { icon: "zap", title: "DDR5 192GB", sub: "5600MHz · CUDIMM 지원" },
      { icon: "layers", title: "PCIe Gen5", sub: "2x x16(Gen5 x8) + 4x x4" },
      { icon: "network", title: "Dual 2.5GbE", sub: "I226-LM / V · 쿼드 출력" },
    ],
    defaultDatasheetUrl:
      "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMBA-ARL-Q870_20260123.pdf",
    defaultExternalUrl: "https://www.ieiworld.com/kr/product/IMBA-ARL-Q870.php",
    gallery: [
      {
        id: "main",
        label: "제품 대표 뷰",
        src: "/images/products/imba-arl-q870/IMBA-ARL-Q870.png",
        caption: "IEI IMBA-ARL-Q870 LGA1851 ATX 산업용 메인보드 (244 x 305 mm)",
      },
      {
        id: "side",
        label: "사선 입체 뷰",
        src: "/images/products/imba-arl-q870/IMBA-ARL-Q870-side.png",
        caption: "IMBA-ARL-Q870 사선 뷰 — 4x DDR5 DIMM, PCIe Gen5/Gen4 슬롯, Dual M.2 배치",
      },
      {
        id: "io",
        label: "후면 외부 I/O",
        src: "/images/products/imba-arl-q870/IMBA-ARL-Q870-IO.png",
        caption: "후면 I/O 구성 (2x COM, Dual 2.5GbE, 6x USB 3.2 Gen2, DP 1.4, HDMI, USB4, 오디오)",
      },
      {
        id: "back",
        label: "보드 후면 뷰",
        src: "/images/products/imba-arl-q870/IMBA-ARL-Q870-back.png",
        caption: "IMBA-ARL-Q870 후면 PCB 및 LGA1851 백플레이트 구조",
      },
    ],
    featureTabs: [
      {
        id: "cpu-ddr5",
        label: "125W Core™ Ultra · DDR5 192GB",
        badge: "FLAGSHIP ATX PERFORMANCE",
        title: "최대 125W Intel® Core™ Ultra (Series 2) & DDR5 192GB 대용량 메모리",
        description:
          "Intel® Q870 칩셋과 LGA1851 소켓 기반으로 최대 125W TDP의 고성능 Intel® Core™ Ultra 프로세서(Series 2)를 지원합니다. 4개의 288-pin DDR5 5600MHz U-DIMM(CUDIMM 지원) 슬롯으로 최대 192GB 메모리를 탑재해 AI 비전과 대용량 공정 데이터를 처리합니다.",
        bullets: [
          "LGA1851 Intel® Core™ Ultra 프로세서 (Series 2, 최대 125W TDP)",
          "Intel® Q870 칩셋 기반 엔터프라이즈·산업용 플랫폼",
          "4 x 288-pin 5600MHz 듀얼 채널 DDR5 U-DIMM / CUDIMM (최대 192GB)",
          "1 x CPU 팬 + 2 x 시스템 팬 커넥터(1x4 pin)로 4U 랙마운트 방열 최적화",
        ],
        image: "/images/products/imba-arl-q870/IMBA-ARL-Q870.png",
        imageCaption: "IMBA-ARL-Q870 ATX 보드 상면 레이아웃 (4x DDR5 + 7x PCIe 슬롯)",
      },
      {
        id: "pcie-gen5",
        label: "PCIe Gen5 · Dual M.2 · RAID",
        badge: "HIGH-SPEED EXPANSION",
        title: "2x PCIe Gen5 x16(x8 신호) + 4x PCIe Gen4 x4 다중 확장 아키텍처",
        description:
          "고성능 GPU 카드와 고속 프레임 그래버를 동시 장착할 수 있도록 2개의 PCIe x16 슬롯(Gen5 x8 신호), 4개의 PCIe Gen4 x4 슬롯, 1개의 PCIe Gen4 x1 슬롯을 제공합니다. Dual M.2 M-Key(2280) NVMe와 4x SATA 6Gb/s(RAID 0/1/5/10)를 지원합니다.",
        bullets: [
          "2 x PCIe x16 (Gen5 x8 신호) + 4 x PCIe Gen4 x4 + 1 x PCIe Gen4 x1",
          "2 x M.2 M-Key (2280, PCIe x2 NVMe 지원)",
          "4 x SATA 6Gb/s 포트 (RAID 0/1/5/10 데이터 보호 지원)",
          "다채널 비전 검사·모션 제어·AI 가속 보드 동시 수용",
        ],
        image: "/images/products/imba-arl-q870/IMBA-ARL-Q870-side.png",
        imageCaption: "다중 PCIe Gen5/Gen4 확장 슬롯 및 Dual M.2 · SATA 레이아웃",
      },
      {
        id: "quad-display-io",
        label: "쿼드 디스플레이 · USB4 · 2.5GbE",
        badge: "DISPLAY & INDUSTRIAL I/O",
        title: "4K 쿼드 독립 디스플레이와 Dual 2.5GbE · 6x COM (RS-485 AFC)",
        description:
          "후면 DP 1.4(4K@60Hz), HDMI™(4K@30Hz), USB4(4K@60Hz)와 내부 DP 1.4(4K@60Hz)를 통해 최대 4대의 4K 독립 디스플레이를 구동합니다. Intel® I226-LM/I226-V Dual 2.5GbE와 외부 6x USB 3.2 Gen2(10Gb/s), 6x COM(RS-485 AFC 지원), 12-bit DIO를 갖췄습니다.",
        bullets: [
          "쿼드 출력: DP 1.4(4K@60Hz) x2(외부1/내부1) + HDMI™(4K@30Hz) + USB4(4K@60Hz)",
          "Dual 2.5GbE (LAN1: Intel® I226-LM · LAN2: Intel® I226-V)",
          "6 x 외부 USB 3.2 Gen2 (10Gb/s) + 내부 USB 3.2 Gen2 x1 / Gen1 x2 / USB 2.0 x4",
          "2 x 외부 RS-232/422/485 (RS-485 AFC) + 4 x 내부 RS-232 + 12-bit DIO",
        ],
        image: "/images/products/imba-arl-q870/IMBA-ARL-Q870-IO.png",
        imageCaption: "후면 외부 I/O (2x COM, Dual 2.5GbE, 6x USB 3.2 Gen2, DP, HDMI, USB4)",
      },
    ],
    ioHeading: "I/O 인터페이스 및 외형 치수 (ATX 244 x 305 mm)",
    ioCards: [
      {
        title: "후면 외부 I/O 포트",
        body: "2x RS-232/422/485(AFC) · Dual 2.5GbE · 6x USB 3.2 Gen2 · DP 1.4 · HDMI™ · USB4 · Audio (Line-out/Mic-in)",
      },
      {
        title: "내부 확장 · 스토리지",
        body: "2x PCIe x16(Gen5 x8) · 4x PCIe Gen4 x4 · 1x PCIe Gen4 x1 · 2x M.2 M-Key · 4x SATA(RAID 0/1/5/10) · 내부 DP 1.4 · 4x RS-232 · 12-bit DIO",
      },
      {
        title: "물리 규격 및 인증",
        body: "244 mm x 305 mm (ATX) · 순중량 700 g / 총중량 1,200 g · CE / FCC / KC / RoHS",
      },
    ],
    specSections: [
      {
        id: "system",
        title: "시스템 · 프로세서 · 메모리 · 물리 사양",
        rows: [
          { label: "폼 팩터", value: "ATX 산업용 마더보드 (244 mm x 305 mm)" },
          {
            label: "지원 CPU",
            value: "LGA1851 소켓 · Intel® Core™ Ultra 프로세서 (Series 2, 최대 125W TDP)",
          },
          { label: "칩셋", value: "Intel® Q870" },
          {
            label: "시스템 메모리",
            value: "4 x 288-pin 5600MHz 듀얼 채널 DDR5 U-DIMM / CUDIMM (최대 192GB)",
          },
          {
            label: "쿨링 / 팬 커넥터",
            value: "1 x CPU 팬 커넥터 (1x4 pin) · 2 x 시스템 팬 커넥터 (1x4 pin)",
          },
          { label: "중량 (순중량 / 총중량)", value: "700 g / 1,200 g" },
        ],
      },
      {
        id: "expansion",
        title: "확장 슬롯 · 스토리지 인터페이스",
        rows: [
          { label: "PCIe x16", value: "2 x PCIe x16 슬롯 (Gen5 x8 신호)" },
          { label: "PCIe x4 / x1", value: "4 x PCIe Gen4 x4 슬롯 · 1 x PCIe Gen4 x1 슬롯" },
          { label: "M.2 (NGFF)", value: "2 x M.2 M-Key (2280, PCIe x2 NVMe 지원)" },
          { label: "SATA 스토리지", value: "4 x SATA 6Gb/s (RAID 0/1/5/10 지원)" },
        ],
      },
      {
        id: "io",
        title: "디스플레이 · 네트워크 · I/O 인터페이스",
        rows: [
          {
            label: "디스플레이 (쿼드 출력)",
            value:
              "1 x DP 1.4 (4K@60Hz) · 1 x 내부 DP 1.4 (4K@60Hz) · 1 x HDMI™ (4K@30Hz) · 1 x USB4 (4K@60Hz)",
          },
          {
            label: "이더넷 (LAN)",
            value: "2 x 2.5GbE (LAN1: Intel® I226-LM · LAN2: Intel® I226-V)",
          },
          {
            label: "오디오",
            value: "Realtek ALC888S HD Audio (후면 Line-out/Mic-in + 내부 아날로그 오디오 2x5 pin)",
          },
          {
            label: "시리얼 (COM)",
            value: "2 x 외부 RS-232/422/485 (RS-485 AFC 지원) · 4 x 내부 RS-232 (2x5 pin, P=2.54)",
          },
          {
            label: "USB 포트",
            value:
              "6 x 외부 USB 3.2 Gen2 (10Gb/s) · 1 x 내부 USB 3.2 Gen2 (Type-A 10Gb/s) · 2 x 내부 USB 3.2 Gen1 (5Gb/s, 2x10 pin) · 4 x 내부 USB 2.0 (2x4 pin)",
          },
          { label: "디지털 I/O (DIO)", value: "1 x 12-bit Digital I/O (2x7 pin)" },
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
              "3.3V@5.21A, 5V@11.59A, 12V@5.68A, 5Vsb@0.95A (Intel® Core™ Ultra 9 285 + DDR5 6400MHz CUDIMM 16GB 기준)",
          },
          { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
          { label: "보관 온도", value: "-30°C ~ 70°C" },
          { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
        ],
      },
    ],
    orderingItems: [
      {
        partNo: "IMBA-ARL-Q870-R10",
        category: "ATX 메인보드 본품",
        desc: "LGA1851 Intel® Core™ Ultra (Series 2) 지원 ATX 마더보드, Q870, DDR5, 쿼드 독립 디스플레이, Dual 2.5GbE, Dual M.2, USB 3.2, SATA RAID, HD Audio, RoHS",
      },
    ],
    integrationTitle: "4U 랙마운트 IPC 및 고성능 비전 시스템 통합 지원",
    integrationBody:
      "아이씨테크는 IMBA-ARL-Q870 보드 공급과 함께 4U 랙마운트 섀시, CPU·DDR5 192GB 메모리·다중 GPU/캡처 보드 완제품 조립 및 에이징 테스트 납품을 지원합니다.",
    packingList: [
      "IMBA-ARL-Q870 보드 x 1",
      "후면 I/O 실드 브라켓 x 1",
      "SATA 데이터 케이블 x 2",
      "빠른 시작 가이드 (QIG) x 1",
    ],
  },

  "imba-arl-h810": {
    slug: "imba-arl-h810",
    modelCode: "IMBA-ARL-H810",
    heroBadge: "IEI INDUSTRIAL ATX · ARROW LAKE-S",
    chipsetBadge: "Intel® H810 · LGA1851",
    subtitle: "PCIe Gen5 & 레거시 PCI 동시 지원 ATX 산업용 메인보드",
    heroDescription:
      "최신 LGA1851 Intel® Core™ Ultra (Series 2, 최대 65W TDP) 프로세서와 Intel® H810 칩셋, DDR5(최대 96GB)를 기반으로 PCIe Gen5 x16 및 2개의 레거시 32-bit PCI 슬롯을 함께 제공하는 ATX(244 x 305 mm) 산업용 메인보드입니다. HDMI 2.0, DP 1.4, IEI iDPM 3040 슬롯 기반 트리플 출력과 Dual LAN을 지원합니다.",
    metrics: [
      { icon: "cpu", title: "Core™ Ultra", sub: "LGA1851 · H810 (65W)" },
      { icon: "zap", title: "DDR5 96GB", sub: "5600 / CUDIMM 6400MHz" },
      { icon: "layers", title: "PCIe Gen5 + 2x PCI", sub: "하이브리드 슬롯 확장" },
      { icon: "network", title: "2.5GbE + GbE", sub: "트리플 디스플레이 · iDPM" },
    ],
    defaultDatasheetUrl:
      "https://dls.ieiworld.com/IEIWeb/PDC_OBJ/NOTES/DATASHEET/2022_Catalog/Embedded_Computer/IMBA-ARL-H810_20260311_EN.pdf",
    defaultExternalUrl: "https://www.ieiworld.com/kr/product/IMBA-ARL-H810.php",
    gallery: [
      {
        id: "main",
        label: "제품 대표 뷰",
        src: "/images/products/imba-arl-h810/IMBA-ARL-H810.png",
        caption: "IEI IMBA-ARL-H810 LGA1851 ATX 산업용 메인보드 (244 x 305 mm)",
      },
      {
        id: "left",
        label: "사선 입체 뷰",
        src: "/images/products/imba-arl-h810/IMBA-ARL-H810-left.png",
        caption: "IMBA-ARL-H810 사선 뷰 — PCIe Gen5 x16 + 2x 레거시 PCI 하이브리드 슬롯",
      },
      {
        id: "io",
        label: "후면 외부 I/O",
        src: "/images/products/imba-arl-h810/IMBA-ARL-H810-IO.png",
        caption: "후면 I/O 구성 (2x COM, HDMI 2.0, DP 1.4, 6x USB, GbE + 2.5GbE LAN, 오디오)",
      },
      {
        id: "back",
        label: "보드 후면 뷰",
        src: "/images/products/imba-arl-h810/IMBA-ARL-H810-back.png",
        caption: "IMBA-ARL-H810 후면 PCB 및 LGA1851 백플레이트 구조",
      },
    ],
    featureTabs: [
      {
        id: "cpu-ddr5",
        label: "Core™ Ultra · DDR5 96GB",
        badge: "COST-EFFECTIVE ARROW LAKE",
        title: "Intel® Core™ Ultra (Series 2, 65W) & DDR5 CUDIMM 6400MHz 지원",
        description:
          "LGA1851 Intel® Core™ Ultra 프로세서(Series 2, 최대 65W TDP)와 Intel® H810 칩셋을 채택해 합리적인 비용으로 최신 아키텍처 성능을 제공합니다. 2개의 288-pin DDR5 5600MHz U-DIMM(CUDIMM 장착 시 6400MHz)으로 최대 96GB 메모리를 지원합니다.",
        bullets: [
          "LGA1851 Intel® Core™ Ultra 프로세서 (Series 2, 최대 65W TDP)",
          "Intel® H810 칩셋 기반 고신뢰 산업용 ATX 설계",
          "2 x 288-pin 5600MHz DDR5 U-DIMM (CUDIMM 6400MHz, 최대 96GB)",
          "-10°C ~ 60°C 동작 온도 및 1~255초 프로그래밍 워치독 타이머(WDT)",
        ],
        image: "/images/products/imba-arl-h810/IMBA-ARL-H810.png",
        imageCaption: "IMBA-ARL-H810 ATX 보드 상면 레이아웃",
      },
      {
        id: "pcie-pci",
        label: "PCIe Gen5 + 레거시 PCI",
        badge: "HYBRID EXPANSION",
        title: "최신 PCIe Gen5 x16과 2x 레거시 PCI 슬롯의 완벽한 공존",
        description:
          "1개의 PCIe Gen5 x16, 1개의 Open-end PCIe Gen4 x4, 2개의 PCIe Gen4 x1 슬롯과 함께 2개의 레거시 PCI 슬롯을 유지했습니다. 기존 설비의 PCI 모션·DIO 카드를 그대로 재활용하면서 시스템 성능만 차세대 Core™ Ultra로 업그레이드할 수 있습니다.",
        bullets: [
          "1 x PCIe Gen5 x16 + 1 x PCIe Gen4 x4 (Open-end) + 2 x PCIe Gen4 x1",
          "2 x 레거시 PCI 슬롯 기본 탑재 (기존 산업용 제어 카드 완벽 호환)",
          "4 x SATA 6Gb/s 스토리지 인터페이스",
          "6 x COM (외부 RS-232/422/485 AFC x2 + 내부 RS-232 x4) · 12-bit DIO · I²C",
        ],
        image: "/images/products/imba-arl-h810/IMBA-ARL-H810-left.png",
        imageCaption: "PCIe Gen5 x16 / Gen4 x4·x1 및 2x 레거시 PCI 하이브리드 슬롯 구성",
      },
      {
        id: "display-lan",
        label: "4K 트리플 · iDPM · Dual LAN",
        badge: "DISPLAY & NETWORK",
        title: "HDMI 2.0 · DP 1.4 · iDPM 3040 트리플 출력 및 Dual Intel® LAN",
        description:
          "후면 HDMI™ 2.0(4K@60Hz)과 DisplayPort 1.4(4K@60Hz) 외에 온보드 IEI iDPM 3040 슬롯을 제공해 eDP/LVDS/VGA 모듈을 선택 장착할 수 있습니다. 네트워크는 Intel® I219-LM GbE와 Intel® I226-V 2.5GbE 듀얼 구성을 지원합니다.",
        bullets: [
          "1 x HDMI™ 2.0 (4K@60Hz) + 1 x DP 1.4 (4K@60Hz) + 1 x iDPM 3040 (eDP/LVDS/VGA)",
          "Dual LAN: LAN1 Intel® I219-LM GbE + LAN2 Intel® I226-V 2.5GbE",
          "외부 2x USB 3.2 Gen2 (10Gb/s) + 2x USB 3.2 Gen1 (5Gb/s) + 2x USB 2.0",
          "Realtek ALC888S HD Audio (후면 잭 + 내부 아날로그 오디오 헤더)",
        ],
        image: "/images/products/imba-arl-h810/IMBA-ARL-H810-IO.png",
        imageCaption: "후면 외부 I/O (2x COM, HDMI 2.0, DP 1.4, USB 3.2, Dual LAN, 오디오)",
      },
    ],
    ioHeading: "I/O 인터페이스 및 외형 치수 (ATX 244 x 305 mm)",
    ioCards: [
      {
        title: "후면 외부 I/O 포트",
        body: "2x RS-232/422/485(AFC) · HDMI 2.0 · DP 1.4 · 2x USB 3.2 Gen2 · 2x USB 3.2 Gen1 · 2x USB 2.0 · GbE + 2.5GbE · Audio",
      },
      {
        title: "내부 확장 · 레거시 PCI",
        body: "1x PCIe Gen5 x16 · 1x PCIe Gen4 x4 · 2x PCIe Gen4 x1 · 2x PCI · 1x iDPM 3040 · 4x SATA 6Gb/s · 4x RS-232 · 4x USB 2.0 · 12-bit DIO",
      },
      {
        title: "물리 규격 및 인증",
        body: "244 mm x 305 mm (ATX) · 순중량 700 g / 총중량 1,200 g · CE / FCC / KC / RoHS",
      },
    ],
    specSections: [
      {
        id: "system",
        title: "시스템 · 프로세서 · 메모리 · 물리 사양",
        rows: [
          { label: "폼 팩터", value: "ATX 산업용 마더보드 (244 mm x 305 mm)" },
          {
            label: "지원 CPU",
            value: "LGA1851 소켓 · Intel® Core™ Ultra 프로세서 (Series 2, 최대 65W TDP)",
          },
          { label: "칩셋", value: "Intel® H810" },
          {
            label: "시스템 메모리",
            value: "2 x 288-pin 5600MHz 듀얼 채널 DDR5 U-DIMM (CUDIMM 6400MHz 지원, 최대 96GB)",
          },
          {
            label: "쿨링 / 팬 커넥터",
            value: "1 x CPU 팬 커넥터 (1x4 pin) · 1 x 시스템 팬 커넥터 (1x4 pin)",
          },
          { label: "중량 (순중량 / 총중량)", value: "700 g / 1,200 g" },
        ],
      },
      {
        id: "expansion",
        title: "확장 슬롯 · 스토리지 인터페이스",
        rows: [
          { label: "PCIe 확장", value: "1 x PCIe Gen5 x16 · 1 x PCIe Gen4 x4 (Open-end) · 2 x PCIe Gen4 x1" },
          { label: "레거시 PCI", value: "2 x PCI 슬롯" },
          { label: "SATA 스토리지", value: "4 x SATA 6Gb/s" },
        ],
      },
      {
        id: "io",
        title: "디스플레이 · 네트워크 · I/O 인터페이스",
        rows: [
          {
            label: "디스플레이 (트리플 출력)",
            value:
              "1 x HDMI™ 2.0 (4K@60Hz) · 1 x DisplayPort 1.4 (4K@60Hz) · 1 x iDPM 3040 슬롯 (IEI eDP/LVDS/VGA 모듈 전용)",
          },
          {
            label: "이더넷 (LAN)",
            value: "LAN1: Intel® I219-LM GbE · LAN2: Intel® I226-V 2.5GbE 컨트롤러",
          },
          {
            label: "오디오",
            value: "Realtek ALC888S HD Audio (후면 Line-out/Mic-in + 내부 아날로그 오디오 2x5 pin)",
          },
          {
            label: "시리얼 (COM)",
            value: "2 x 외부 RS-232/422/485 (RS-485 AFC 지원) · 4 x 내부 RS-232 (2x5 pin, P=2.54)",
          },
          {
            label: "USB 포트",
            value:
              "2 x 외부 USB 3.2 Gen2 (10Gb/s) · 2 x 외부 USB 3.2 Gen1 (5Gb/s) · 2 x 외부 USB 2.0 · 4 x 내부 USB 2.0 (2x4 pin)",
          },
          { label: "기타 I/O / WDT", value: "1 x 12-bit DIO (2x7 pin) · 1 x I²C (1x4 pin) · 워치독 타이머 (1~255초)" },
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
              "3.3V@0.64A, 5V@3.63A, 12V@6.49A, 5Vsb@0.53A (Intel® Core™ Ultra 9 285T + DDR5 4800MHz 32GB 기준)",
          },
          { label: "동작 온도 / 습도", value: "-10°C ~ 60°C / 5% ~ 95% (비응축)" },
          { label: "보관 온도", value: "-30°C ~ 70°C" },
          { label: "인증", value: "RoHS, CE / FCC / KC 산업용 규격" },
        ],
      },
    ],
    orderingItems: [
      {
        partNo: "IMBA-ARL-H810-R10",
        category: "ATX 메인보드 본품",
        desc: "LGA1851 Intel® Core™ Ultra (Series 2) 지원 ATX 마더보드, H810, DDR5, 트리플 독립 디스플레이, Dual LAN, USB 3.2, SATA 6Gb/s, HD Audio, RoHS",
      },
    ],
    integrationTitle: "레거시 PCI 설비 마이그레이션 및 4U 섀시 통합 지원",
    integrationBody:
      "아이씨테크는 기존 PCI 보드를 사용하는 반도체·자동화 설비의 세대교체를 위해 IMBA-ARL-H810 기반 4U 랙마운트 시스템 완제품 조립 및 호환성 검증을 지원합니다.",
    packingList: [
      "IMBA-ARL-H810 보드 x 1",
      "후면 I/O 실드 브라켓 x 1",
      "SATA 데이터 케이블 x 1",
      "빠른 시작 가이드 (QIG) x 1",
    ],
  },
};
