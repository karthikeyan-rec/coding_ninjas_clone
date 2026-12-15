import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Bot,
  MessageSquareCode,
  Mic,
  FileText,
  Compass,
  FolderGit2,
  Users,
  Briefcase,
  Layers,
  Code2,
  HeartHandshake,
  Target,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ArrowRight,
  Calendar,
  Trophy,
  Globe,
  Github,
  Linkedin,
  CheckCircle2,
  Laptop,
  GraduationCap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { HeroSection } from '../components/HeroSection';
import { StatsSection } from '../components/StatsSection';
import { CategoryTabs } from '../components/CategoryTabs';
import { CourseGrid } from '../components/CourseGrid';
import { SearchBar } from '../components/SearchBar';
import { FeatureCard } from '../components/FeatureCard';
import { TestimonialCard } from '../components/TestimonialCard';
import { CTASection } from '../components/CTASection';
import { Modal } from '../components/Modal';
import { WORKING_PRO_PROGRAM_IDS, COLLEGE_PROGRAM_IDS } from '../data/categories';
import { COURSES, REAL_WORLD_PROJECTS } from '../data/courses';
import { TESTIMONIALS, HOME_FAQS } from '../data/testimonials';
import { useToast } from '../context/ToastContext';
import { STORAGE_KEYS, prependRecord } from '../utils/storage';

const AI_FEATURES = [
  { icon: Bot, title: 'AI-Powered Coding Assistance', description: 'Get real-time contextual hints, code explanations, and refactoring tips inside your learning workflow.' },
  { icon: MessageSquareCode, title: 'Intelligent Doubt Resolution', description: 'Receive instant step-by-step walkthroughs when stuck, backed by live mentor escalation when needed.' },
  { icon: Mic, title: 'AI Interview Preparation', description: 'Practice technical and behavioral interviews with structured feedback on clarity, depth, and edge cases.' },
  { icon: FileText, title: 'Resume Improvement', description: 'Tailor impact bullets, keyword alignment, and ATS readability for software, data, and AI roles.' },
  { icon: Compass, title: 'Personalized Learning', description: 'Adaptive practice recommendations target your weakest patterns before timed assessments.' },
  { icon: FolderGit2, title: 'AI Project Assistance', description: 'Brainstorm architectures, write test cases, and debug full-stack or ML pipelines faster.' },
];

const WHY_CHOOSE = [
  { icon: Users, title: 'Industry Experts', description: 'Learn from practitioners who design real production systems and modern data platforms.' },
  { icon: Laptop, title: 'Real-World Projects', description: 'Ship portfolio-ready apps and analytics capstones instead of toy textbook assignments.' },
  { icon: HeartHandshake, title: 'Live Mentorship', description: 'Regular 1:1 check-ins, code reviews, and guided doubt resolution keep momentum high.' },
  { icon: Briefcase, title: 'Career Assistance', description: 'Structured job-readiness sprints covering resumes, referrals, and mock loops.' },
  { icon: Layers, title: 'Structured Curriculum', description: 'Sequenced modules remove guesswork so every week builds cleanly on the previous one.' },
  { icon: Code2, title: 'Practical Learning', description: 'Hands-on labs, SQL drills, and coding contests reinforce theory through repetition.' },
  { icon: Globe, title: 'Community Support', description: 'Collaborate with motivated peers across college clubs, hackathons, and study circles.' },
  { icon: Target, title: 'Interview Preparation', description: 'Pattern-driven DSA, system design basics, and domain case-study simulations.' },
];

const CAREER_SUPPORT = [
  { icon: FileText, title: 'Resume Building', desc: 'Project-first templates tuned for engineering and analytics recruiters.' },
  { icon: Linkedin, title: 'LinkedIn Profile Optimization', desc: 'Craft compelling headlines, featured capstones, and skill positioning.' },
  { icon: Github, title: 'GitHub Profile Improvement', desc: 'Clean READMEs, commit hygiene, and live demo deployments that impress.' },
  { icon: Mic, title: 'Mock Interviews', desc: 'Timed technical, SQL, system design, and behavioral feedback sessions.' },
  { icon: Briefcase, title: 'Job Opportunities', desc: 'Curated role boards and referral readiness guidance for active learners.' },
  { icon: Target, title: 'Interview Preparation', desc: 'Company-style online assessments and structured post-mortem reviews.' },
];

const COMMUNITY_PILLARS = [
  { icon: Users, title: 'Student Community', desc: 'Connect with thousands of peers across campuses sharing study notes and progress.' },
  { icon: Laptop, title: 'Technical Workshops', desc: 'Weekend hands-on clinics on React, SQL, Docker, Git, and GenAI workflows.' },
  { icon: Trophy, title: 'Hackathons', desc: 'Team up to build working prototypes under 48-hour sprints with mentor judging.' },
  { icon: Mic, title: 'Industry Talks', desc: 'Candid AMAs with engineers, product analysts, and AI founders.' },
  { icon: HeartHandshake, title: 'Peer Learning', desc: 'Structured accountability pods and pair-programming practice sessions.' },
  { icon: Globe, title: 'Networking Opportunities', desc: 'Grow lasting connections across alumni, mentors, and domain chapters.' },
];

const HOME_EXPLORE_CATEGORIES = [
  { id: 'all', label: 'All' },
  {
    id: 'development',
    label: 'Development',
    match: ['software-development', 'programming-languages', 'dsa', 'web-development', 'mobile-app-development', 'cloud-computing', 'devops', 'interview-preparation'],
  },
  {
    id: 'ai',
    label: 'AI',
    match: ['artificial-intelligence', 'generative-ai'],
  },
  {
    id: 'data',
    label: 'Data',
    match: ['data-science', 'data-analytics', 'database-management'],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    match: ['cybersecurity'],
  },
];

export function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [exploreQuery, setExploreQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [openFaq, setOpenFaq] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [webinarOpen, setWebinarOpen] = useState(false);
  const [webinarForm, setWebinarForm] = useState({ name: '', email: '', slot: 'Saturday · 11:00 AM IST' });
  const { showToast } = useToast();

  useEffect(() => {
    document.title = 'NinjaTech Academy — Ready to 10X Your Career? (Coding Ninjas-Inspired Demo)';
  }, []);

  const filteredCourses = useMemo(() => {
    const q = exploreQuery.trim().toLowerCase();
    const activeGroup = HOME_EXPLORE_CATEGORIES.find((c) => c.id === activeCategory);
    return COURSES.filter((course) => {
      if (activeCategory !== 'all' && activeGroup?.match && !activeGroup.match.includes(course.category)) {
        return false;
      }
      if (q) {
        const hay = `${course.title} ${course.categoryLabel} ${course.shortDescription} ${course.technologies.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [activeCategory, exploreQuery]);

  const visibleCourses = useMemo(
    () => filteredCourses.slice(0, visibleCount),
    [filteredCourses, visibleCount]
  );

  const hasMoreCourses = visibleCount < filteredCourses.length;

  const workingProCourses = useMemo(
    () => COURSES.filter((c) => WORKING_PRO_PROGRAM_IDS.includes(c.id)),
    []
  );

  const collegeCourses = useMemo(
    () => COURSES.filter((c) => COLLEGE_PROGRAM_IDS.includes(c.id)),
    []
  );

  const maxTestimonialIdx = Math.max(0, TESTIMONIALS.length - 3);
  const prevTestimonial = () => setTestimonialIdx((i) => (i <= 0 ? maxTestimonialIdx : i - 1));
  const nextTestimonial = () => setTestimonialIdx((i) => (i >= maxTestimonialIdx ? 0 : i + 1));

  const handleWebinarSubmit = (e) => {
    e.preventDefault();
    if (!webinarForm.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(webinarForm.email.trim())) {
      showToast('Please enter a valid name and email to reserve a demo seat.', 'error');
      return;
    }
    prependRecord(STORAGE_KEYS.WEBINAR_BOOKINGS, {
      ...webinarForm,
      bookedAt: new Date().toISOString(),
    });
    const reservedSlot = webinarForm.slot;
    setWebinarOpen(false);
    setWebinarForm({ name: '', email: '', slot: 'Saturday · 11:00 AM IST' });
    showToast(`Demo seat reserved for ${reservedSlot}! (Saved locally)`, 'success');
  };

  return (
    <div className="bg-white">
      {/* SECTION A: Hero */}
      <HeroSection onBookWebinar={() => setWebinarOpen(true)} />

      {/* SECTION B: Trusted by Learners */}
      <StatsSection />

      {/* SECTION C: Explore Our Courses */}
      <section id="explore-courses" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between mb-8">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
                Curriculum Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
                Explore Our Courses
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#667085]">
                Choose a structured path built around hands-on coding, modern data workflows, and practical Generative AI.
              </p>
            </div>
            <Link
              to="/courses"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#F36A21] hover:underline shrink-0"
            >
              View Full Catalog ({COURSES.length})
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mb-6 max-w-md">
            <SearchBar
              value={exploreQuery}
              onChange={(val) => {
                setExploreQuery(val);
                setVisibleCount(6);
              }}
              placeholder="Search for courses..."
            />
          </div>

          <CategoryTabs
            categories={HOME_EXPLORE_CATEGORIES}
            activeCategory={activeCategory}
            onChange={(cat) => {
              setActiveCategory(cat);
              setVisibleCount(6);
            }}
            className="mb-8"
          />

          <CourseGrid
            courses={visibleCourses}
            onReset={() => {
              setActiveCategory('all');
              setExploreQuery('');
              setVisibleCount(6);
            }}
          />

          {hasMoreCourses && (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="btn-secondary !px-8 !py-3"
              >
                Load More ({filteredCourses.length - visibleCourses.length} more)
              </button>
            </div>
          )}
        </div>
      </section>

      {/* SECTION D: Programs for Working Professionals */}
      <section className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#101828] mb-3">
                <Briefcase className="h-3.5 w-3.5 text-[#F36A21]" />
                Job Bootcamps &amp; Executive Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
                Programs for Working Professionals
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#667085]">
                Flexible evening and weekend cohorts engineered to upskill working builders without pausing your career.
              </p>
            </div>
            <Link to="/courses?audience=working-professionals" className="btn-secondary shrink-0">
              See All Pro Tracks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {workingProCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#F36A21]/40 hover:shadow-lg hover:shadow-slate-900/6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-full bg-[#FFF3EC] px-2.5 py-0.5 text-[11px] font-semibold text-[#F36A21]">
                      {course.categoryLabel}
                    </span>
                    <span className="text-xs font-semibold text-[#667085]">{course.duration}</span>
                  </div>
                  <h3 className="text-lg font-bold text-[#101828] group-hover:text-[#F36A21] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">
                    {course.shortDescription}
                  </p>
                </div>
                <div className="mt-5 pt-4 border-t border-[#F1F5F9] flex items-center justify-between">
                  <span className="text-xs font-medium text-[#344054]">{course.certification}</span>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-[#F36A21] hover:underline"
                  >
                    Explore <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            ))}

            {/* 6th symmetry card so 3-column grid has zero awkward empty space */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: 0.2 }}
              className="flex flex-col justify-between rounded-2xl bg-hero-mesh p-6 text-white shadow-lg"
            >
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-[#F36A21]/20 px-2.5 py-0.5 text-[11px] font-semibold text-orange-200 mb-3">
                  <Sparkles className="h-3 w-3" />
                  Career Guidance
                </span>
                <h3 className="text-lg font-extrabold leading-snug">
                  Not sure which bootcamp fits your goal?
                </h3>
                <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                  Reserve a free demo webinar slot or compare tracks across duration, projects, and outcomes.
                </p>
              </div>
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => setWebinarOpen(true)}
                  className="btn-primary !py-2 !px-4 !text-xs"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Book Free Webinar
                </button>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-lg border border-white/25 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
                >
                  Talk to Advisor
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION E: Programs for College Students */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
                <GraduationCap className="h-3.5 w-3.5" />
                Campus Readiness
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
                Programs for College Students
              </h2>
              <p className="mt-2 max-w-2xl text-base text-[#667085]">
                Semester-friendly certifications covering software development, DSA mastery, analytics, and guided internships.
              </p>
            </div>
            <Link to="/courses?audience=college-students" className="btn-secondary shrink-0">
              See Student Tracks
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {collegeCourses.map((course, idx) => (
              <motion.div
                key={course.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:-translate-y-0.5 hover:border-[#F36A21]/40 hover:shadow-lg hover:shadow-slate-900/6"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 text-[11px] font-semibold text-[#344054] mb-3">
                    {course.duration} · {course.level}
                  </span>
                  <h3 className="text-base font-bold text-[#101828] group-hover:text-[#F36A21] transition-colors">
                    {course.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#667085] line-clamp-3">
                    {course.shortDescription}
                  </p>
                </div>
                <Link
                  to={`/courses/${course.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#F36A21] hover:gap-2 transition-all"
                >
                  View Syllabus <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F: AI-Powered Learning */}
      <section id="ai-learning" className="relative overflow-hidden bg-hero-mesh text-white py-16 sm:py-20">
        <div className="absolute inset-0 bg-dot-grid-dark opacity-30" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3 py-1 text-xs font-semibold text-orange-200 mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              AI-Powered Learning Suite
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Learn Faster With Built-In AI Support
            </h2>
            <p className="mt-3 text-base text-slate-300 leading-relaxed">
              Every track blends mentor-led structure with intelligent practice tools designed to unblock doubts, sharpen interviews, and elevate your portfolio.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {AI_FEATURES.map((feat, idx) => (
              <FeatureCard key={feat.title} {...feat} index={idx} dark />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION G: Build Real-World Projects */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              Portfolio Capstones
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Build Real-World Projects
            </h2>
            <p className="mt-2 text-base text-[#667085]">
              Graduate with deployed projects modeled on authentic industry problems across healthcare, finance, retail, sports, and AI.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REAL_WORLD_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-slate-900/8"
              >
                <div className={`relative h-36 bg-gradient-to-br ${proj.theme} p-5 flex flex-col justify-between`}>
                  <div className="absolute inset-0 bg-dot-grid-dark opacity-35" />
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {proj.category}
                    </span>
                    <span className="rounded-full bg-black/25 px-2.5 py-0.5 text-[11px] font-medium text-white/95 backdrop-blur-sm">
                      {proj.metric}
                    </span>
                  </div>
                  <h3 className="relative z-10 text-xl font-extrabold text-white">
                    {proj.title}
                  </h3>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <p className="text-sm leading-relaxed text-[#667085]">{proj.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {proj.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-[#F8FAFC] border border-[#E5E7EB] px-2 py-0.5 text-[11px] font-semibold text-[#344054]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(proj)}
                      className="btn-secondary w-full !py-2.5"
                    >
                      View Project
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* 6th symmetry card for balanced 3x2 grid */}
            <article className="flex flex-col justify-between rounded-2xl border border-dashed border-[#F36A21]/40 bg-[#FFF9F5] p-6">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-2.5 py-1 text-[11px] font-semibold text-[#F36A21] mb-4">
                  <FolderGit2 className="h-3.5 w-3.5" />
                  Capstone Showcase
                </span>
                <h3 className="text-xl font-extrabold text-[#101828]">
                  Build Your Own Portfolio Project
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#667085]">
                  Every bootcamp includes mentor-reviewed capstones deployed live so recruiters can inspect your code and product thinking.
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#F36A21]/15">
                <Link to="/courses" className="btn-primary w-full !py-2.5">
                  Explore Project Tracks
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* SECTION H: Why Choose Coding Ninjas */}
      <section className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              The Learning Advantage
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Why Choose Coding Ninjas?
            </h2>
            <p className="mt-2 text-base text-[#667085]">
              Eight core pillars designed to turn passive video watching into lasting engineering mastery.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((item, idx) => (
              <FeatureCard key={item.title} {...item} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION I: Student Success Stories Carousel */}
      <section id="testimonials" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-10">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
                Demo Testimonials
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
                Student Success Stories
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Fictional sample learner profiles illustrating program outcomes across engineering and data tracks.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevTestimonial}
                aria-label="Previous testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#101828] hover:border-[#F36A21] hover:text-[#F36A21] transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={nextTestimonial}
                aria-label="Next testimonials"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#101828] hover:border-[#F36A21] hover:text-[#F36A21] transition-colors"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {TESTIMONIALS.slice(testimonialIdx, testimonialIdx + 3).map((t) => (
              <TestimonialCard key={t.id} testimonial={t} />
            ))}
          </div>

          <div className="mt-6 flex items-center justify-center gap-2" role="tablist" aria-label="Testimonial slides">
            {Array.from({ length: maxTestimonialIdx + 1 }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={testimonialIdx === idx}
                aria-label={`Show testimonial group ${idx + 1}`}
                onClick={() => setTestimonialIdx(idx)}
                className={`h-2 rounded-full transition-all duration-200 ${
                  testimonialIdx === idx ? 'w-7 bg-[#F36A21]' : 'w-2 bg-slate-300 hover:bg-slate-400'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION J: Career Support */}
      <section className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              Placement Readiness
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Comprehensive Career Support
            </h2>
            <p className="mt-2 text-base text-[#667085]">
              Everything you need to turn skills and projects into strong interview conversations.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CAREER_SUPPORT.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-start gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#F36A21]/40 hover:shadow-md"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF3EC] text-[#F36A21]">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base font-bold text-[#101828]">{title}</h3>
                  <p className="mt-1 text-sm text-[#667085] leading-relaxed">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION K: Community */}
      <section id="community" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              Learn Together
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              A Thriving Developer Community
            </h2>
            <p className="mt-2 text-base text-[#667085]">
              Grow faster alongside curious peers, technical clubs, weekend workshops, and hands-on hackathons.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {COMMUNITY_PILLARS.map((item, idx) => (
              <FeatureCard key={item.title} icon={item.icon} title={item.title} description={item.desc} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION L: FAQ */}
      <section id="faq" className="bg-[#F8FAFC] border-y border-[#E5E7EB] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#F36A21] mb-3">
              Quick Answers
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#101828]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-3">
            {HOME_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white transition-colors"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm sm:text-base font-bold text-[#101828] hover:bg-[#FFF9F5] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#F36A21] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-5 text-sm leading-relaxed text-[#667085] border-t border-[#F1F5F9] pt-3">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION M: Final CTA */}
      <CTASection />

      {/* Project Details Modal */}
      <Modal
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title || ''}
        subtitle={selectedProject ? `${selectedProject.category} · ${selectedProject.metric}` : ''}
      >
        {selectedProject && (
          <div className="space-y-4">
            <p className="text-sm text-[#344054] leading-relaxed">{selectedProject.description}</p>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#667085] mb-2">
                Key Deliverables
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#344054]">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#667085] mb-2">
                Tech Stack
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg bg-[#FFF3EC] px-2.5 py-1 text-xs font-semibold text-[#F36A21]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
            <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
              <Link
                to={`/courses/${selectedProject.relatedCourseSlug}`}
                onClick={() => setSelectedProject(null)}
                className="btn-primary flex-1"
              >
                Explore Related Course
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Book Free Webinar Modal */}
      <Modal
        isOpen={webinarOpen}
        onClose={() => setWebinarOpen(false)}
        title="Book a Free Career Webinar"
        subtitle="Demo registration — reserve a sample slot to explore curriculum Q&A."
      >
        <form onSubmit={handleWebinarSubmit} className="space-y-4">
          <div>
            <label htmlFor="web-name" className="block text-xs font-semibold text-[#344054] mb-1">
              Full Name
            </label>
            <input
              id="web-name"
              type="text"
              required
              value={webinarForm.name}
              onChange={(e) => setWebinarForm((p) => ({ ...p, name: e.target.value }))}
              placeholder="Enter your name"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
            />
          </div>
          <div>
            <label htmlFor="web-email" className="block text-xs font-semibold text-[#344054] mb-1">
              Email Address
            </label>
            <input
              id="web-email"
              type="email"
              required
              value={webinarForm.email}
              onChange={(e) => setWebinarForm((p) => ({ ...p, email: e.target.value }))}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
            />
          </div>
          <div>
            <label htmlFor="web-slot" className="block text-xs font-semibold text-[#344054] mb-1">
              Preferred Slot
            </label>
            <select
              id="web-slot"
              value={webinarForm.slot}
              onChange={(e) => setWebinarForm((p) => ({ ...p, slot: e.target.value }))}
              className="w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21] focus:ring-3 focus:ring-[#F36A21]/12"
            >
              <option>Saturday · 11:00 AM IST</option>
              <option>Sunday · 5:00 PM IST</option>
              <option>Wednesday · 8:00 PM IST</option>
            </select>
          </div>
          <button type="submit" className="btn-primary w-full">
            <Calendar className="h-4 w-4" />
            Reserve Demo Seat
          </button>
        </form>
      </Modal>
    </div>
  );
}
