"use client";

import { useEffect, useRef, useState } from "react";
import { CheckCircle2, Cpu, ShieldCheck, Sparkles } from "lucide-react";

type RevealVariant = "fadeUp" | "backLeft" | "speedLeft";

function Reveal({
  children,
  variant = "fadeUp",
  delayMs = 0,
  className = "",
}: {
  children: React.ReactNode;
  variant?: RevealVariant;
  delayMs?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const animClass =
    variant === "backLeft"
      ? "animate-iei-back-left"
      : variant === "speedLeft"
        ? "animate-iei-speed-left"
        : "animate-iei-fade-up";

  return (
    <div
      ref={ref}
      style={visible && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
      className={`${visible ? animClass : "opacity-0"} ${className}`}
    >
      {children}
    </div>
  );
}

const INTRO_HIGHLIGHTS = [
  {
    icon: "/images/tank-xm811/icon_1.png",
    text: "13 및 14세대 Intel® Core™ 프로세서 (기존 코드명 Raptor Lake-S / Raptor Lake-S Refresh)",
  },
  {
    icon: "/images/tank-xm811/icon_6.png",
    text: "Intel® 하이브리드 기술",
  },
  {
    icon: "/images/tank-xm811/icon_3.png",
    text: "PCIe 4.0, 2.5GbE LAN 및 USB 3.2 Gen 2 지원",
  },
  {
    icon: "/images/tank-xm811/icon_4.png",
    text: "풍부한 I/O 설계를 통한 모듈형 확장",
  },
  {
    icon: "/images/tank-xm811/icon_5.png",
    text: "Intel® Distribution of OpenVINO™ 툴킷",
  },
];

const HYBRID_PILLARS = [
  {
    icon: "/images/tank-xm811/icon_6.png",
    title: "Intel® 하이브리드 기술",
  },
  {
    icon: "/images/tank-xm811/icon_7.png",
    title: "IoT 워크플로우 개선",
  },
  {
    icon: "/images/tank-xm811/icon_8.png",
    title: "소비 전력 절감",
  },
];

const OPENVINO_FEATURES = [
  {
    icon: "/images/tank-xm811/icon_9.png",
    title: "엣지 환경을 위한 고성능 AI",
  },
  {
    icon: "/images/tank-xm811/icon_10.png",
    title: "간소화 및 최적화된 딥러닝 추론",
  },
  {
    icon: "/images/tank-xm811/icon_11.png",
    title: "이기종 크로스 플랫폼 유연성",
  },
];

export default function TankXm811BrochureSection() {
  return (
    <div id="brochure" className="scroll-mt-[128px] border-t border-slate-200 bg-white md:scroll-mt-[160px]">
      {/* 1. IEI Official Overview Banner */}
      <section className="relative overflow-hidden bg-slate-950 py-16 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/images/tank-xm811/background_1.png)" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal variant="backLeft">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/15 px-3 py-1 text-xs font-bold text-sky-300">
                <Sparkles className="h-3.5 w-3.5" />
                IEI OFFICIAL TECHNICAL BROCHURE
              </span>
              <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-white/10 bg-white/5 px-5 py-3">
                <img src="/images/tank-xm811/logo_1.png" alt="Intel Core" className="h-8 object-contain" />
                <img src="/images/tank-xm811/logo_2.png" alt="OpenVINO" className="h-8 object-contain" />
                <img src="/images/tank-xm811/logo_3.png" alt="PCIe 4.0" className="h-8 object-contain" />
                <img src="/images/tank-xm811/logo_4.png" alt="2.5GbE" className="h-8 object-contain" />
              </div>
            </div>

            <h2 className="mt-5 text-2xl font-bold sm:text-3xl">
              TANK-XM811AI-RPL AIoT Developer Kit
            </h2>
            <p className="mt-1 text-base font-semibold text-sky-300 sm:text-lg">
              강력한 성능, 뛰어난 확장성, 우수한 신뢰성
            </p>
          </Reveal>

          <Reveal variant="fadeUp" delayMs={100}>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-200 sm:text-base">
              <p>
                차세대 AIoT 개발자 키트인 TANK-XM811AI-RPL AIoT Developer Kit은 13 및 14세대
                Intel® Core™ 프로세서와 Intel® R680E 칩셋을 탑재하고 있습니다. 이 프로세서는
                Intel® 7 공정 기술을 기반으로 하며, Intel® 하이브리드 기술을 통해 최대 24코어
                32스레드를 지원하여 탁월한 멀티스레드 연산 성능을 발휘합니다.
              </p>
              <p>
                TANK-XM811AI-RPL AIoT Developer Kit은 2배 향상된 대역폭을 제공하는 PCI Express
                4.0을 지원하여 초저지연과 고속 네트워크 및 데이터 전송 속도를 구현하며, 옵션으로
                Wi-Fi 6E 무선 통신을 지원합니다. 독립형 4K 듀얼 디스플레이 포트(HDMI 및 DP++),
                6개의 COM 포트, 8개의 USB 3.2 Gen 2 포트, 2개의 2.5GbE LAN 포트 및 2개의 PCIe x8
                슬롯을 포함한 풍부한 I/O 설계를 갖추고 있습니다. 또한 PoE LAN, M.2 A-Key 또는
                B-Key 등 다양한 추가 I/O 확장 카드를 유연하게 장착할 수 있어 엣지 AI 환경의 다채로운
                응용 분야에 완벽히 대응합니다.
              </p>
              <p>
                아울러 TANK-XM811AI-RPL AIoT Developer Kit에는 한층 더 향상된 GPU 연산 성능과
                속도를 제공하는 Intel® Iris® Xe 그래픽이 내장되어 있습니다. AI 성능 극대화를 위한
                Intel® Distribution of OpenVINO™ 툴킷 및 Intel® Arc™ 그래픽 카드를 기반으로
                비즈니스 자동화, 추론 연산, 데이터 분석 등 차세대 AI 애플리케이션을 최적의 환경에서
                운용할 수 있습니다.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {INTRO_HIGHLIGHTS.map((item, idx) => (
              <Reveal key={item.text} variant="fadeUp" delayMs={idx * 80}>
                <div className="flex h-full flex-col rounded-2xl border border-white/10 bg-slate-900/85 p-5 transition hover:-translate-y-1 hover:border-sky-400/50">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 p-2">
                    <img src={item.icon} alt={item.text} className="h-7 w-7 object-contain" />
                  </div>
                  <p className="mt-3 text-xs font-semibold leading-relaxed text-slate-100">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Intel Hybrid Technology */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal variant="speedLeft">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
              INTEL® HYBRID TECHNOLOGY
            </span>
            <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              Intel® 하이브리드 기술 · 지능형 워크로드 최적화
            </h3>
          </Reveal>

          <Reveal variant="fadeUp" delayMs={100}>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700 sm:text-base">
              <p>
                Intel® 하이브리드 기술은 성능 코어(P-코어)와 효율 코어(E-코어)의 두 가지 코어 유형을
                결합하여 CPU의 싱글스레드(ST) 및 멀티스레드(MT) 성능을 최적화합니다. 서로 다른 전력
                및 성능 특성을 지닌 두 종류의 코어가 작업 특성에 맞춰 유연하게 분담 처리합니다.
                이러한 아키텍처를 통해 워크플로우 효율성을 극대화하고, 전력 소모와 시스템 동작
                온도를 현저히 낮춥니다.
              </p>
              <div className="rounded-2xl border border-slate-200 bg-white p-5">
                <div className="text-sm font-bold text-slate-900">
                  IoT 워크로드를 위한 싱글스레드(ST) 및 멀티스레드(MT) 결합 성능 제공
                </div>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-700">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    P-코어는 싱글 및 가벼운 스레드 성능을 주도하여 주요 IoT 워크로드를 가속화합니다.
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
                    E-코어는 백그라운드 작업 관리, 멀티태스킹 및 고집적 처리량 시나리오에서
                    멀티스레드 성능을 강화합니다.
                  </li>
                </ul>
              </div>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {HYBRID_PILLARS.map((item, idx) => (
              <Reveal key={item.title} variant="fadeUp" delayMs={idx * 90}>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:border-blue-300">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-slate-900 p-2.5">
                    <img src={item.icon} alt={item.title} className="h-9 w-9 object-contain" />
                  </div>
                  <div className="text-base font-bold text-slate-900">{item.title}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Scalability & Flexibility */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal variant="backLeft">
                <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                  SCALABILITY &amp; FLEXIBILITY
                </span>
                <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                  확장성 및 유연성 · 옵션 I/O 모듈을 지원하는 풍부한 I/O 설계
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  더욱 폭넓은 AIoT 솔루션을 지원하기 위해 최신 TANK-XM811AI-RPL AIoT Developer
                  Kit은 8개의 USB 3.2 Gen 2 포트, 6개의 COM 포트(RS-232/422/485), 2개의 2.5GbE
                  LAN 포트를 갖추어 다채로운 센서, IP 카메라 및 주변 장치를 원활하게 통합할 수
                  있습니다. 또한 2개의 PCIe x8 슬롯을 제공하여 AI 가속 카드, PoE 카드 및 다양한
                  애드온 카드를 손쉽게 장착할 수 있습니다. 나아가 IT 전문가, 시스템 통합업체(SI) 및
                  개발자가 완벽한 AIoT 플랫폼을 구축할 수 있도록 추가 PoE LAN 포트, M.2 A-Key/B-Key
                  카드 또는 풀사이즈 mini PCIe 모듈을 추가할 수 있는 다양한 I/O 확장 모듈을
                  지원합니다.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-6">
              <Reveal variant="fadeUp" delayMs={120}>
                <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
                  <img
                    src="/images/tank-xm811/img_1_new.png"
                    alt="TANK-XM811 모듈형 I/O 확장 구조"
                    className="w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Intel Distribution of OpenVINO Toolkit */}
      <section className="relative overflow-hidden border-b border-slate-200 bg-slate-950 py-16 text-white">
        <div
          className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-20"
          style={{ backgroundImage: "url(/images/tank-xm811/background_2.png)" }}
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Reveal variant="speedLeft">
                <span className="text-xs font-bold uppercase tracking-widest text-sky-400">
                  INTEL® DISTRIBUTION OF OPENVINO™ TOOLKIT
                </span>
                <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                  기존 모델 최적화 및 필요 시 즉각적인 추론 실행
                </h3>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                  <p>
                    Intel® Distribution of OpenVINO™ 툴킷은 합성곱 신경망(CNN)을 기반으로 하며,
                    다양한 유형의 Intel® 플랫폼 전반에 걸쳐 워크로드를 확장하고 연산 성능을
                    극대화합니다.
                  </p>
                  <p>
                    Caffe, MXNet, TensorFlow 등 사전 학습된 딥러닝 모델을 최적화할 수 있습니다. 이
                    툴 스위트에는 20개 이상의 사전 검증 모델이 포함되어 있으며, 100개 이상의 공개 및
                    커스텀 모델(Caffe, MXNet, TensorFlow, ONNX, Kaldi 등 지원)을 폭넓게 지원하여
                    다양한 Intel® 실리콘 제품(CPU, GPU, FPGA, VPU) 전반에 걸쳐 손쉽게 배포할 수
                    있습니다.
                  </p>
                </div>
              </Reveal>

              <div className="mt-6 space-y-3">
                {OPENVINO_FEATURES.map((f, idx) => (
                  <Reveal key={f.title} variant="fadeUp" delayMs={idx * 80}>
                    <div className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                      <img src={f.icon} alt={f.title} className="h-8 w-8 shrink-0 object-contain" />
                      <span className="text-sm font-bold text-white">{f.title}</span>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal variant="fadeUp" delayMs={240}>
                <div className="mt-6 rounded-2xl border border-sky-400/20 bg-sky-500/10 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-sky-300">
                    <Cpu className="h-4 w-4" />
                    주요 적용 대상
                  </div>
                  <ul className="mt-2.5 grid gap-2 text-xs font-medium text-slate-200 sm:grid-cols-3 sm:text-sm">
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      컴퓨터 비전 및 딥러닝 개발자
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      데이터 사이언티스트
                    </li>
                    <li className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-sky-400" />
                      OEM, ISV 및 시스템 통합업체(SI)
                    </li>
                  </ul>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal variant="fadeUp" delayMs={140}>
                <div className="overflow-hidden rounded-3xl border border-white/15 bg-white p-5 shadow-xl">
                  <img
                    src="/images/tank-xm811/img_2.png"
                    alt="Intel Distribution of OpenVINO 툴킷"
                    className="w-full object-contain"
                  />
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500">
                    <span>OpenVINO™ 이기종 크로스 플랫폼 추론 흐름</span>
                    <img
                      src="/images/tank-xm811/logo_5.png"
                      alt="OpenVINO"
                      className="h-5 object-contain"
                    />
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Vision AI Applications (AOI + Factory Surveillance) */}
      <section className="border-b border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6">
          <Reveal variant="fadeUp">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                VISION AI APPLICATIONS
              </span>
              <h3 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                TANK-XM811AI-RPL AIoT Developer Kit을 활용한 비전 AI 응용
              </h3>
            </div>
          </Reveal>

          {/* AOI */}
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Reveal variant="backLeft">
                <h4 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  AOI(자동 광학 검사) 결함 분류
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  비전 AI는 보다 정밀하고 자동화된 지능형 방식으로 시험 생산 및 제조 공정의 흐름을
                  지원합니다. 특히 로보틱스, IP 카메라 또는 AGV 애플리케이션과 유기적으로 협업하는
                  자동 광학 검사(AOI)에 적용되어 생산 효율성, 품질 및 작업 안전성을 크게
                  향상시킵니다.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  TANK AIoT 개발자 키트는 다수의 엣지 디바이스와 연결할 수 있는 풍부한 I/O 포트를
                  제공하며, 결함 감지 성능을 극대화하기 위해 Intel® Arc™ 그래픽 카드, 고성능 GPU
                  카드 또는 PoE 카드 등의 장착 시 초고속 신호 전송 속도를 보장하는 PCIe 4.0 x8 슬롯
                  1개를 갖추고 있습니다. 결함 분류 정확도가 향상될수록 재검토 및 수리 공정에
                  소요되는 시간과 비용을 획기적으로 절감할 수 있습니다.
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-7">
              <Reveal variant="fadeUp" delayMs={100}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3">
                  <img
                    src="/images/tank-xm811/img_14-1.png"
                    alt="AOI(자동 광학 검사) 결함 분류"
                    className="w-full rounded-xl object-contain"
                  />
                </div>
              </Reveal>
            </div>
          </div>

          {/* Surveillance */}
          <div className="grid items-center gap-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-5">
              <Reveal variant="backLeft">
                <h4 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  공장 내 AI 지능형 영상 보안 및 관제 관리
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                  작업자의 안전을 지키고 생산적인 작업 환경을 유지하기 위해 공장 내 보안 관제는
                  필수적입니다. TANK-XM811AI-RPL AIoT Developer Kit은 다수의 USB 포트, COM 포트 및
                  LAN 포트를 지원하여 다채널 IP 카메라와 센서를 안정적으로 연결하도록
                  설계되었습니다. Intel® Distribution of OpenVINO™ 툴킷 및 Intel® Arc™ 그래픽
                  카드와 결합하면 강력한 AI 연산 능력과 영상 인식을 바탕으로 작업자의 위험 행동 감지,
                  제한 구역 또는 생산 라인 모니터링을 실시간으로 수행하고 즉각적인 경보와 분석 결과를
                  도출합니다. 기업은 TANK-XM811AI-RPL AIoT Developer Kit을 도입하여 현장의 안전
                  문제를 선제적으로 해결하고 빈틈없는 종합 보안 시스템을 구축할 수 있습니다.
                </p>
              </Reveal>
            </div>
            <div className="lg:order-1 lg:col-span-7">
              <Reveal variant="fadeUp" delayMs={100}>
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-3">
                  <img
                    src="/images/tank-xm811/img_15-1.png"
                    alt="공장 내 AI 지능형 영상 보안 및 관제 관리"
                    className="w-full rounded-xl object-contain"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Integrated I/O & Dimensions */}
      <section className="border-b border-slate-200 bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <Reveal variant="fadeUp">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
                INTEGRATED I/O &amp; DIMENSIONS
              </span>
              <h3 className="mt-2 text-2xl font-bold text-slate-900">
                완벽하게 통합된 I/O 인터페이스 및 외형 치수 (단위: mm)
              </h3>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <Reveal variant="fadeUp" delayMs={60}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="mb-3 inline-block rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-700">
                  전면부
                </div>
                <img
                  src="/images/tank-xm811/m-img_4.png"
                  alt="TANK-XM811 전면부"
                  className="max-h-72 w-full object-contain"
                />
              </div>
            </Reveal>

            <Reveal variant="fadeUp" delayMs={120}>
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <div className="mb-3 inline-block rounded-md bg-blue-50 px-2.5 py-1 text-xs font-bold text-blue-700">
                  후면부
                </div>
                <img
                  src="/images/tank-xm811/m-img_5.png"
                  alt="TANK-XM811 후면부"
                  className="max-h-72 w-full object-contain"
                />
              </div>
            </Reveal>
          </div>

          <Reveal variant="fadeUp" delayMs={160}>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900">외형 치수 (단위: mm)</span>
                <span className="font-mono text-xs text-slate-500">137.9 x 255.4 x 230.6 mm</span>
              </div>
              <img
                src="/images/tank-xm811/img_7.png"
                alt="TANK-XM811 외형 치수 도면"
                className="mx-auto max-h-96 w-full object-contain"
              />
            </div>
          </Reveal>

          <div className="mt-6 flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 shrink-0 text-slate-400" />
            <span>
              고지: Intel, Intel 로고, Intel Core, Intel® Arc™ Graphics 및 Myriad는 Intel
              Corporation의 상표입니다.
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
