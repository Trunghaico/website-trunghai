"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { Home, ChevronRight, Network, Building2, ListTree, LayoutGrid } from "lucide-react";
import { CompanySettings } from "@/types";
import {
  OrgChartData,
  ManagementModelData,
  SubsidiaryCompany,
  parseAboutSubTabs,
  parseOrgChartData,
  parseManagementModelData,
} from "@/data/orgChartData";

interface OrgChartPageClientProps {
  settings: CompanySettings;
}

function ArrowHead({
  direction,
  color = "#0f172a",
  className = "",
}: {
  direction: "down" | "up" | "left" | "right";
  color?: string;
  className?: string;
}) {
  const points =
    direction === "down"
      ? "0,0 10,0 5,9"
      : direction === "up"
      ? "5,1 10,10 0,10"
      : direction === "right"
      ? "0,0 9,5 0,10"
      : "10,0 1,5 10,10";

  return (
    <svg
      width="10"
      height="10"
      viewBox="0 0 10 10"
      className={`shrink-0 pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <polygon points={points} fill={color} />
    </svg>
  );
}

function SubsidiaryLogo({ id, label }: { id: SubsidiaryCompany["id"]; label: string }) {
  if (id === "phu-minh") {
    return (
      <div className="flex flex-col items-center justify-center mb-3">
        <svg viewBox="0 0 80 58" className="w-16 h-12" aria-hidden="true">
          <path
            d="M11 49 L35 6 C39 1 46 2 48 8 C50 14 45 20 39 20 L31 20 L25 32 L40 24 L40 31 L20 49 Z"
            fill="#ed2b38"
          />
          <circle cx="38" cy="11" r="3.5" fill="#ffffff" />
          <path
            d="M27 49 L43 22 L52 33 L59 22 L70 49 L59 49 L56 38 L50 47 L43 38 L37 49 Z"
            fill="#144296"
          />
        </svg>
        <span className="text-[11px] font-black tracking-wider text-[#144296] mt-0.5 uppercase">
          {label}
        </span>
      </div>
    );
  }

  if (id === "thanh-phat") {
    return (
      <div className="flex flex-col items-center justify-center mb-3">
        <svg viewBox="0 0 80 58" className="w-16 h-12" aria-hidden="true">
          <polygon points="40,5 12,49 19,49 40,15" fill="#ed2b38" />
          <polygon points="40,18 23,45 29,45 40,27" fill="#ed2b38" />
          <polygon points="31,33 44,33 41,38 28,38" fill="#ed2b38" />
          <polygon points="40,5 68,49 61,49 40,15" fill="#144296" />
          <polygon points="40,18 57,45 51,45 40,27" fill="#144296" />
          <polygon points="43,23 54,40 48,40 40,28" fill="#144296" />
        </svg>
        <span className="text-[10.5px] font-black tracking-wider text-[#ed2b38] mt-0.5 uppercase">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center mb-3">
      <svg viewBox="0 0 80 58" className="w-16 h-12" aria-hidden="true">
        <path d="M12 49 L38 6 L43 16 L30 37 L44 29 L41 40 L25 49 Z" fill="#ed2b38" />
        <path d="M40 6 L68 49 L56 49 L46 31 L39 49 L29 49 L44 20 Z" fill="#144296" />
      </svg>
      <span className="text-[11px] font-black tracking-wider text-[#144296] mt-0.5 uppercase">
        {label}
      </span>
    </div>
  );
}

function OrgChartCanvas({
  logoUrl,
  companyName,
  data,
}: {
  logoUrl: string;
  companyName: string;
  data: OrgChartData;
}) {
  const deptCount = Math.max(1, data.departments.length);
  const deptCenters = data.departments.map(
    (_, idx) => `${(((idx + 0.5) / deptCount) * 100).toFixed(4)}%`
  );
  const dropPositions =
    deptCount === 6
      ? ["16.6667%", "41.6667%", "83.3333%"]
      : deptCount === 1
      ? ["50%"]
      : ["25%", "50%", "75%"];

  return (
    <div className="bg-white rounded-[4px] border border-slate-200 shadow-sm p-5 sm:p-7 xl:p-9">
      {/* Top Bar: Logo + Company Name + Badge (Left) & Legend (Right) */}
      <div className="flex items-start justify-between gap-6 mb-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <div className="relative w-9 h-9 shrink-0">
              <Image src={logoUrl} alt={companyName} fill className="object-contain" />
            </div>
            <span className="text-xs sm:text-[13px] font-bold text-slate-600 uppercase tracking-wide">
              {data.companyName}
            </span>
          </div>

          <div className="flex flex-col items-start">
            <div className="bg-[#0e1b44] text-white font-black text-sm sm:text-[15px] uppercase tracking-wide px-4 py-1.5 rounded-[3px] shadow-md">
              {data.title}
            </div>
          </div>
        </div>

        {/* Connector Legend */}
        <div className="bg-slate-50/90 border border-slate-200/90 rounded-[4px] px-4 py-2.5 space-y-1.5 shrink-0">
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-800">
            <svg width="46" height="12" viewBox="0 0 46 12" aria-hidden="true">
              <polygon points="0,6 7,2 7,10" fill="#0f172a" />
              <line
                x1="7"
                y1="6"
                x2="39"
                y2="6"
                stroke="#0f172a"
                strokeWidth="1.8"
                strokeDasharray="4 3"
              />
              <polygon points="46,6 39,2 39,10" fill="#0f172a" />
            </svg>
            <span>Phối hợp</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-800">
            <svg width="46" height="12" viewBox="0 0 46 12" aria-hidden="true">
              <line x1="1" y1="6" x2="39" y2="6" stroke="#0f172a" strokeWidth="1.8" />
              <polygon points="46,6 39,2 39,10" fill="#0f172a" />
            </svg>
            <span>Chỉ đạo</span>
          </div>
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-800">
            <svg width="46" height="12" viewBox="0 0 46 12" aria-hidden="true">
              <line
                x1="1"
                y1="6"
                x2="39"
                y2="6"
                stroke="#0f172a"
                strokeWidth="1.8"
                strokeDasharray="2 3"
              />
              <polygon points="46,6 39,2 39,10" fill="#0f172a" />
            </svg>
            <span>Giám sát</span>
          </div>
        </div>
      </div>

      {/* LEVEL 1: CHỦ TỊCH HĐQT TRUNG HẢI GROUP */}
      <div className="flex justify-center">
        <div className="w-[290px] rounded-md overflow-hidden shadow-md border border-[#143b8c] transition-transform duration-200 hover:-translate-y-0.5">
          <div className="bg-[#ef2b38] text-white text-center px-4 py-2 font-extrabold text-[13px] uppercase leading-tight tracking-wide">
            {data.chairman.title}
          </div>
          <div className="bg-[#12439c] text-[#fde047] text-center px-4 py-2.5 font-extrabold text-lg tracking-tight">
            {data.chairman.name}
          </div>
        </div>
      </div>

      {/* CONNECTOR: LEVEL 1 -> LEVEL 2 */}
      <div className="relative h-9 w-full" aria-hidden="true">
        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-1 w-[2px] bg-slate-900" />
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0">
          <ArrowHead direction="down" />
        </div>

        <div
          className="absolute top-[14px] h-[2px] bg-slate-900"
          style={{ left: "11%", right: "11%" }}
        />

        <div
          className="absolute -translate-x-1/2 top-[14px] bottom-1 w-[2px] bg-slate-900"
          style={{ left: "11%" }}
        />
        <div className="absolute -translate-x-1/2 bottom-0" style={{ left: "11%" }}>
          <ArrowHead direction="down" />
        </div>

        <div
          className="absolute -translate-x-1/2 top-[14px] bottom-1 w-[2px] bg-slate-900"
          style={{ left: "89%" }}
        />
        <div className="absolute -translate-x-1/2 bottom-0" style={{ left: "89%" }}>
          <ArrowHead direction="down" />
        </div>
      </div>

      {/* LEVEL 2: VĂN PHÒNG HĐQT (22%) | PHÓ CHỦ TỊCH HĐQT (48%) | BAN KIỂM SOÁT NỘI BỘ (22%) */}
      <div className="flex items-center w-full">
        <div className="w-[22%]">
          <div className="rounded-md overflow-hidden border border-[#22d3ee] bg-[#f0fdff] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="bg-[#0ec5ea] text-white text-center font-extrabold text-xs uppercase py-2 px-3 tracking-wide">
              {data.boardOffice.title}
            </div>
            <div className="py-3 px-3 text-center space-y-1.5">
              {data.boardOffice.members.map((m, i) => (
                <div key={`${m.name}-${i}`}>
                  <div className="text-[13px] font-bold text-slate-900 leading-snug">{m.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-[4%]" />

        <div className="w-[48%]">
          <div className="rounded-md overflow-hidden border border-[#fca5a5] bg-[#fff0f1] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="bg-[#ef2b38] text-white text-center font-extrabold text-xs uppercase py-2 px-4 tracking-wide">
              {data.viceChairmen.title}
            </div>
            <div
              className="grid divide-x divide-rose-200 py-3 px-2"
              style={{
                gridTemplateColumns: `repeat(${Math.max(1, data.viceChairmen.members.length)}, minmax(0, 1fr))`,
              }}
            >
              {data.viceChairmen.members.map((m, i) => (
                <div key={`${m.name}-${i}`} className="px-3 text-center">
                  <div className="text-[13px] font-bold text-slate-900 leading-snug">{m.name}</div>
                  <div className="text-[11px] text-slate-600 mt-1 leading-snug">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-[4%] flex items-center" aria-hidden="true">
          <div className="w-full border-t-[2px] border-dotted border-slate-900" />
        </div>

        <div className="w-[22%]">
          <div className="rounded-md overflow-hidden border border-[#22d3ee] bg-[#f0fdff] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="bg-[#0ec5ea] text-white text-center font-extrabold text-xs uppercase py-2 px-3 tracking-wide">
              {data.supervisoryBoard.title}
            </div>
            <div className="py-3 px-3 text-center space-y-1.5">
              {data.supervisoryBoard.members.map((m, i) => (
                <div key={`${m.name}-${i}`}>
                  <div className="text-[13px] font-bold text-slate-900 leading-snug">{m.name}</div>
                  <div className="text-[11px] text-slate-500 mt-0.5">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CONNECTOR: LEVEL 2 -> COORDINATION FRAME */}
      <div className="relative h-9 w-full" aria-hidden="true">
        <div
          className="absolute -translate-x-1/2 top-0.5 bottom-0.5 border-l-[2px] border-dashed border-slate-900"
          style={{ left: "11%" }}
        />
        <div className="absolute -translate-x-1/2 top-0" style={{ left: "11%" }}>
          <ArrowHead direction="up" />
        </div>
        <div className="absolute -translate-x-1/2 bottom-0" style={{ left: "11%" }}>
          <ArrowHead direction="down" />
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-slate-900" />

        <div
          className="absolute -translate-x-1/2 top-0 bottom-1 border-l-[2px] border-dotted border-slate-900"
          style={{ left: "89%" }}
        />
        <div className="absolute -translate-x-1/2 bottom-0" style={{ left: "89%" }}>
          <ArrowHead direction="down" />
        </div>
      </div>

      {/* COORDINATION OUTER DASHED FRAME */}
      <div className="relative border-[2px] border-dashed border-slate-900 rounded-[20px] px-4 xl:px-6 pt-9 pb-5">
        <div
          className="absolute left-1/2 -translate-x-1/2 top-0 h-[16px] w-[2px] bg-slate-900"
          aria-hidden="true"
        />
        <div className="absolute left-1/2 -translate-x-1/2 top-[11px]" aria-hidden="true">
          <ArrowHead direction="down" />
        </div>

        {/* INNER SOLID MANAGEMENT FRAME */}
        <div className="relative border-[1.8px] border-slate-900 rounded-xl px-3 xl:px-4 pt-12 pb-5 mt-5 bg-white">
          <div className="absolute -top-7 left-1/2 -translate-x-1/2 z-10 w-[245px]">
            <div className="bg-[#28b7f5] border border-[#0284c7] rounded-md shadow-md py-2 px-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
              <div className="text-[11px] font-bold text-white uppercase tracking-wider">
                {data.generalDirector.title}
              </div>
              <div className="text-[15px] font-extrabold text-slate-900 mt-0.5">
                {data.generalDirector.name}
              </div>
            </div>
          </div>

          <div className="relative h-6 w-full" aria-hidden="true">
            <div className="mx-auto w-[2px] h-5 bg-slate-900" />
            <div className="absolute left-1/2 -translate-x-1/2 bottom-0">
              <ArrowHead direction="down" />
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-[310px] bg-[#7dd3fc] border border-[#0284c7] rounded-md shadow-sm py-2.5 px-4 text-center transition-transform duration-200 hover:-translate-y-0.5">
              <div className="text-xs font-extrabold text-slate-900 uppercase tracking-wide">
                {data.deputyGeneralDirectors.title}
              </div>
              <div className="text-[13px] font-bold text-slate-800 mt-0.5">
                {data.deputyGeneralDirectors.names}
              </div>
            </div>
          </div>

          <div className="relative h-8 w-full" aria-hidden="true">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[14px] w-[2px] bg-slate-900" />
            {deptCount > 1 && (
              <div
                className="absolute top-[14px] h-[2px] bg-slate-900"
                style={{ left: deptCenters[0], right: deptCenters[0] }}
              />
            )}
            {deptCenters.map((pos, idx) => (
              <div key={`${pos}-${idx}`}>
                <div
                  className="absolute -translate-x-1/2 top-[14px] bottom-1 w-[2px] bg-slate-900"
                  style={{ left: pos }}
                />
                <div className="absolute -translate-x-1/2 bottom-0" style={{ left: pos }}>
                  <ArrowHead direction="down" />
                </div>
              </div>
            ))}
          </div>

          {/* BAN CHỨC NĂNG */}
          <div className="flex items-stretch w-full">
            {data.departments.map((dept) => (
              <div
                key={dept.id}
                style={{ width: `${100 / deptCount}%` }}
                className="px-1.5 flex"
              >
                <div className="w-full rounded-md border border-[#facc15] bg-[#fffef8] shadow-sm overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-amber-400">
                  <div className="bg-[#fcd34d] py-2 px-2 text-center font-extrabold text-[11px] text-slate-900 uppercase leading-tight border-b border-amber-400/50 min-h-[40px] flex items-center justify-center">
                    {dept.name}
                  </div>
                  <div className="p-2.5 flex-1 flex flex-col justify-center space-y-2 text-center">
                    {dept.members.map((member, mIdx) => (
                      <div key={`${dept.id}-${member.name}-${mIdx}`}>
                        <div className="text-[12px] font-bold text-slate-900 leading-tight">
                          {member.name}
                        </div>
                        <div className="text-[10.5px] text-slate-500 leading-tight mt-0.5">
                          {member.role}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative h-4 w-full" aria-hidden="true">
            {deptCenters.map((pos, idx) => (
              <div
                key={`stub-${pos}-${idx}`}
                className="absolute -translate-x-1/2 top-0 bottom-0 border-l-[2px] border-dotted border-slate-900"
                style={{ left: pos }}
              />
            ))}
            {deptCount > 1 && (
              <div
                className="absolute bottom-0 border-t-[2px] border-dotted border-slate-900"
                style={{ left: deptCenters[0], right: deptCenters[0] }}
              />
            )}
          </div>
        </div>

        <div className="relative h-8 w-full px-3 xl:px-4" aria-hidden="true">
          <div className="relative w-full h-full">
            {dropPositions.map((pos) => (
              <div key={`drop-${pos}`}>
                <div
                  className="absolute -translate-x-1/2 top-0 bottom-1 border-l-[2px] border-dotted border-slate-900"
                  style={{ left: pos }}
                />
                <div className="absolute -translate-x-1/2 bottom-0" style={{ left: pos }}>
                  <ArrowHead direction="down" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative flex items-center justify-center mt-1">
          <div
            className="hidden sm:flex items-center flex-1 -ml-4 xl:-ml-6 mr-2"
            aria-hidden="true"
          >
            <div className="w-full h-[2px] bg-slate-900" />
            <ArrowHead direction="right" className="-ml-1" />
          </div>

          <div className="bg-[#fde047] border-[1.6px] border-slate-900 rounded-md px-8 py-3 shadow-sm text-center font-extrabold text-xs sm:text-sm text-slate-900 uppercase tracking-wide shrink-0 transition-transform duration-200 hover:-translate-y-0.5">
            {data.memberUnitsTitle}
          </div>

          <div
            className="hidden sm:flex items-center flex-1 -mr-4 xl:-mr-6 ml-2"
            aria-hidden="true"
          >
            <ArrowHead direction="left" className="-mr-1" />
            <div className="w-full h-[2px] bg-slate-900" />
          </div>
        </div>
      </div>
    </div>
  );
}

function MobileOrgHierarchy({ data }: { data: OrgChartData }) {
  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-[4px] p-3.5 flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-700">
        <div className="flex items-center gap-2">
          <span className="w-6 border-t-2 border-dashed border-slate-900 inline-block" />
          <span>Phối hợp</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 border-t-2 border-solid border-slate-900 inline-block" />
          <span>Chỉ đạo</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-6 border-t-2 border-dotted border-slate-900 inline-block" />
          <span>Giám sát</span>
        </div>
      </div>

      <div className="rounded-md overflow-hidden shadow-md border border-[#143b8c] max-w-md mx-auto">
        <div className="bg-[#ef2b38] text-white text-center px-4 py-2 font-extrabold text-xs uppercase tracking-wide">
          {data.chairman.title}
        </div>
        <div className="bg-[#12439c] text-[#fde047] text-center px-4 py-3 font-extrabold text-lg">
          {data.chairman.name}
        </div>
      </div>

      <div className="space-y-3">
        <div className="rounded-md overflow-hidden border border-[#fca5a5] bg-[#fff0f1] shadow-sm">
          <div className="bg-[#ef2b38] text-white text-center font-extrabold text-xs uppercase py-2 px-4">
            {data.viceChairmen.title}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-rose-200">
            {data.viceChairmen.members.map((m, i) => (
              <div key={`${m.name}-${i}`} className="p-3 text-center">
                <div className="text-sm font-bold text-slate-900">{m.name}</div>
                <div className="text-xs text-slate-600 mt-0.5">{m.role}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="rounded-md overflow-hidden border border-[#22d3ee] bg-[#f0fdff] shadow-sm">
            <div className="bg-[#0ec5ea] text-white text-center font-extrabold text-xs uppercase py-2 px-3">
              {data.boardOffice.title}
            </div>
            <div className="p-3 text-center space-y-1.5">
              {data.boardOffice.members.map((m, i) => (
                <div key={`${m.name}-${i}`}>
                  <div className="text-sm font-bold text-slate-900">{m.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{m.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-md overflow-hidden border border-[#22d3ee] bg-[#f0fdff] shadow-sm">
            <div className="bg-[#0ec5ea] text-white text-center font-extrabold text-xs uppercase py-2 px-3">
              {data.supervisoryBoard.title}
            </div>
            <div className="p-3 text-center space-y-1.5">
              {data.supervisoryBoard.members.map((m, i) => (
                <div key={`${m.name}-${i}`}>
                  <div className="text-sm font-bold text-slate-900">{m.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{m.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-2 border-slate-800 rounded-xl p-4 bg-white space-y-3">
        <div className="bg-[#28b7f5] border border-[#0284c7] rounded-md shadow py-2.5 px-4 text-center">
          <div className="text-[11px] font-bold text-white uppercase tracking-wider">
            {data.generalDirector.title}
          </div>
          <div className="text-base font-extrabold text-slate-900 mt-0.5">
            {data.generalDirector.name}
          </div>
        </div>

        <div className="bg-[#7dd3fc] border border-[#0284c7] rounded-md shadow-sm py-2.5 px-4 text-center">
          <div className="text-xs font-extrabold text-slate-900 uppercase">
            {data.deputyGeneralDirectors.title}
          </div>
          <div className="text-sm font-bold text-slate-800 mt-0.5">
            {data.deputyGeneralDirectors.names}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          {data.departments.map((dept) => (
            <div
              key={dept.id}
              className="rounded-md border border-[#facc15] bg-[#fffef8] shadow-sm overflow-hidden"
            >
              <div className="bg-[#fcd34d] py-2 px-3 text-center font-extrabold text-xs text-slate-900 uppercase border-b border-amber-400/50">
                {dept.name}
              </div>
              <div className="p-3 space-y-2 text-center">
                {dept.members.map((member, mIdx) => (
                  <div key={`${dept.id}-${member.name}-${mIdx}`}>
                    <div className="text-sm font-bold text-slate-900">{member.name}</div>
                    <div className="text-xs text-slate-500">{member.role}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-[#fde047] border-[1.6px] border-slate-900 rounded-md px-5 py-3 shadow-sm text-center font-extrabold text-xs sm:text-sm text-slate-900 uppercase tracking-wide">
        {data.memberUnitsTitle}
      </div>
    </div>
  );
}

function ManagementModelCanvas({
  logoUrl,
  companyName,
  modelData,
}: {
  logoUrl: string;
  companyName: string;
  modelData: ManagementModelData;
}) {
  const subCount = Math.max(1, modelData.subsidiaries.length);
  const subCenters = modelData.subsidiaries.map(
    (_, idx) => `${(((idx + 0.5) / subCount) * 100).toFixed(4)}%`
  );

  return (
    <div className="bg-white rounded-[4px] border border-slate-200 shadow-sm p-6 sm:p-10 lg:p-12 relative overflow-hidden">
      {/* Subtle Background Watermark Logo */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.045]"
        aria-hidden="true"
      >
        <div className="relative w-80 h-80 sm:w-[420px] sm:h-[420px]">
          <Image src={logoUrl} alt="" fill className="object-contain grayscale" />
        </div>
      </div>

      <div className="relative z-10">
        {/* TOP PARENT GROUP BOX */}
        <div className="flex justify-center">
          <div className="rounded-xl border-[1.8px] border-[#1a224d] bg-white px-6 sm:px-9 py-4 shadow-sm flex items-center gap-4 sm:gap-5 transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
            <div className="relative w-14 h-12 sm:w-16 sm:h-14 shrink-0">
              <Image src={logoUrl} alt={companyName} fill className="object-contain" />
            </div>
            <div className="text-left">
              <h2 className="text-lg sm:text-2xl font-black text-[#141e46] tracking-wide uppercase leading-tight">
                {modelData.parentGroup.name}
              </h2>
              <p className="text-xs sm:text-[15px] font-medium text-[#dc2626] mt-0.5">
                {modelData.parentGroup.leader}
              </p>
            </div>
          </div>
        </div>

        {/* DESKTOP TREE CONNECTOR */}
        <div className="hidden lg:block relative h-16 w-full" aria-hidden="true">
          {subCount === 1 ? (
            <>
              <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-1.5 w-[2px] bg-[#1a224d]" />
              <div className="absolute left-1/2 -translate-x-1/2 bottom-0">
                <ArrowHead direction="down" color="#1a224d" />
              </div>
            </>
          ) : (
            <>
              <div className="absolute left-1/2 -translate-x-1/2 top-0 h-[28px] w-[2px] bg-[#1a224d]" />
              <div
                className="absolute top-[28px] h-[2px] bg-[#1a224d]"
                style={{ left: subCenters[0], right: subCenters[0] }}
              />
              {subCenters.map((pos, idx) => (
                <div key={`sub-arrow-${pos}-${idx}`}>
                  <div
                    className="absolute -translate-x-1/2 top-[28px] bottom-1.5 w-[2px] bg-[#1a224d]"
                    style={{ left: pos }}
                  />
                  <div className="absolute -translate-x-1/2 bottom-0" style={{ left: pos }}>
                    <ArrowHead direction="down" color="#1a224d" />
                  </div>
                </div>
              ))}
            </>
          )}
        </div>

        {/* MOBILE VERTICAL CONNECTOR */}
        <div className="flex lg:hidden justify-center py-3" aria-hidden="true">
          <div className="flex flex-col items-center">
            <div className="w-[2px] h-7 bg-[#1a224d]" />
            <ArrowHead direction="down" color="#1a224d" />
          </div>
        </div>

        {/* SUBSIDIARY COMPANY CARDS */}
        <div className="flex flex-col lg:flex-row items-stretch w-full gap-4 lg:gap-0">
          {modelData.subsidiaries.map((company, idx) => (
            <div
              key={`${company.id}-${idx}`}
              style={{ width: undefined }}
              className={`w-full lg:px-3 flex ${
                subCount === 3
                  ? "lg:w-1/3"
                  : subCount === 2
                  ? "lg:w-1/2"
                  : subCount === 4
                  ? "lg:w-1/4"
                  : "lg:flex-1"
              }`}
            >
              <div className="w-full rounded-xl border-[1.8px] border-[#1a224d] bg-white/95 px-5 py-7 sm:px-7 sm:py-8 shadow-sm flex flex-col items-center text-center transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
                <SubsidiaryLogo id={company.id} label={company.logoLabel} />

                <h3 className="text-sm sm:text-[15px] font-black text-[#141e46] uppercase leading-snug tracking-wide lg:min-h-[60px] flex items-center justify-center max-w-[280px]">
                  {company.name}
                </h3>

                <div className="mt-4 space-y-1.5 text-xs sm:text-[13.5px] text-slate-800">
                  {company.leaders.map((leader, lIdx) => (
                    <div key={`${company.id}-${leader.name}-${lIdx}`}>
                      <strong className="font-bold text-slate-900">{leader.name}</strong>
                      <span className="text-slate-600"> - {leader.role}</span>
                    </div>
                  ))}
                </div>

                <p className="mt-4 pt-1 text-xs sm:text-[13px] text-slate-500 leading-relaxed max-w-[290px]">
                  <span>Lĩnh vực hoạt động: </span>
                  <em className="italic text-slate-600">{company.businessField}</em>
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function OrgChartPageClient({ settings }: OrgChartPageClientProps) {
  const [activeTab, setActiveTab] = useState<"org-chart" | "management-model">("org-chart");
  const [mobileMode, setMobileMode] = useState<"cards" | "diagram">("cards");

  const subTabsConfig = useMemo(
    () => parseAboutSubTabs(settings.aboutSubTabsJson),
    [settings.aboutSubTabsJson]
  );
  const currentOrgChart = useMemo(
    () => parseOrgChartData(settings.orgChartJson),
    [settings.orgChartJson]
  );
  const currentModelData = useMemo(
    () => parseManagementModelData(settings.managementModelJson),
    [settings.managementModelJson]
  );

  const logoUrl = settings.headerLogoUrl || "/logo.png";
  const companyName = settings.name || currentOrgChart.companyName;

  const isOrgChart = activeTab === "org-chart";

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 pt-28 sm:pt-32 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="mb-6">
          <ol className="flex items-center flex-wrap gap-1.5 text-xs text-slate-500 font-medium">
            <li className="flex items-center gap-1.5">
              <Link
                href="/"
                className="flex items-center gap-1 text-slate-600 hover:text-[#3e4095] transition-colors"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Trang chủ</span>
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <li>
              <Link href="/gioi-thieu" className="text-slate-600 hover:text-[#3e4095] transition-colors">
                Giới thiệu
              </Link>
            </li>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            <li className="text-[#3e4095] font-semibold">
              {isOrgChart ? subTabsConfig.orgChartTabLabel : subTabsConfig.managementModelTabLabel}
            </li>
          </ol>
        </nav>

        {/* Page Title Header + 2 Tabs */}
        <div className="pb-6 border-b border-slate-200 mb-8 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-[3px] bg-blue-50 border border-blue-200/80 text-[#3e4095] text-xs font-bold uppercase tracking-wider mb-2.5">
              <Network className="w-3.5 h-3.5" />
              <span>{subTabsConfig.badgeText}</span>
            </div>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 tracking-tight uppercase">
              {isOrgChart ? subTabsConfig.orgChartHeading : subTabsConfig.managementModelHeading}
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 max-w-2xl">
              {isOrgChart ? (
                <>
                  {subTabsConfig.orgChartSubtitle}{" "}
                  <strong className="text-slate-800">{companyName}</strong>.
                </>
              ) : (
                subTabsConfig.managementModelSubtitle
              )}
            </p>
          </div>

          {/* Interactive 2-Tab Switcher */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setActiveTab("org-chart")}
              className={`px-4 py-2.5 rounded-[3px] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                isOrgChart
                  ? "bg-[#3e4095] text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-[#3e4095]/50 hover:text-[#3e4095]"
              }`}
            >
              <Network className="w-3.5 h-3.5" />
              <span>{subTabsConfig.orgChartTabLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("management-model")}
              className={`px-4 py-2.5 rounded-[3px] text-xs font-bold uppercase tracking-wider transition-all flex items-center gap-1.5 cursor-pointer ${
                !isOrgChart
                  ? "bg-[#3e4095] text-white shadow-sm"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-[#3e4095]/50 hover:text-[#3e4095]"
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>{subTabsConfig.managementModelTabLabel}</span>
            </button>
          </div>
        </div>

        {/* Active Tab Content */}
        {isOrgChart ? (
          <>
            <div className="flex lg:hidden items-center justify-between gap-2 mb-4 bg-white border border-slate-200 rounded-[4px] p-1.5">
              <button
                type="button"
                onClick={() => setMobileMode("cards")}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-[3px] text-xs font-bold transition-colors ${
                  mobileMode === "cards"
                    ? "bg-[#3e4095] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Xem theo thẻ (Dễ đọc)</span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMode("diagram")}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-[3px] text-xs font-bold transition-colors ${
                  mobileMode === "diagram"
                    ? "bg-[#3e4095] text-white"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <ListTree className="w-3.5 h-3.5" />
                <span>Xem sơ đồ cây</span>
              </button>
            </div>

            <div className="hidden lg:block">
              <OrgChartCanvas logoUrl={logoUrl} companyName={companyName} data={currentOrgChart} />
            </div>

            <div className="lg:hidden">
              {mobileMode === "cards" ? (
                <MobileOrgHierarchy data={currentOrgChart} />
              ) : (
                <div className="overflow-x-auto pb-3 -mx-2 px-2">
                  <div className="min-w-[1060px]">
                    <OrgChartCanvas
                      logoUrl={logoUrl}
                      companyName={companyName}
                      data={currentOrgChart}
                    />
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <ManagementModelCanvas
            logoUrl={logoUrl}
            companyName={companyName}
            modelData={currentModelData}
          />
        )}
      </div>
    </div>
  );
}
