import React from 'react';

export function CategoryTabs({ categories, activeCategory, onChange, className = '' }) {
  return (
    <div
      className={`flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 ${className}`}
      role="tablist"
      aria-label="Course categories"
    >
      {categories.map((cat) => {
        const active = activeCategory === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(cat.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-200 ${
              active
                ? 'bg-[#101828] text-white shadow-md shadow-slate-900/15'
                : 'border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#F36A21]/50 hover:text-[#F36A21]'
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
