import React from 'react';
import { Search, X } from 'lucide-react';

export function SearchBar({ value, onChange, placeholder = 'Search courses, skills, or topics...', className = '' }) {
  return (
    <div className={`relative w-full ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#667085]" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="w-full rounded-xl border border-[#E5E7EB] bg-white py-2.5 pl-10 pr-10 text-sm text-[#101828] placeholder:text-[#98A2B3] shadow-xs outline-none transition-all focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#667085] hover:bg-slate-100 hover:text-[#101828]"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
