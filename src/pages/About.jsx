import React, { useEffect } from 'react';
import { Target, Eye, Code2, Users, Briefcase, Sparkles, Compass } from 'lucide-react';
import { StatsSection } from '../components/StatsSection';
import { FeatureCard } from '../components/FeatureCard';
import { CTASection } from '../components/CTASection';

const TIMELINE = [
  { year: '2017', title: 'Foundations of Structured Coding', desc: 'Started with problem-solving tracks focused on algorithmic intuition and mentorship.' },
  { year: '2020', title: 'Full-Stack & Career Bootcamps', desc: 'Expanded into project-led web development, backend engineering, and interview readiness.' },
  { year: '2023', title: 'Data Science & Analytics Expansion', desc: 'Introduced SQL, Power BI, machine learning, and executive storytelling capstones.' },
  { year: '2026', title: 'AI-Native Learning & Multi-Agent Era', desc: 'Integrated Generative AI copilots, RAG engineering, and multi-agent systems across tracks.' },
];

const PHILOSOPHY = [
  { icon: Code2, title: 'Learn by Building', description: 'Every concept moves rapidly from guided explanation into working code and deployed projects.' },
  { icon: Users, title: 'Mentor-Backed Growth', description: 'Human feedback and peer collaboration keep learners moving past tough debugging roadblocks.' },
  { icon: Briefcase, title: 'Outcome-Oriented Paths', description: 'Curricula emphasize portfolio depth, communication clarity, and practical interview readiness.' },
  { icon: Sparkles, title: 'AI-Augmented Pedagogy', description: 'Intelligent hints accelerate understanding while keeping core engineering fundamentals sharp.' },
];

export function About() {
  useEffect(() => {
    document.title = 'About Us — NinjaTech Academy (Demo)';
  }, []);

  return (
    <div className="bg-white">
      <section className="bg-hero-mesh text-white py-16 sm:py-20 pb-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3.5 py-1 text-xs font-semibold text-orange-200 mb-4">
            <Compass className="h-3.5 w-3.5" />
            Our Story &amp; Philosophy
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Building Confident Engineers for an AI-First World
          </h1>
          <p className="mt-4 text-base sm:text-lg text-slate-300 leading-relaxed">
            NinjaTech Academy is an independent educational technology website demo inspired by Coding Ninjas. It showcases modern, structured, project-driven learning experiences across Software Development, Data, DSA, Cybersecurity, and Generative AI.
          </p>
        </div>
      </section>

      <StatsSection />

      {/* Mission & Vision */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3EC] text-[#F36A21] mb-4">
                <Target className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#101828]">Our Mission</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475467]">
                To bridge the gap between theoretical coursework and modern software &amp; AI industry expectations through structured curricula, practical capstones, and accessible mentorship.
              </p>
            </div>
            <div className="rounded-3xl border border-[#E5E7EB] bg-[#F8FAFC] p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFF3EC] text-[#F36A21] mb-4">
                <Eye className="h-6 w-6" />
              </div>
              <h2 className="text-2xl font-extrabold text-[#101828]">Our Vision</h2>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#475467]">
                To empower every curious student and working professional with clear learning roadmaps, strong engineering habits, and the confidence to build meaningful technology products.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Learning Philosophy */}
      <section className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Our Educational Approach
            </h2>
            <p className="mt-2 text-base text-[#667085]">
              Four principles guiding every module, lab exercise, and capstone review.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PHILOSOPHY.map((p, i) => (
              <FeatureCard key={p.title} {...p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-flex items-center rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              Illustrative Milestones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Evolution of the Platform
            </h2>
          </div>

          <div className="relative border-l-2 border-[#F36A21]/30 pl-6 sm:pl-8 space-y-8">
            {TIMELINE.map((item) => (
              <div key={item.year} className="relative">
                <span className="absolute -left-[33px] sm:-left-[41px] top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#F36A21] ring-4 ring-[#FFF3EC]" />
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-5 shadow-xs">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#F36A21]">
                    {item.year}
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#101828]">{item.title}</h3>
                  <p className="mt-1.5 text-sm text-[#667085] leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
