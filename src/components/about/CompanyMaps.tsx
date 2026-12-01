"use client";

import { useState } from "react";
import {
  Check,
  Copy,
  Expand,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
  Printer,
  Train,
  X,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export default function CompanyMaps() {
  const [copied, setCopied] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const naverSearchUrl = `https://map.naver.com/p/search/${encodeURIComponent(
    "서울 구로구 디지털로30길 31 코오롱빌란트2차"
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY_INFO.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
          LOCATION &amp; NAVER MAP
        </span>
        <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
          오시는 길 (네이버 지도)
        </h2>
        <p className="mt-2 text-sm text-slate-600">
          {COMPANY_INFO.address} · 2호선 구로디지털단지역 3번 출구 도보 약 8분
        </p>
      </div>

      {/* Naver Map Card */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Top Naver Header Bar */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-emerald-50/80 px-5 py-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-emerald-600 text-xs font-extrabold text-white">
              N
            </span>
            <span className="text-sm font-bold text-slate-900">
              NAVER 지도 · (주)아이씨테크 본사
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <a
              href={COMPANY_INFO.naverMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-700"
            >
              <Navigation className="h-3.5 w-3.5" />
              네이버 지도 바로가기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={naverSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-emerald-200 bg-white px-3.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-50"
            >
              네이버 지도 길찾기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Map Image Area (Full visibility without cropping labels) */}
        <div className="relative bg-slate-50 p-3 sm:p-5">
          <div
            onClick={() => setLightboxOpen(true)}
            className="group relative mx-auto flex max-w-5xl cursor-zoom-in items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
          >
            <img
              src="/images/about/map.png"
              alt="(주)아이씨테크 본사 위치 안내 지도 - 서울 구로구 디지털로30길 31 코오롱빌란트2차"
              className="max-h-[520px] w-full object-contain transition-transform duration-300 group-hover:scale-[1.01]"
            />

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxOpen(true);
              }}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white shadow-md backdrop-blur-xs transition hover:bg-emerald-600"
            >
              <Expand className="h-3.5 w-3.5" />
              지도 확대 보기
            </button>
          </div>
        </div>

        {/* Bottom Address & Quick Actions Bar */}
        <div className="flex flex-col justify-between gap-4 border-t border-slate-200 bg-white px-5 py-5 sm:flex-row sm:items-center sm:px-6">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-600">
              <MapPin className="h-3.5 w-3.5" />
              (주)아이씨테크 본사 위치
            </div>
            <h3 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
              {COMPANY_INFO.address}
            </h3>
            <p className="mt-0.5 font-mono text-xs text-slate-500">
              {COMPANY_INFO.naverMapUrl}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyAddress}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  복사 완료
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  주소 복사
                </>
              )}
            </button>
            <a
              href={COMPANY_INFO.naverMapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-xs font-bold text-white transition hover:bg-emerald-700"
            >
              네이버 지도에서 바로 보기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <a
              href={naverSearchUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              대중교통 · 자동차 길찾기
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Contact & Access Details */}
      <div className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex items-start gap-3">
          <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-xs">
            <div className="font-bold text-slate-900">본사 주소</div>
            <div className="mt-1 leading-relaxed text-slate-600">{COMPANY_INFO.address}</div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Train className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-xs">
            <div className="font-bold text-slate-900">지하철 이용 안내</div>
            <div className="mt-1 leading-relaxed text-slate-600">
              2호선 구로디지털단지역 3번 출구 (이마트 구로점 지나 디지털로30길 방향)
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-xs">
            <div className="font-bold text-slate-900">대표전화 · 팩스</div>
            <div className="mt-1 text-slate-600">TEL: {COMPANY_INFO.phone}</div>
            <div className="flex items-center gap-1 text-slate-600">
              <Printer className="h-3 w-3" /> FAX: {COMPANY_INFO.fax}
            </div>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />
          <div className="text-xs">
            <div className="font-bold text-slate-900">대표 이메일 · 홈페이지</div>
            <div className="mt-1 text-slate-600">{COMPANY_INFO.email}</div>
            <div className="text-slate-500">{COMPANY_INFO.homepage}</div>
          </div>
        </div>
      </div>

      {/* Lightbox Zoom Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4 backdrop-blur-xs"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-h-[92vh] w-full max-w-5xl rounded-2xl bg-white p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="닫기"
              onClick={() => setLightboxOpen(false)}
              className="absolute right-3 top-3 rounded-full bg-slate-900 p-2 text-white transition hover:bg-emerald-600"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="flex max-h-[80vh] items-center justify-center overflow-hidden p-2">
              <img
                src="/images/about/map.png"
                alt="(주)아이씨테크 본사 위치 안내 지도 확대"
                className="max-h-[76vh] w-full object-contain"
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2 text-xs text-slate-600 sm:text-sm">
              <span className="font-semibold text-slate-900">{COMPANY_INFO.address}</span>
              <a
                href={COMPANY_INFO.naverMapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
              >
                네이버 지도에서 열기
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
