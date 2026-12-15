import React from 'react';

export function BrandLogo({ dark = false, compact = false }) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F36A21] to-[#D94E0A] shadow-md shadow-orange-500/20">
        <svg viewBox="0 0 28 28" className="h-5 w-5" fill="none" aria-hidden="true">
          <path
            d="M5.5 19.5L10.2 8.5H13.8L9.1 19.5H5.5Z"
            fill="white"
          />
          <path
            d="M14.2 19.5L18.9 8.5H22.5L17.8 19.5H14.2Z"
            fill="white"
            fillOpacity="0.92"
          />
          <circle cx="21.5" cy="20.5" r="2" fill="#FFD6B8" />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={`text-[15px] font-extrabold tracking-tight ${
              dark ? 'text-white' : 'text-[#101828]'
            }`}
          >
            coding<span className="text-[#F36A21]">ninjas</span>
            <span
              className={`ml-1.5 rounded px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider align-middle ${
                dark
                  ? 'bg-white/10 text-orange-300'
                  : 'bg-[#FFF3EC] text-[#F36A21]'
              }`}
            >
              Demo
            </span>
          </span>
          <span
            className={`text-[10px] font-medium tracking-wide mt-0.5 ${
              dark ? 'text-slate-400' : 'text-[#667085]'
            }`}
          >
            NinjaTech EdTech Clone
          </span>
        </span>
      )}
    </span>
  );
}
