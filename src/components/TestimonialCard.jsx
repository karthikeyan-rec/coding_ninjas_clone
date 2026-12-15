import React from 'react';
import { Star, Quote } from 'lucide-react';

export function TestimonialCard({ testimonial }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 shadow-xs transition-all duration-200 hover:border-[#F36A21]/30 hover:shadow-lg hover:shadow-slate-900/6">
      <div className="flex items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`h-4 w-4 ${
                i < testimonial.rating
                  ? 'fill-amber-400 text-amber-400'
                  : 'fill-slate-100 text-slate-300'
              }`}
            />
          ))}
        </div>
        <Quote className="h-5 w-5 text-[#F36A21]/40 shrink-0" />
      </div>

      <p className="flex-1 text-sm leading-relaxed text-[#344054]">
        &ldquo;{testimonial.quote}&rdquo;
      </p>

      <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center gap-3">
        <div
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${testimonial.avatarBg} text-sm font-bold text-white shadow-sm`}
        >
          {testimonial.initials}
        </div>
        <div className="min-w-0">
          <p className="text-sm font-bold text-[#101828] truncate">{testimonial.name}</p>
          <p className="text-xs text-[#667085] truncate">
            {testimonial.role} · <span className="font-medium text-[#344054]">{testimonial.company}</span>
          </p>
          <p className="text-[11px] font-medium text-[#F36A21] truncate mt-0.5">
            {testimonial.program}
          </p>
        </div>
      </div>
    </article>
  );
}
