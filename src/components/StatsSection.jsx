import React, { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { Users, Building2, GraduationCap, Award } from 'lucide-react';

const STATS = [
  { target: 150000, suffix: '+', label: 'Alumni', desc: 'Illustrative learner network', icon: Users },
  { target: 1100, suffix: '+', label: 'Companies', desc: 'Reference hiring ecosystem', icon: Building2 },
  { target: 4400, suffix: '+', label: 'Colleges', desc: 'Campus learning presence', icon: GraduationCap },
  { target: 9, suffix: '+', label: 'Years of Excellence', desc: 'Structured EdTech pedagogy', icon: Award },
];

function AnimatedCounter({ target, suffix }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const duration = 1200;
    const start = performance.now();
    let frame;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isInView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="relative -mt-8 z-20 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-[#E5E7EB] bg-white p-6 sm:p-8 shadow-xl shadow-slate-900/6">
        <div className="grid grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8">
          {STATS.map(({ target, suffix, label, desc, icon: Icon }) => (
            <div
              key={label}
              className="flex flex-col sm:flex-row items-start sm:items-center gap-3.5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#FFF3EC] text-[#F36A21]">
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#101828]">
                  <AnimatedCounter target={target} suffix={suffix} />
                </p>
                <p className="text-sm font-semibold text-[#344054]">{label}</p>
                <p className="text-[11px] text-[#667085]">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 pt-4 border-t border-[#F1F5F9] text-center text-[11px] text-[#667085]">
          Note: Statistics shown above are illustrative reference values for this educational demo, not independently verified live figures.
        </p>
      </div>
    </section>
  );
}
