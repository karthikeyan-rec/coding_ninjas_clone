import React from 'react';
import {
  Code2,
  BarChart3,
  BrainCircuit,
  Sparkles,
  Terminal,
  Layers,
  Binary,
  PieChart,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';

const ICON_MAP = {
  Code2,
  BarChart3,
  BrainCircuit,
  Sparkles,
  Terminal,
  Layers,
  Binary,
  PieChart,
  GraduationCap,
  ShieldCheck,
};

const THEME_MAP = {
  orange: {
    bg: 'from-[#101828] via-[#1C2742] to-[#9A3412]',
    accent: 'bg-orange-500/20 text-orange-200 border-orange-400/25',
    orb: 'bg-orange-500/35',
    code: '<App ai={true} />',
  },
  blue: {
    bg: 'from-[#0F172A] via-[#1E3A5F] to-[#1D4ED8]',
    accent: 'bg-sky-400/20 text-sky-100 border-sky-300/25',
    orb: 'bg-sky-400/35',
    code: 'SELECT * FROM kpis;',
  },
  purple: {
    bg: 'from-[#111827] via-[#2E1065] to-[#6D28D9]',
    accent: 'bg-violet-400/20 text-violet-100 border-violet-300/25',
    orb: 'bg-violet-500/35',
    code: 'model.fit(X_train)',
  },
  emerald: {
    bg: 'from-[#0B1F1C] via-[#064E3B] to-[#0D9488]',
    accent: 'bg-emerald-400/20 text-emerald-100 border-emerald-300/25',
    orb: 'bg-emerald-400/30',
    code: 'agent.run(tools)',
  },
  slate: {
    bg: 'from-[#0F172A] via-[#1E293B] to-[#334155]',
    accent: 'bg-orange-400/20 text-orange-100 border-orange-300/25',
    orb: 'bg-orange-500/25',
    code: 'deploy --prod',
  },
  indigo: {
    bg: 'from-[#0F172A] via-[#1E1B4B] to-[#4338CA]',
    accent: 'bg-indigo-300/20 text-indigo-100 border-indigo-200/25',
    orb: 'bg-indigo-400/30',
    code: 'npm run build',
  },
  amber: {
    bg: 'from-[#18181B] via-[#451A03] to-[#D97706]',
    accent: 'bg-amber-300/20 text-amber-100 border-amber-200/25',
    orb: 'bg-amber-400/30',
    code: 'O(n log n) DP',
  },
  cyan: {
    bg: 'from-[#0F172A] via-[#164E63] to-[#0284C7]',
    accent: 'bg-cyan-300/20 text-cyan-100 border-cyan-200/25',
    orb: 'bg-cyan-400/30',
    code: 'BI.refresh()',
  },
  rose: {
    bg: 'from-[#1F1222] via-[#881337] to-[#EA580C]',
    accent: 'bg-rose-300/20 text-rose-100 border-rose-200/25',
    orb: 'bg-rose-400/30',
    code: 'git push origin',
  },
  teal: {
    bg: 'from-[#042F2E] via-[#115E59] to-[#0F172A]',
    accent: 'bg-teal-300/20 text-teal-100 border-teal-200/25',
    orb: 'bg-teal-400/30',
    code: 'OWASP Audit OK',
  },
};

export function CourseThumbnail({ theme = 'orange', iconName = 'Code2', categoryLabel, badge, className = 'h-44' }) {
  const palette = THEME_MAP[theme] || THEME_MAP.orange;
  const Icon = ICON_MAP[iconName] || Code2;

  return (
    <div
      className={`relative w-full overflow-hidden bg-gradient-to-br ${palette.bg} ${className} select-none`}
    >
      {/* Decorative dot grid & ambient glow */}
      <div className="absolute inset-0 bg-dot-grid-dark opacity-45" />
      <div
        className={`absolute -right-8 -top-8 h-32 w-32 rounded-full blur-2xl ${palette.orb}`}
      />
      <div className="absolute -bottom-10 left-8 h-24 w-24 rounded-full bg-white/10 blur-2xl" />

      {/* Top row */}
      <div className="relative z-10 flex items-start justify-between p-4">
        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-sm ${palette.accent}`}
        >
          {categoryLabel}
        </span>
        {badge && (
          <span className="rounded-full bg-white/95 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#101828] shadow-sm">
            {badge}
          </span>
        )}
      </div>

      {/* Center stylized code card + icon */}
      <div className="relative z-10 mt-3 flex items-end justify-between px-4 pb-4">
        <div className="rounded-xl border border-white/15 bg-black/25 px-3 py-2 backdrop-blur-md">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-rose-400" />
            <span className="h-1.5 w-1.5 rounded-full bg-amber-300" />
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </div>
          <code className="block font-mono text-[11px] font-medium text-white/90">
            {palette.code}
          </code>
        </div>
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/20 bg-white/15 text-white shadow-lg backdrop-blur-md">
          <Icon className="h-6 w-6" strokeWidth={2} />
        </div>
      </div>
    </div>
  );
}
