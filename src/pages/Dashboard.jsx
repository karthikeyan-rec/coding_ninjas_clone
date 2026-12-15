import React, { useState, useEffect } from 'react';
import { Link, useNavigate, Navigate } from 'react-router-dom';
import {
  LayoutDashboard,
  BookOpen,
  TrendingUp,
  FolderGit2,
  Award,
  User,
  LogOut,
  CheckCircle2,
  PlayCircle,
  Save,
  ArrowRight,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCourses } from '../context/CourseContext';
import { useToast } from '../context/ToastContext';
import { CourseThumbnail } from '../assets/CourseThumbnail';

const SIDEBAR_ITEMS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'courses', label: 'My Courses', icon: BookOpen },
  { id: 'progress', label: 'Learning Progress', icon: TrendingUp },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'certificates', label: 'Certificates', icon: Award },
  { id: 'profile', label: 'Profile', icon: User },
];

export function Dashboard() {
  const { user, isAuthenticated, updateProfile, logout } = useAuth();
  const { enrollments, projects, advanceCourseProgress } = useCourses();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [tab, setTab] = useState('overview');
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  useEffect(() => {
    document.title = 'Student Dashboard — NinjaTech Academy (Demo)';
  }, []);

  useEffect(() => {
    if (user) {
      setProfileForm({ name: user.name || '', email: user.email || '', phone: user.phone || '' });
    }
  }, [user]);

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: '/dashboard' }} replace />;
  }

  const totalLessonsCompleted = enrollments.reduce((sum, e) => sum + e.lessonsCompleted, 0);
  const completedCourses = enrollments.filter((e) => e.progress >= 100);
  const inProgressCourses = enrollments.filter((e) => e.progress < 100);
  const avgProgress =
    enrollments.length > 0
      ? Math.round(enrollments.reduce((sum, e) => sum + e.progress, 0) / enrollments.length)
      : 0;
  const certificatesEarned = completedCourses;

  const recentActivity = [
    ...enrollments.slice(0, 3).map((e) => ({
      id: `act-${e.courseId}`,
      title: e.progress >= 100 ? `Completed ${e.course.title}` : `Studying ${e.course.title}`,
      meta: `${e.lessonsCompleted}/${e.totalLessons} lessons · Enrolled ${e.enrolledAt}`,
      badge: e.progress >= 100 ? 'Completed' : `${e.progress}%`,
      tone: e.progress >= 100 ? 'bg-emerald-50 text-[#16A34A]' : 'bg-[#FFF3EC] text-[#F36A21]',
    })),
    ...projects.slice(0, 2).map((p) => ({
      id: `act-${p.id}`,
      title: `Project: ${p.name}`,
      meta: `${p.course} · ${p.submittedAt}`,
      badge: p.status,
      tone: p.status === 'Completed' ? 'bg-emerald-50 text-[#16A34A]' : 'bg-blue-50 text-blue-700',
    })),
  ];

  const handleContinue = (item) => {
    advanceCourseProgress(item.courseId);
    showToast(`Completed 2 more demo lessons in "${item.course.title}"!`, 'success');
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) {
      showToast('Name cannot be empty.', 'error');
      return;
    }
    updateProfile({
      name: profileForm.name.trim(),
      phone: profileForm.phone.trim(),
    });
    showToast('Profile updated in local demo session.', 'success');
  };

  const handleLogout = () => {
    logout();
    showToast('Logged out of demo dashboard.', 'info');
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] py-8 sm:py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Sidebar */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs lg:sticky lg:top-24">
              <div className="flex items-center gap-3 border-b border-[#F1F5F9] pb-4 mb-3 px-2">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#F36A21] to-[#D94E0A] text-sm font-bold text-white">
                  {(user?.name || 'SD').slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#101828] truncate">{user?.name}</p>
                  <p className="text-xs text-[#667085] truncate">{user?.email}</p>
                </div>
              </div>

              <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar" aria-label="Dashboard Navigation">
                {SIDEBAR_ITEMS.map(({ id, label, icon: Icon }) => {
                  const active = tab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#FFF3EC] text-[#F36A21]'
                          : 'text-[#475467] hover:bg-[#F8FAFC] hover:text-[#101828]'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" />
                      <span>{label}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex shrink-0 items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors lg:mt-2 lg:border-t lg:border-[#F1F5F9] lg:pt-3"
                >
                  <LogOut className="h-4 w-4 shrink-0" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-6">
            {/* Header Banner */}
            <div className="rounded-2xl bg-hero-mesh p-6 sm:p-7 text-white shadow-md">
              <p className="text-xs font-semibold uppercase tracking-wider text-orange-300 mb-1">
                Student Learning Workspace (Demo)
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold">
                Welcome Back, {user?.name?.split(' ')[0] || 'Student'}!
              </h1>
              <p className="mt-1.5 text-sm text-slate-300">
                Track your enrolled courses, bump lesson progress, review projects, and inspect earned certificates.
              </p>
            </div>

            {/* OVERVIEW */}
            {tab === 'overview' && (
              <>
                <div className="grid grid-cols-2 gap-4 xl:grid-cols-5">
                  {[
                    { label: 'Enrolled Courses', value: enrollments.length, icon: BookOpen, color: 'text-[#F36A21] bg-[#FFF3EC]' },
                    { label: 'Completed Courses', value: completedCourses.length, icon: CheckCircle2, color: 'text-[#16A34A] bg-emerald-50' },
                    { label: 'In Progress', value: inProgressCourses.length, icon: TrendingUp, color: 'text-blue-600 bg-blue-50' },
                    { label: 'Completed Lessons', value: totalLessonsCompleted, icon: PlayCircle, color: 'text-amber-600 bg-amber-50' },
                    { label: 'Certificates Earned', value: certificatesEarned.length, icon: Award, color: 'text-violet-600 bg-violet-50' },
                  ].map(({ label, value, icon: Icon, color }) => (
                    <div key={label} className="rounded-2xl border border-[#E5E7EB] bg-white p-4">
                      <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl mb-2.5 ${color}`}>
                        <Icon className="h-4 w-4" />
                      </span>
                      <p className="text-2xl font-extrabold text-[#101828]">{value}</p>
                      <p className="text-xs font-medium text-[#667085] mt-0.5">{label}</p>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-lg font-extrabold text-[#101828]">Continue Learning</h2>
                    <button type="button" onClick={() => setTab('courses')} className="text-xs font-semibold text-[#F36A21] hover:underline">
                      View All →
                    </button>
                  </div>
                  <div className="space-y-4">
                    {enrollments.slice(0, 3).map((item) => (
                      <div key={item.courseId} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                        <div className="min-w-0 flex-1">
                          <h3 className="text-sm font-bold text-[#101828] truncate">{item.course.title}</h3>
                          <p className="text-xs text-[#667085] mt-0.5">
                            {item.lessonsCompleted} / {item.totalLessons} lessons completed
                          </p>
                          <div className="mt-2.5 h-2 w-full max-w-md rounded-full bg-slate-200 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${item.progress >= 100 ? 'bg-[#16A34A]' : 'bg-[#F36A21]'}`}
                              style={{ width: `${item.progress}%` }}
                            />
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleContinue(item)}
                          disabled={item.progress >= 100}
                          className="btn-primary !py-2 !px-4 !text-xs shrink-0 disabled:opacity-60 disabled:pointer-events-none"
                        >
                          <PlayCircle className="h-4 w-4" />
                          {item.progress >= 100 ? 'Completed' : 'Continue Learning'}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity */}
                <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                  <h2 className="text-lg font-extrabold text-[#101828] mb-4">Recent Activity</h2>
                  <div className="divide-y divide-[#F1F5F9]">
                    {recentActivity.map((act) => (
                      <div key={act.id} className="flex items-center justify-between gap-4 py-3 first:pt-0 last:pb-0">
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#101828] truncate">{act.title}</p>
                          <p className="text-xs text-[#667085] truncate">{act.meta}</p>
                        </div>
                        <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${act.tone}`}>
                          {act.badge}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* MY COURSES */}
            {tab === 'courses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-extrabold text-[#101828]">My Enrolled Courses</h2>
                  <Link to="/courses" className="text-sm font-semibold text-[#F36A21] hover:underline">
                    + Browse More
                  </Link>
                </div>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {enrollments.map((item) => (
                    <div key={item.courseId} className="overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white flex flex-col">
                      <CourseThumbnail
                        theme={item.course.theme}
                        iconName={item.course.iconName}
                        categoryLabel={item.course.categoryLabel}
                        badge={`${item.progress}%`}
                        className="h-36"
                      />
                      <div className="p-5 flex-1 flex flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-base font-bold text-[#101828]">{item.course.title}</h3>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                              item.progress >= 100
                                ? 'bg-emerald-50 text-[#16A34A]'
                                : item.progress <= 10
                                ? 'bg-blue-50 text-blue-700'
                                : 'bg-[#FFF3EC] text-[#F36A21]'
                            }`}
                          >
                            {item.progress >= 100 ? 'Completed' : item.progress <= 10 ? 'Just Started' : 'In Progress'}
                          </span>
                        </div>
                        <p className="text-xs text-[#667085] mt-1">
                          Enrolled {item.enrolledAt} · {item.lessonsCompleted}/{item.totalLessons} lessons
                        </p>
                        <div className="mt-3 h-2 w-full rounded-full bg-slate-100 overflow-hidden">
                          <div
                            className={`h-full rounded-full transition-all duration-300 ${item.progress >= 100 ? 'bg-[#16A34A]' : 'bg-[#F36A21]'}`}
                            style={{ width: `${item.progress}%` }}
                          />
                        </div>
                        <div className="mt-auto pt-4 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleContinue(item)}
                            disabled={item.progress >= 100}
                            className="btn-primary flex-1 !py-2 !text-xs disabled:opacity-60"
                          >
                            {item.progress >= 100 ? 'Completed' : 'Continue Learning'}
                          </button>
                          <Link
                            to={`/courses/${item.course.slug}`}
                            className="btn-secondary !py-2 !px-3 !text-xs"
                          >
                            Details
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* LEARNING PROGRESS */}
            {tab === 'progress' && (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-xl font-extrabold text-[#101828]">Learning Progress Overview</h2>
                  <span className="rounded-full bg-[#FFF3EC] px-3 py-1 text-xs font-bold text-[#F36A21]">
                    {avgProgress}% Average Completion
                  </span>
                </div>
                <div className="space-y-4">
                  {enrollments.map((item) => (
                    <div key={item.courseId} className="space-y-1.5">
                      <div className="flex items-center justify-between text-sm">
                        <span className="font-bold text-[#101828]">{item.course.title}</span>
                        <span className="font-bold text-[#F36A21]">{item.progress}%</span>
                      </div>
                      <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full transition-all duration-300 ${item.progress >= 100 ? 'bg-[#16A34A]' : 'bg-gradient-to-r from-[#F36A21] to-[#FF9B5A]'}`}
                          style={{ width: `${item.progress}%` }}
                        />
                      </div>
                      <p className="text-xs text-[#667085]">
                        {item.lessonsCompleted} of {item.totalLessons} demo modules marked complete
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PROJECTS */}
            {tab === 'projects' && (
              <div className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#101828]">My Projects</h2>
                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {projects.map((p) => {
                    const badgeClass =
                      p.status === 'Completed'
                        ? 'bg-emerald-50 text-[#16A34A]'
                        : p.status === 'In Review'
                        ? 'bg-amber-50 text-amber-700'
                        : 'bg-blue-50 text-blue-700';
                    return (
                      <div key={p.id} className="flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-5">
                        <div className="flex items-start justify-between gap-3 mb-2">
                          <h3 className="text-base font-bold text-[#101828]">{p.name}</h3>
                          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${badgeClass}`}>
                            {p.status}
                          </span>
                        </div>
                        <p className="text-xs font-medium text-[#F36A21] mb-2">{p.course}</p>
                        {p.description && (
                          <p className="text-sm text-[#667085] leading-relaxed">{p.description}</p>
                        )}
                        {p.technologies?.length > 0 && (
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {p.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[#E5E7EB] bg-[#F8FAFC] px-2 py-0.5 text-[11px] font-semibold text-[#344054]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        )}
                        <p className="mt-auto pt-4 text-xs text-[#667085]">
                          Submission: <span className="font-semibold text-[#344054]">{p.submittedAt}</span>
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CERTIFICATES */}
            {tab === 'certificates' && (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6">
                <h2 className="text-xl font-extrabold text-[#101828] mb-5">Certificates Earned (Demo)</h2>
                {certificatesEarned.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] p-10 text-center">
                    <Award className="mx-auto h-10 w-10 text-[#98A2B3] mb-3" />
                    <p className="font-bold text-[#101828]">No certificates unlocked yet</p>
                    <p className="text-sm text-[#667085] mt-1">
                      Reach 100% progress in any demo course to generate a completion certificate.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                    {certificatesEarned.map((cert) => (
                      <div
                        key={cert.courseId}
                        className="rounded-2xl border-2 border-[#F36A21]/25 bg-gradient-to-br from-[#FFF9F5] to-white p-6"
                      >
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#F36A21]">
                            Demo Certificate
                          </span>
                          <Award className="h-7 w-7 text-[#F36A21]" />
                        </div>
                        <p className="text-xs text-[#667085]">Awarded to</p>
                        <p className="text-lg font-extrabold text-[#101828]">{user?.name}</p>
                        <p className="mt-2 text-xs text-[#667085]">For completing</p>
                        <p className="text-sm font-bold text-[#101828]">{cert.course.title}</p>
                        <button
                          type="button"
                          onClick={() => showToast(`Verified demo certificate ID: NT-${cert.courseId.toUpperCase()}`, 'info')}
                          className="btn-secondary mt-5 w-full !py-2 !text-xs"
                        >
                          Verify Demo ID <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* PROFILE */}
            {tab === 'profile' && (
              <div className="rounded-2xl border border-[#E5E7EB] bg-white p-6 max-w-xl">
                <h2 className="text-xl font-extrabold text-[#101828] mb-5">Edit Demo Profile</h2>
                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div>
                    <label htmlFor="prof-name" className="block text-xs font-semibold text-[#344054] mb-1">
                      Full Name
                    </label>
                    <input
                      id="prof-name"
                      type="text"
                      value={profileForm.name}
                      onChange={(e) => setProfileForm((p) => ({ ...p, name: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-email" className="block text-xs font-semibold text-[#344054] mb-1">
                      Email Address
                    </label>
                    <input
                      id="prof-email"
                      type="email"
                      value={profileForm.email}
                      disabled
                      className="w-full rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-3.5 py-2.5 text-sm text-[#667085]"
                    />
                  </div>
                  <div>
                    <label htmlFor="prof-phone" className="block text-xs font-semibold text-[#344054] mb-1">
                      Phone Number
                    </label>
                    <input
                      id="prof-phone"
                      type="tel"
                      value={profileForm.phone}
                      onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                      className="w-full rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-sm outline-none focus:border-[#F36A21]"
                    />
                  </div>
                  <button type="submit" className="btn-primary">
                    <Save className="h-4 w-4" />
                    Save Profile Changes
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
