"use client";

import { useState } from "react";
import { Layers } from "lucide-react";

const EXPANSION_VIEWS = [
  {
    id: "default",
    label: "결합 구조 (Slot 1~6)",
    src: "/images/products/tank-xm81-expansion/XM81-default.png",
    caption: "본체와 TXC-XM81 확장 섀시(eChassis) · 백플레인(eBP) 결합 구조",
  },
  {
    id: "3s",
    label: "TXC-XM81-3S (3슬롯)",
    src: "/images/products/tank-xm81-expansion/XM81-3S.png",
    caption: "TXC-XM81-3S 3슬롯 확장 섀시 결합 구성 (3SB / 3SC)",
  },
  {
    id: "4s",
    label: "TXC-XM81-4S (4슬롯)",
    src: "/images/products/tank-xm81-expansion/XM81-4S.png",
    caption: "TXC-XM81-4S 4슬롯 확장 섀시 결합 구성 (4SD / 4SE / 4SF)",
  },
  {
    id: "g1",
    label: "TXC-XM81-G1 (GPU 확장)",
    src: "/images/products/tank-xm81-expansion/XM81-G1.png",
    caption: "TXC-XM81-G1 GPU 가속 카드 대응 확장 섀시 결합 구성 (G1G)",
  },
  {
    id: "g2",
    label: "TXC-XM81-G2 (고출력 GPU)",
    src: "/images/products/tank-xm81-expansion/XM81-G2.png",
    caption: "TXC-XM81-G2 최대 6슬롯 GPU · 다중 카드 확장 섀시 결합 구성",
  },
];

const EXPANSION_COLUMNS = [
  "TXC-XM81-3SB",
  "TXC-XM81-3SC",
  "TXC-XM81-4SD",
  "TXC-XM81-4SE",
  "TXC-XM81-4SF",
  "TXC-XM81-G1G",
  "TXC-XM81-G2",
];

const EXPANSION_ROWS: { label: string; values: string[] }[] = [
  {
    label: "eChassis",
    values: [
      "TXC-XM81-3S",
      "TXC-XM81-3S",
      "TXC-XM81-4S",
      "TXC-XM81-4S",
      "TXC-XM81-4S",
      "TXC-XM81-G1",
      "TXC-XM81-G2",
    ],
  },
  {
    label: "eBP",
    values: [
      "TXCBP-XM81-2A",
      "TXCBP-XM81-2B",
      "TXCBP-XM81-4A",
      "TXCBP-XM81-4B",
      "TXCBP-XM81-4C",
      "TXCBP-XM81-4A",
      "TXCBP-XM81-G2",
    ],
  },
  {
    label: "Slot 1",
    values: [
      "PCIe x16",
      "PCIe x16 (x8 signal)",
      "PCIe x16",
      "PCIe x16 (x8 signal)",
      "PCIe x16",
      "PCIe x16",
      "PCIe x16 (x8 signal)",
    ],
  },
  {
    label: "Slot 2",
    values: ["-", "-", "PCIe x1", "PCIe x4", "PCIe x4", "PCIe x1", "-"],
  },
  {
    label: "Slot 3",
    values: [
      "PCIe x4",
      "PCIe x16 (x8 signal)",
      "PCIe x4",
      "PCIe x16 (x8 signal)",
      "PCI",
      "PCIe x4",
      "PCIe x16 (x8 signal)",
    ],
  },
  {
    label: "Slot 4",
    values: ["-", "-", "PCIe x4", "PCIe x4", "PCI", "-", "-"],
  },
  {
    label: "Slot 5",
    values: ["-", "-", "-", "-", "-", "-", "PCIe x4"],
  },
  {
    label: "Slot 6",
    values: ["-", "-", "-", "-", "-", "-", "PCIe x4"],
  },
];

export default function TankXm81ExpansionSection({
  modelCode = "TANK-XM81 시리즈",
}: {
  modelCode?: string;
}) {
  const [activeViewId, setActiveViewId] = useState<string>("default");
  const currentView =
    EXPANSION_VIEWS.find((v) => v.id === activeViewId) || EXPANSION_VIEWS[0];

  return (
    <section
      id="flexible-expansion"
      className="scroll-mt-[128px] border-b border-slate-200 bg-slate-50 py-16 md:scroll-mt-[160px]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-blue-600">
              <Layers className="h-3.5 w-3.5" />
              FLEXIBLE EXPANSION VIA PCIE/PCI SLOT
            </span>
            <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
              확장 섀시(TXC-XM81) 결합을 통한 유연한 PCIe/PCI 확장
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
              {modelCode}는 성능 업그레이드와 현장 확장성을 위해 eChassis(TXC-XM81 시리즈) 및
              eBP(TXCBP-XM81) 모듈을 결합하여 최대 7가지 시스템 확장 구성을 지원합니다. 프레임
              그래버, 모션 제어 카드, I/O 카드 및 머신러닝·AI용 GPU 가속 카드까지 유연하게 장착할 수
              있습니다.
            </p>
          </div>
        </div>

        {/* Interactive Chassis Combination Viewer */}
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap justify-center gap-2">
            {EXPANSION_VIEWS.map((view) => {
              const active = view.id === activeViewId;
              return (
                <button
                  key={view.id}
                  type="button"
                  onClick={() => setActiveViewId(view.id)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-slate-900 text-white shadow-sm"
                      : "border border-slate-200 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50"
                  }`}
                >
                  {view.label}
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex max-h-[460px] items-center justify-center overflow-hidden rounded-2xl bg-slate-50/70 p-4">
            <img
              src={currentView.src}
              alt={currentView.caption}
              className="max-h-[420px] w-full object-contain"
            />
          </div>
          <p className="mt-3 text-center text-xs font-medium text-slate-500">
            {currentView.caption}
          </p>
        </div>

        {/* 7-Config eChassis / eBP Slot Matrix Table */}
        <div className="mt-8">
          <div className="mb-3 flex items-center justify-between">
            <h3 className="text-base font-bold text-slate-900 sm:text-lg">
              확장 섀시(eChassis) · 백플레인(eBP) 모델별 슬롯 구성표
            </h3>
            <span className="text-xs font-medium text-slate-500">
              좌우 스크롤 가능 (7종 구성)
            </span>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full min-w-[820px] text-center text-xs sm:text-sm">
              <thead className="border-b border-slate-200 bg-slate-900 text-white">
                <tr>
                  <th className="sticky left-0 z-10 bg-slate-900 px-4 py-3.5 text-left font-semibold">
                    구분
                  </th>
                  {EXPANSION_COLUMNS.map((col) => (
                    <th key={col} className="px-3 py-3.5 font-mono text-xs font-bold">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {EXPANSION_ROWS.map((row) => (
                  <tr key={row.label} className="hover:bg-slate-50">
                    <td className="sticky left-0 z-10 bg-slate-50 px-4 py-3 text-left font-bold text-slate-800">
                      {row.label}
                    </td>
                    {row.values.map((val, idx) => (
                      <td
                        key={`${row.label}-${idx}`}
                        className={`px-3 py-3 ${
                          val === "-"
                            ? "text-slate-400"
                            : row.label === "eChassis" || row.label === "eBP"
                              ? "font-mono text-xs font-semibold text-blue-700"
                              : "font-medium text-slate-800"
                        }`}
                      >
                        {val}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
