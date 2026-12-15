import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Sparkles,
  CheckCircle2,
  Code2,
  BrainCircuit,
  ShieldCheck,
  Terminal,
  Star,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { COURSE_CATEGORIES, EXPERIENCE_LEVELS } from '../data/categories';
import { COURSES } from '../data/courses';
import { useToast } from '../context/ToastContext';

const INITIAL_FORM = {
  experience: '',
  interest: '',
  name: '',
  email: '',
  phone: '',
};

export function HeroSection({ onBookWebinar }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [recommendation, setRecommendation] = useState(null);
  const { showToast } = useToast();

  const interestOptions = COURSE_CATEGORIES.filter((c) => c.id !== 'all');

  const validate = () => {
    const next = {};
    if (!form.experience) next.experience = 'Please select your experience level.';
    if (!form.interest) next.interest = 'Please choose an area of interest.';
    if (!form.name.trim() || form.name.trim().length < 2) next.name = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) next.email = 'Enter a valid email address.';
    if (!/^[+\d][\d\s-]{7,15}$/.test(form.phone.trim())) next.phone = 'Enter a valid phone number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Please check the highlighted fields in the recommendation form.', 'error');
      return;
    }

    const isStudent = form.experience.toLowerCase().includes('college') || form.experience.toLowerCase().includes('fresher');
    const matched =
      COURSES.find((c) => c.category === form.interest && (isStudent ? c.audience === 'college-students' : c.audience === 'working-professionals')) ||
      COURSES.find((c) => c.category === form.interest) ||
      COURSES[0];

    setRecommendation({
      course: matched,
      userName: form.name.trim().split(' ')[0],
      experience: form.experience,
    });
    showToast(`Found a tailored recommendation: ${matched.title}!`, 'success');
  };

  const handleChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  return (
    <section className="relative overflow-hidden bg-hero-mesh text-white pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
      {/* Subtle grid & animated ambient orbs */}
      <div className="pointer-events-none absolute inset-0 bg-dot-grid-dark opacity-30" />
      <motion.div
        animate={{ y: [0, -14, 0], opacity: [0.22, 0.34, 0.22] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -top-24 left-1/4 h-80 w-80 rounded-full bg-[#F36A21]/30 blur-3xl"
      />
      <motion.div
        animate={{ y: [0, 14, 0], opacity: [0.18, 0.28, 0.18] }}
        transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-0 right-10 h-72 w-72 rounded-full bg-sky-500/25 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Messaging & Floating Tech Highlights */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3.5 py-1.5 text-xs font-semibold text-orange-200 backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#F36A21]" />
              AI-Native Engineering &amp; Data Programs
            </div>

            <div>
              <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[56px] lg:leading-[1.08]">
                Ready to{' '}
                <span className="bg-gradient-to-r from-[#FF9B5A] via-[#F36A21] to-[#FF7A2F] bg-clip-text text-transparent">
                  10X Your Career?
                </span>
              </h1>
              <p className="mt-3 text-xl sm:text-2xl font-bold text-slate-100">
                Give your career an unfair AI advantage.
              </p>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300">
                Learn industry-ready skills, build real-world projects, and prepare yourself for the
                next generation of technology careers with guided mentorship and structured paths.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
              <Link to="/courses" className="btn-primary !px-6 !py-3.5 !text-sm">
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={onBookWebinar}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all hover:border-white/40 hover:bg-white/15"
              >
                <Calendar className="h-4 w-4 text-orange-300" />
                Book a Free Webinar
              </button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-xs sm:text-sm text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Structured Roadmaps
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                Real-World Capstones
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                4.8/5 Demo Learner Rating
              </span>
            </div>

            {/* Floating Technology Strip / Visual Mini-Illustration */}
            <div className="hidden sm:grid grid-cols-3 gap-3 pt-4 max-w-xl">
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <Code2 className="h-4 w-4 text-orange-400" />
                  <span className="text-xs font-bold text-white">Full-Stack + AI</span>
                </div>
                <p className="text-[11px] text-slate-400">React, Node, APIs &amp; LLM apps</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <BrainCircuit className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-bold text-white">Data &amp; GenAI</span>
                </div>
                <p className="text-[11px] text-slate-400">SQL, ML, RAG &amp; Multi-Agent</p>
              </motion.div>
              <motion.div
                whileHover={{ y: -3 }}
                className="rounded-2xl border border-white/12 bg-white/[0.06] p-3.5 backdrop-blur-md"
              >
                <div className="flex items-center gap-2 mb-1.5">
                  <ShieldCheck className="h-4 w-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white">DSA &amp; Security</span>
                </div>
                <p className="text-[11px] text-slate-400">Interviews, contests &amp; labs</p>
              </motion.div>
            </div>
          </motion.div>

          {/* Right Column: Interactive Course Recommendation Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-3xl border border-white/15 bg-white p-6 sm:p-7 text-[#101828] shadow-2xl shadow-black/35">
              {/* Floating mini terminal badge */}
              <div className="hidden sm:flex items-center gap-2 absolute -top-4 -left-4 rounded-xl border border-[#E5E7EB] bg-white px-3 py-1.5 shadow-lg">
                <Terminal className="h-3.5 w-3.5 text-[#F36A21]" />
                <span className="text-[11px] font-bold text-[#101828]">AI Path Finder</span>
              </div>

              {recommendation ? (
                <div className="space-y-4">
                  <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-[#16A34A]">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Recommended for {recommendation.userName}
                  </div>
                  <div>
                    <p className="text-xs font-medium text-[#667085]">
                      Based on: {recommendation.experience}
                    </p>
                    <h2 className="mt-1 text-xl font-extrabold text-[#101828]">
                      {recommendation.course.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                      {recommendation.course.shortDescription}
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-3 text-xs">
                    <div>
                      <span className="text-[#667085] block">Duration</span>
                      <span className="font-bold text-[#101828]">{recommendation.course.duration}</span>
                    </div>
                    <div>
                      <span className="text-[#667085] block">Level</span>
                      <span className="font-bold text-[#101828]">{recommendation.course.level}</span>
                    </div>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-1">
                    <Link
                      to={`/courses/${recommendation.course.slug}`}
                      className="btn-primary w-full"
                    >
                      View Course Details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setRecommendation(null);
                        setForm(INITIAL_FORM);
                      }}
                      className="btn-secondary w-full"
                    >
                      Try Another Recommendation
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                  <div className="mb-1">
                    <h2 className="text-lg font-extrabold text-[#101828]">
                      Let&rsquo;s find the right course for you
                    </h2>
                    <p className="text-xs text-[#667085] mt-0.5">
                      Get an instant local demo recommendation tailored to your goals.
                    </p>
                  </div>

                  <div>
                    <label htmlFor="hero-exp" className="block text-xs font-semibold text-[#344054] mb-1">
                      Experience Level
                    </label>
                    <select
                      id="hero-exp"
                      value={form.experience}
                      onChange={(e) => handleChange('experience', e.target.value)}
                      className={`w-full rounded-xl border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#101828] outline-none transition-all focus:bg-white focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${
                        errors.experience ? 'border-rose-400' : 'border-[#E5E7EB]'
                      }`}
                    >
                      <option value="">Select experience level</option>
                      {EXPERIENCE_LEVELS.map((lvl) => (
                        <option key={lvl} value={lvl}>
                          {lvl}
                        </option>
                      ))}
                    </select>
                    {errors.experience && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.experience}</p>}
                  </div>

                  <div>
                    <label htmlFor="hero-interest" className="block text-xs font-semibold text-[#344054] mb-1">
                      Area of Interest
                    </label>
                    <select
                      id="hero-interest"
                      value={form.interest}
                      onChange={(e) => handleChange('interest', e.target.value)}
                      className={`w-full rounded-xl border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#101828] outline-none transition-all focus:bg-white focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${
                        errors.interest ? 'border-rose-400' : 'border-[#E5E7EB]'
                      }`}
                    >
                      <option value="">Select target domain</option>
                      {interestOptions.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    {errors.interest && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.interest}</p>}
                  </div>

                  <div>
                    <label htmlFor="hero-name" className="block text-xs font-semibold text-[#344054] mb-1">
                      Full Name
                    </label>
                    <input
                      id="hero-name"
                      type="text"
                      placeholder="e.g., Priya Sharma"
                      value={form.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      className={`w-full rounded-xl border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] outline-none transition-all focus:bg-white focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${
                        errors.name ? 'border-rose-400' : 'border-[#E5E7EB]'
                      }`}
                    />
                    {errors.name && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.name}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="hero-email" className="block text-xs font-semibold text-[#344054] mb-1">
                        Email Address
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className={`w-full rounded-xl border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] outline-none transition-all focus:bg-white focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${
                          errors.email ? 'border-rose-400' : 'border-[#E5E7EB]'
                        }`}
                      />
                      {errors.email && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.email}</p>}
                    </div>
                    <div>
                      <label htmlFor="hero-phone" className="block text-xs font-semibold text-[#344054] mb-1">
                        Phone Number
                      </label>
                      <input
                        id="hero-phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className={`w-full rounded-xl border bg-[#F8FAFC] px-3 py-2.5 text-sm text-[#101828] placeholder:text-[#98A2B3] outline-none transition-all focus:bg-white focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12 ${
                          errors.phone ? 'border-rose-400' : 'border-[#E5E7EB]'
                        }`}
                      />
                      {errors.phone && <p className="mt-1 text-[11px] font-medium text-rose-600">{errors.phone}</p>}
                    </div>
                  </div>

                  <button type="submit" className="btn-primary w-full !py-3 mt-1">
                    Find My Course
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  <p className="text-center text-[11px] text-[#667085]">
                    Demo form only — no external messages or data are sent.
                  </p>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
