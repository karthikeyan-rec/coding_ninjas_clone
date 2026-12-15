import React, { useState, useRef, useEffect } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ChevronDown,
  Menu,
  X,
  Code2,
  BarChart3,
  BrainCircuit,
  Sparkles,
  Binary,
  ShieldCheck,
  LayoutDashboard,
  LogOut,
  ArrowRight,
  BookOpen,
  Users,
  Trophy,
  Compass,
  HelpCircle,
  MessageSquare,
  FileText,
  Globe,
  Mic,
  HeartHandshake,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { BrandLogo } from '../assets/BrandLogo';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const COURSE_DROPDOWN_ITEMS = [
  { label: 'Software Development', desc: 'Full-Stack, React, Node & GenAI', to: '/courses?category=software-development', icon: Code2 },
  { label: 'Data Analytics', desc: 'SQL, Power BI, Excel & Python', to: '/courses?category=data-analytics', icon: BarChart3 },
  { label: 'Data Science', desc: 'ML, Statistics, NLP & MLOps', to: '/courses?category=data-science', icon: BrainCircuit },
  { label: 'Generative AI', desc: 'LLMs, RAG & Multi-Agent Systems', to: '/courses?category=generative-ai', icon: Sparkles },
  { label: 'Data Structures & Algo', desc: 'C++, Java & Python Interview Prep', to: '/courses?category=dsa', icon: Binary },
  { label: 'Cybersecurity', desc: 'OWASP, Network Defense & SOC', to: '/courses?category=cybersecurity', icon: ShieldCheck },
];

const RESOURCES_DROPDOWN_ITEMS = [
  { label: 'Resources Library', desc: 'Articles, tutorials & cheat sheets', to: '/resources', icon: FileText },
  { label: 'About the Platform', desc: 'Mission, approach & timeline', to: '/about', icon: BookOpen },
  { label: 'AI Learning Suite', desc: 'Built-in copilots & interview prep', to: '/#ai-learning', icon: Sparkles },
  { label: 'Frequently Asked Questions', desc: 'Admissions, certs & support', to: '/#faq', icon: HelpCircle },
  { label: 'Contact & Advising', desc: 'Reach out to our demo team', to: '/contact', icon: MessageSquare },
];

const COMMUNITY_DROPDOWN_ITEMS = [
  { label: 'Community Hub', desc: 'Events, discussions & clubs', to: '/community', icon: Users },
  { label: 'Workshops & Hackathons', desc: 'Hands-on sprints & team builds', to: '/community', icon: Globe },
  { label: 'Industry Talks & AMAs', desc: 'Learn from practicing engineers', to: '/#community', icon: Mic },
  { label: 'Student Success Stories', desc: 'Sample learner outcomes', to: '/#testimonials', icon: HeartHandshake },
];

const PRIMARY_LINKS = [
  { label: 'Job Bootcamp', to: '/courses?audience=working-professionals', icon: Trophy },
  { label: 'Certification', to: '/courses?audience=college-students', icon: BookOpen },
  { label: 'Practice', to: '/#ai-learning', icon: Compass },
];

export function Navbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccordion, setMobileAccordion] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { showToast } = useToast();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        setOpenMenu(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
  }, [location.pathname, location.search, location.hash]);

  const handleNavLinkClick = (e, to) => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileAccordion(null);
    if (to.startsWith('/#')) {
      e.preventDefault();
      const id = to.slice(2);
      if (location.pathname !== '/') {
        navigate(`/#${id}`);
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 180);
      } else {
        navigate(`/#${id}`, { replace: true });
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const toggleMobileAccordion = (name) => {
    setMobileAccordion((prev) => (prev === name ? null : name));
  };

  const handleLogout = () => {
    logout();
    setOpenMenu(null);
    setMobileOpen(false);
    showToast('Logged out of demo session.', 'info');
    navigate('/');
  };

  const isCoursesActive =
    location.pathname.startsWith('/courses') && !location.search.includes('audience=');
  const isResourcesActive =
    location.pathname === '/resources' ||
    location.pathname === '/about' ||
    location.pathname === '/contact' ||
    location.hash === '#faq';
  const isCommunityActive =
    location.pathname === '/community' ||
    location.hash === '#community' ||
    location.hash === '#testimonials';

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b transition-all duration-200 ${
        scrolled
          ? 'border-[#E5E7EB] bg-white/95 shadow-sm shadow-slate-900/5 backdrop-blur-md'
          : 'border-[#E5E7EB]/80 bg-white'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link to="/" className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F36A21] rounded-lg">
          <BrandLogo />
        </Link>

        {/* Center: Desktop Nav */}
        <nav ref={navRef} className="hidden lg:flex items-center gap-1" aria-label="Main Navigation">
          {/* Courses Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('courses')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('courses')}
              aria-expanded={openMenu === 'courses'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isCoursesActive || openMenu === 'courses'
                  ? 'text-[#F36A21] bg-[#FFF3EC]'
                  : 'text-[#344054] hover:text-[#101828] hover:bg-[#F8FAFC]'
              }`}
            >
              Courses
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${openMenu === 'courses' ? 'rotate-180 text-[#F36A21]' : ''}`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'courses' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-[540px] z-50"
                >
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-3 shadow-2xl shadow-slate-900/12">
                    <div className="mb-2 flex items-center justify-between px-3 pt-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#667085]">
                        Explore Learning Tracks
                      </span>
                      <Link
                        to="/courses"
                        onClick={() => setOpenMenu(null)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#F36A21] hover:underline"
                      >
                        View all <ArrowRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {COURSE_DROPDOWN_ITEMS.map(({ label, desc, to, icon: Icon }) => (
                        <Link
                          key={label}
                          to={to}
                          role="menuitem"
                          onClick={() => setOpenMenu(null)}
                          className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FFF9F5]"
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#344054] border border-[#E5E7EB] group-hover:border-[#F36A21]/30 group-hover:bg-[#FFF3EC] group-hover:text-[#F36A21] transition-colors">
                            <Icon className="h-4 w-4" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#101828] group-hover:text-[#F36A21] transition-colors truncate">
                              {label}
                            </p>
                            <p className="text-xs text-[#667085] truncate">{desc}</p>
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Primary Single Links */}
          {PRIMARY_LINKS.map((item) => {
            const isHash = item.to.startsWith('/#');
            const isActive = isHash
              ? location.hash === `#${item.to.slice(2)}`
              : (item.to.includes('working-professionals') && location.search.includes('working-professionals')) ||
                (item.to.includes('college-students') && location.search.includes('college-students'));

            return (
              <NavLink
                key={item.label}
                to={item.to}
                onClick={(e) => handleNavLinkClick(e, item.to)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-[#F36A21] bg-[#FFF3EC]'
                    : 'text-[#344054] hover:bg-[#F8FAFC] hover:text-[#101828]'
                }`}
              >
                {item.label}
              </NavLink>
            );
          })}

          {/* Resources Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('resources')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('resources')}
              aria-expanded={openMenu === 'resources'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isResourcesActive || openMenu === 'resources'
                  ? 'text-[#F36A21] bg-[#FFF3EC]'
                  : 'text-[#344054] hover:text-[#101828] hover:bg-[#F8FAFC]'
              }`}
            >
              Resources
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${openMenu === 'resources' ? 'rotate-180 text-[#F36A21]' : ''}`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'resources' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  className="absolute left-0 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-2xl shadow-slate-900/12">
                    {RESOURCES_DROPDOWN_ITEMS.map(({ label, desc, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        role="menuitem"
                        onClick={(e) => handleNavLinkClick(e, to)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FFF9F5]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#344054] border border-[#E5E7EB] group-hover:border-[#F36A21]/30 group-hover:bg-[#FFF3EC] group-hover:text-[#F36A21] transition-colors">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#101828] group-hover:text-[#F36A21] transition-colors truncate">
                            {label}
                          </p>
                          <p className="text-xs text-[#667085] truncate">{desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Community Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setOpenMenu('community')}
            onMouseLeave={() => setOpenMenu(null)}
          >
            <button
              type="button"
              onClick={() => toggleMenu('community')}
              aria-expanded={openMenu === 'community'}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isCommunityActive || openMenu === 'community'
                  ? 'text-[#F36A21] bg-[#FFF3EC]'
                  : 'text-[#344054] hover:text-[#101828] hover:bg-[#F8FAFC]'
              }`}
            >
              Community
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${openMenu === 'community' ? 'rotate-180 text-[#F36A21]' : ''}`}
              />
            </button>

            <AnimatePresence>
              {openMenu === 'community' && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.16 }}
                  role="menu"
                  className="absolute right-0 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-2xl border border-[#E5E7EB] bg-white p-2 shadow-2xl shadow-slate-900/12">
                    {COMMUNITY_DROPDOWN_ITEMS.map(({ label, desc, to, icon: Icon }) => (
                      <Link
                        key={label}
                        to={to}
                        role="menuitem"
                        onClick={(e) => handleNavLinkClick(e, to)}
                        className="group flex items-start gap-3 rounded-xl p-2.5 transition-colors hover:bg-[#FFF9F5]"
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#F8FAFC] text-[#344054] border border-[#E5E7EB] group-hover:border-[#F36A21]/30 group-hover:bg-[#FFF3EC] group-hover:text-[#F36A21] transition-colors">
                          <Icon className="h-4 w-4" />
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#101828] group-hover:text-[#F36A21] transition-colors truncate">
                            {label}
                          </p>
                          <p className="text-xs text-[#667085] truncate">{desc}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </nav>

        {/* Right: Auth / Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {isAuthenticated ? (
            <>
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-2 text-sm font-semibold text-[#101828] hover:border-[#F36A21] hover:text-[#F36A21] transition-colors"
              >
                <LayoutDashboard className="h-4 w-4 text-[#F36A21]" />
                <span>{user?.name?.split(' ')[0] || 'Dashboard'}</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[#667085] hover:bg-rose-50 hover:text-rose-600 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                  location.pathname === '/login'
                    ? 'bg-[#FFF3EC] text-[#F36A21]'
                    : 'text-[#344054] hover:bg-[#F8FAFC] hover:text-[#101828]'
                }`}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className={`rounded-lg border px-3.5 py-2 text-sm font-semibold transition-colors ${
                  location.pathname === '/signup'
                    ? 'border-[#F36A21] bg-[#FFF3EC] text-[#F36A21]'
                    : 'border-[#E5E7EB] text-[#101828] hover:border-[#F36A21] hover:text-[#F36A21]'
                }`}
              >
                Sign Up
              </Link>
              <Link to="/courses" className="btn-primary !py-2 !px-4 !text-sm">
                Get Started
              </Link>
            </>
          )}
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#E5E7EB] text-[#101828] hover:bg-[#F8FAFC] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden overflow-hidden border-t border-[#E5E7EB] bg-white shadow-xl"
          >
            <div className="mx-auto max-w-7xl space-y-1 px-4 py-4">
              {/* Mobile Courses Accordion */}
              <button
                type="button"
                onClick={() => toggleMobileAccordion('courses')}
                aria-expanded={mobileAccordion === 'courses'}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F8FAFC]"
              >
                <span>Courses</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#667085] transition-transform ${mobileAccordion === 'courses' ? 'rotate-180 text-[#F36A21]' : ''}`}
                />
              </button>
              {mobileAccordion === 'courses' && (
                <div className="ml-2 grid gap-1 border-l-2 border-[#F36A21]/25 pl-3 pb-2">
                  {COURSE_DROPDOWN_ITEMS.map(({ label, to }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={(e) => handleNavLinkClick(e, to)}
                      className="rounded-lg px-2.5 py-2 text-sm text-[#344054] hover:bg-[#FFF3EC] hover:text-[#F36A21]"
                    >
                      {label}
                    </Link>
                  ))}
                  <Link
                    to="/courses"
                    onClick={(e) => handleNavLinkClick(e, '/courses')}
                    className="rounded-lg px-2.5 py-2 text-sm font-semibold text-[#F36A21]"
                  >
                    Browse All Courses →
                  </Link>
                </div>
              )}

              {/* Primary Single Links */}
              {PRIMARY_LINKS.map((item) => (
                <Link
                  key={item.label}
                  to={item.to}
                  onClick={(e) => handleNavLinkClick(e, item.to)}
                  className="block rounded-xl px-3 py-2.5 text-sm font-semibold text-[#344054] hover:bg-[#F8FAFC] hover:text-[#101828]"
                >
                  {item.label}
                </Link>
              ))}

              {/* Mobile Resources Accordion */}
              <button
                type="button"
                onClick={() => toggleMobileAccordion('resources')}
                aria-expanded={mobileAccordion === 'resources'}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F8FAFC]"
              >
                <span>Resources</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#667085] transition-transform ${mobileAccordion === 'resources' ? 'rotate-180 text-[#F36A21]' : ''}`}
                />
              </button>
              {mobileAccordion === 'resources' && (
                <div className="ml-2 grid gap-1 border-l-2 border-[#F36A21]/25 pl-3 pb-2">
                  {RESOURCES_DROPDOWN_ITEMS.map(({ label, to }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={(e) => handleNavLinkClick(e, to)}
                      className="rounded-lg px-2.5 py-2 text-sm text-[#344054] hover:bg-[#FFF3EC] hover:text-[#F36A21]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              {/* Mobile Community Accordion */}
              <button
                type="button"
                onClick={() => toggleMobileAccordion('community')}
                aria-expanded={mobileAccordion === 'community'}
                className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[#101828] hover:bg-[#F8FAFC]"
              >
                <span>Community</span>
                <ChevronDown
                  className={`h-4 w-4 text-[#667085] transition-transform ${mobileAccordion === 'community' ? 'rotate-180 text-[#F36A21]' : ''}`}
                />
              </button>
              {mobileAccordion === 'community' && (
                <div className="ml-2 grid gap-1 border-l-2 border-[#F36A21]/25 pl-3 pb-2">
                  {COMMUNITY_DROPDOWN_ITEMS.map(({ label, to }) => (
                    <Link
                      key={label}
                      to={to}
                      onClick={(e) => handleNavLinkClick(e, to)}
                      className="rounded-lg px-2.5 py-2 text-sm text-[#344054] hover:bg-[#FFF3EC] hover:text-[#F36A21]"
                    >
                      {label}
                    </Link>
                  ))}
                </div>
              )}

              <div className="pt-3 mt-2 border-t border-[#E5E7EB] flex flex-col gap-2">
                {isAuthenticated ? (
                  <>
                    <Link
                      to="/dashboard"
                      onClick={() => setMobileOpen(false)}
                      className="btn-primary w-full"
                    >
                      <LayoutDashboard className="h-4 w-4" />
                      Go to Dashboard
                    </Link>
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="btn-secondary w-full text-rose-600"
                    >
                      <LogOut className="h-4 w-4" />
                      Logout
                    </button>
                  </>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link
                      to="/login"
                      onClick={() => setMobileOpen(false)}
                      className="btn-secondary w-full"
                    >
                      Login
                    </Link>
                    <Link
                      to="/signup"
                      onClick={() => setMobileOpen(false)}
                      className="btn-primary w-full"
                    >
                      Sign Up
                    </Link>
                  </div>
                )}
                {!isAuthenticated && (
                  <Link
                    to="/courses"
                    onClick={() => setMobileOpen(false)}
                    className="btn-secondary w-full"
                  >
                    Get Started
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
