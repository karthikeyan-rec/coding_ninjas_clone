import React, { useState, useEffect, useMemo } from 'react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Award,
  Users,
  Star,
  CheckCircle2,
  ChevronDown,
  BookOpen,
  Briefcase,
  Layers,
  ArrowRight,
  Mail,
  UserCheck,
  Cpu,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { useCourses } from '../context/CourseContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { CourseThumbnail } from '../assets/CourseThumbnail';
import { CourseCard } from '../components/CourseCard';
import { Modal } from '../components/Modal';
import { COURSES } from '../data/courses';
import { STORAGE_KEYS, prependRecord } from '../utils/storage';

export function CourseDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { getCourseBySlug, enrollInCourse, isEnrolled } = useCourses();
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();

  const course = getCourseBySlug(slug);
  const [openModule, setOpenModule] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [infoOpen, setInfoOpen] = useState(false);
  const [infoForm, setInfoForm] = useState({ name: '', email: '', note: '' });

  useEffect(() => {
    if (course) {
      document.title = `${course.title} — NinjaTech Academy (Demo)`;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setOpenModule(0);
  }, [course, slug]);

  const related = useMemo(() => {
    if (!course) return [];
    return COURSES.filter((c) => c.id !== course.id)
      .sort((a, b) => (a.category === course.category ? -1 : b.category === course.category ? 1 : 0))
      .slice(0, 3);
  }, [course]);

  if (!course) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <h1 className="text-3xl font-extrabold text-[#101828]">Course Not Found</h1>
        <p className="mt-3 text-[#667085]">
          We couldn&rsquo;t locate that program. Browse the catalog to explore available tracks.
        </p>
        <Link to="/courses" className="btn-primary mt-6">
          <ArrowLeft className="h-4 w-4" />
          Back to Courses
        </Link>
      </div>
    );
  }

  const enrolled = isEnrolled(course.id);

  const handleEnroll = () => {
    if (!isAuthenticated) {
      showToast('Please log in to enroll in this course (demo account available).', 'info');
      navigate('/login', { state: { from: `/courses/${course.slug}` } });
      return;
    }
    if (enrolled) {
      navigate('/dashboard');
      return;
    }
    enrollInCourse(course.id);
    showToast(`Successfully enrolled in "${course.title}"! Saved to your dashboard.`, 'success');
  };

  const handleInfoSubmit = (e) => {
    e.preventDefault();
    if (!infoForm.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(infoForm.email.trim())) {
      showToast('Please provide a valid name and email address.', 'error');
      return;
    }
    prependRecord(STORAGE_KEYS.COURSE_INQUIRIES, {
      ...infoForm,
      courseId: course.id,
      courseTitle: course.title,
      submittedAt: new Date().toISOString(),
    });
    setInfoOpen(false);
    setInfoForm({ name: '', email: '', note: '' });
    showToast('Information request saved locally (demo mode).', 'success');
  };

  return (
    <div className="bg-white pb-20">
      {/* Hero Banner */}
      <section className="bg-hero-mesh text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Courses
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-orange-400/30 bg-[#F36A21]/20 px-3 py-1 text-xs font-semibold text-orange-200">
                  {course.categoryLabel}
                </span>
                {course.subcategory && (
                  <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                    {course.subcategory}
                  </span>
                )}
                <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
                  {course.level}
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight">
                {course.title}
              </h1>

              <p className="text-base leading-relaxed text-slate-300 max-w-2xl">
                {course.description}
              </p>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 pt-2 text-sm text-slate-200">
                <span className="inline-flex items-center gap-1.5">
                  <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                  <strong className="text-white">{course.rating}</strong> rating
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-orange-400" />
                  {course.duration}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Users className="h-4 w-4 text-orange-400" />
                  {course.learners}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-4 w-4 text-emerald-400" />
                  {course.certification}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <button type="button" onClick={handleEnroll} className="btn-primary !px-6 !py-3">
                  {enrolled ? 'Continue in Dashboard' : 'Enroll Now (Demo)'}
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setInfoOpen(true)}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  Request Information
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-3xl border border-white/15 bg-white shadow-2xl">
                <CourseThumbnail
                  theme={course.theme}
                  iconName={course.iconName}
                  categoryLabel={course.categoryLabel}
                  badge={course.badge}
                  className="h-52"
                />
                <div className="p-5 text-[#101828] space-y-3">
                  <div className="flex items-baseline justify-between border-b border-[#F1F5F9] pb-3">
                    <div className="flex items-baseline gap-2">
                      <span className="text-2xl font-extrabold text-[#101828]">
                        ₹{course.price.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-[#98A2B3] line-through">
                        ₹{course.originalPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-[#16A34A]">
                      {course.discountPercent}% OFF (Demo)
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Format</span>
                    <span className="font-semibold">{course.enrollmentLabel}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Curriculum</span>
                    <span className="font-semibold">{course.curriculum.length} Structured Modules</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#667085]">Projects</span>
                    <span className="font-semibold">{course.projects.length} Portfolio Capstones</span>
                  </div>
                  <p className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-3 text-xs text-[#667085]">
                    Demo enrollment saves instantly in browser LocalStorage so you can explore the full Student Dashboard.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 space-y-16">
        {/* Skills & Outcomes */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="text-xl font-extrabold text-[#101828] mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#F36A21]" />
                Skills Covered
              </h2>
              <div className="flex flex-wrap gap-2">
                {course.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#344054]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {course.technologies?.length > 0 && (
              <div className="border-t border-[#F1F5F9] pt-5">
                <h3 className="text-base font-extrabold text-[#101828] mb-3 flex items-center gap-2">
                  <Cpu className="h-4 w-4 text-[#F36A21]" />
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-2">
                  {course.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg bg-[#FFF3EC] px-2.5 py-1 text-xs font-semibold text-[#F36A21]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8">
            <h2 className="text-xl font-extrabold text-[#101828] mb-5 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-[#F36A21]" />
              Learning Outcomes
            </h2>
            <ul className="space-y-3">
              {course.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-2.5 text-sm text-[#344054] leading-relaxed">
                  <CheckCircle2 className="h-5 w-5 text-[#16A34A] shrink-0 mt-0.5" />
                  <span>{o}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Expandable Curriculum */}
        <section>
          <div className="mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828] flex items-center gap-2.5">
              <BookOpen className="h-6 w-6 text-[#F36A21]" />
              Course Curriculum
            </h2>
            <p className="mt-1.5 text-sm text-[#667085]">
              Click any module below to inspect weekly topics and hands-on milestones.
            </p>
          </div>

          <div className="space-y-3">
            {course.curriculum.map((mod, idx) => {
              const isOpen = openModule === idx;
              return (
                <div
                  key={mod.module}
                  className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenModule(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FFF9F5] transition-colors"
                  >
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-lg bg-[#FFF3EC] px-2.5 py-1 text-xs font-bold text-[#F36A21]">
                        {mod.module}
                      </span>
                      <span className="text-sm sm:text-base font-bold text-[#101828]">
                        {mod.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline text-xs font-medium text-[#667085]">
                        {mod.duration}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 text-[#F36A21] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </div>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden border-t border-[#F1F5F9]"
                      >
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 p-5 bg-[#F8FAFC]">
                          {mod.topics.map((topic) => (
                            <li key={topic} className="flex items-center gap-2 text-sm text-[#344054]">
                              <CheckCircle2 className="h-4 w-4 text-[#F36A21] shrink-0" />
                              <span>{topic}</span>
                            </li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </section>

        {/* Projects, Mentorship & Certification */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h3 className="text-lg font-extrabold text-[#101828] mb-4">Hands-On Projects</h3>
            <ul className="space-y-3">
              {course.projects.map((p) => (
                <li key={p.name} className="rounded-xl bg-[#F8FAFC] border border-[#E5E7EB] p-3.5">
                  <p className="text-sm font-bold text-[#101828]">{p.name}</p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {p.stack.map((s) => (
                      <span key={s} className="rounded bg-white border border-[#E5E7EB] px-2 py-0.5 text-[11px] font-medium text-[#475467]">
                        {s}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-4">
            <h3 className="text-lg font-extrabold text-[#101828]">Mentorship &amp; Instructor</h3>
            {course.instructor && (
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F36A21] text-white">
                  <UserCheck className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#101828] truncate">{course.instructor.name}</p>
                  <p className="text-xs text-[#F36A21] font-medium truncate">{course.instructor.role}</p>
                  <p className="text-[11px] text-[#667085] truncate">{course.instructor.experience}</p>
                </div>
              </div>
            )}
            <p className="text-sm leading-relaxed text-[#667085]">{course.mentorship}</p>
            <div className="rounded-xl bg-[#FFF3EC] p-4 text-xs font-medium text-[#9A3412]">
              Includes live doubt-resolution clinics, asynchronous code feedback, and structured career checkpoints.
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
            <h3 className="text-lg font-extrabold text-[#101828] mb-3">Certification Details</h3>
            <p className="text-sm leading-relaxed text-[#667085]">{course.certificationDetails}</p>
            <div className="mt-5 flex items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <Award className="h-8 w-8 text-[#16A34A] shrink-0" />
              <div className="text-xs">
                <p className="font-bold text-[#101828]">{course.certification}</p>
                <p className="text-[#475467]">Track progress inside your Dashboard</p>
              </div>
            </div>
          </div>
        </div>

        {/* Course FAQs */}
        {course.faqs?.length > 0 && (
          <section className="max-w-3xl">
            <h2 className="text-2xl font-extrabold text-[#101828] mb-5">Program FAQs</h2>
            <div className="space-y-3">
              {course.faqs.map((f, idx) => {
                const open = openFaq === idx;
                return (
                  <div key={f.q} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white">
                    <button
                      type="button"
                      aria-expanded={open}
                      onClick={() => setOpenFaq(open ? -1 : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#101828] hover:bg-[#FFF9F5] transition-colors"
                    >
                      <span>{f.q}</span>
                      <ChevronDown className={`h-4 w-4 text-[#F36A21] transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden border-t border-[#F1F5F9]"
                        >
                          <p className="px-5 pb-4 pt-3 text-sm text-[#667085] leading-relaxed">
                            {f.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Related Courses */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#101828]">Related Courses</h2>
            <Link to="/courses" className="text-sm font-semibold text-[#F36A21] hover:underline">
              View All →
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((rc, i) => (
              <CourseCard key={rc.id} course={rc} index={i} />
            ))}
          </div>
        </section>
      </div>

      {/* Request Information Modal */}
      <Modal
        isOpen={infoOpen}
        onClose={() => setInfoOpen(false)}
        title="Request Program Brochure"
        subtitle={`${course.title} — local demo inquiry form`}
      >
        <form onSubmit={handleInfoSubmit} className="space-y-4">
          <div>
            <label htmlFor="info-name" className="block text-xs font-semibold text-[#344054] mb-1">
              Full Name
            </label>
            <input
              id="info-name"
              type="text"
              required
              value={infoForm.name}
              onChange={(e) => setInfoForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Your name"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
            />
          </div>
          <div>
            <label htmlFor="info-email" className="block text-xs font-semibold text-[#344054] mb-1">
              Email Address
            </label>
            <input
              id="info-email"
              type="email"
              required
              value={infoForm.email}
              onChange={(e) => setInfoForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
            />
          </div>
          <div>
            <label htmlFor="info-note" className="block text-xs font-semibold text-[#344054] mb-1">
              Questions (Optional)
            </label>
            <textarea
              id="info-note"
              rows={3}
              value={infoForm.note}
              onChange={(e) => setInfoForm((p) => ({ ...p, note: e.target.value }))}
              placeholder="Ask about batch timings, prerequisites, or capstone projects..."
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            Submit Demo Request
          </button>
        </form>
      </Modal>
    </div>
  );
}
