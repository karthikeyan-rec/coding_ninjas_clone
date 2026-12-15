import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export function CTASection({
  title = 'Are You Ready to Transform Your Career?',
  subtitle = 'Join structured, project-driven programs designed for college students and working professionals ready to build with modern engineering and AI.',
  primaryLabel = 'Explore Courses',
  primaryTo = '/courses',
  secondaryLabel = 'Get Started',
  secondaryTo = '/signup',
}) {
  return (
    <section className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-hero-mesh px-6 py-14 sm:px-12 sm:py-16 text-center shadow-2xl shadow-slate-900/15">
          <div className="absolute inset-0 bg-dot-grid-dark opacity-35" />
          <div className="absolute -left-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-[#F36A21]/25 blur-3xl" />
          <div className="absolute -right-24 top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-sky-500/20 blur-3xl" />

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-orange-200 backdrop-blur-sm mb-5">
              <Sparkles className="h-3.5 w-3.5" />
              Next Cohort Enrolling Soon
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {title}
            </h2>
            <p className="mt-4 text-base text-slate-300 leading-relaxed">
              {subtitle}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link to={primaryTo} className="btn-primary !px-6 !py-3 !text-sm w-full sm:w-auto">
                {primaryLabel}
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to={secondaryTo}
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
