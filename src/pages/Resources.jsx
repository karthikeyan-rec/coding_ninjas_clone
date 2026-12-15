import React, { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  Code2,
  Mic,
  Compass,
  FileText,
  Clock,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { Modal } from '../components/Modal';
import { CTASection } from '../components/CTASection';

const RESOURCE_TABS = [
  { id: 'all', label: 'All Resources' },
  { id: 'articles', label: 'Programming Articles' },
  { id: 'tutorials', label: 'Tutorials' },
  { id: 'interviews', label: 'Interview Prep' },
  { id: 'coding', label: 'Coding Resources' },
  { id: 'career', label: 'Career Guidance' },
];

const RESOURCES = [
  {
    id: 'res-1',
    category: 'articles',
    categoryLabel: 'Programming Articles',
    icon: BookOpen,
    readTime: '7 min read',
    level: 'Beginner → Intermediate',
    title: 'Mastering Async/Await & Promises in Modern JavaScript',
    summary: 'Learn how the event loop, microtasks, and concurrent Promise combinators keep React apps snappy and bug-free.',
    highlights: [
      'Visualizing the call stack vs. microtask queue',
      'When to use Promise.all vs. Promise.allSettled',
      'Clean error-handling patterns with try/catch wrappers',
    ],
    relatedCourse: '/courses/software-development-with-genai',
  },
  {
    id: 'res-2',
    category: 'tutorials',
    categoryLabel: 'Tutorials',
    icon: Code2,
    readTime: '12 min guide',
    level: 'Intermediate',
    title: 'Build a Production RAG Chatbot Step by Step',
    summary: 'From document chunking and hybrid vector search to grounded citations and latency evaluation in under an hour.',
    highlights: [
      'Choosing chunk overlap and embedding dimensions',
      'Combining BM25 keyword matches with cosine similarity',
      'Returning inline source citations to reduce hallucinations',
    ],
    relatedCourse: '/courses/generative-ai-and-multi-agent-systems',
  },
  {
    id: 'res-3',
    category: 'interviews',
    categoryLabel: 'Interview Prep',
    icon: Mic,
    readTime: '10 min read',
    level: 'Interview Essential',
    title: '15 Dynamic Programming Patterns Every SDE Must Know',
    summary: 'Stop memorizing solutions — recognize knapsack, LIS, interval DP, and tree DP templates in minutes.',
    highlights: [
      'Converting memoized recursion into bottom-up tables',
      'Space-optimization tricks using rolling 1D arrays',
      'Checklist of top company online-assessment edge cases',
    ],
    relatedCourse: '/courses/data-structures-and-algorithms',
  },
  {
    id: 'res-4',
    category: 'coding',
    categoryLabel: 'Coding Resources',
    icon: FileText,
    readTime: 'Cheat Sheet',
    level: 'All Levels',
    title: 'SQL Window Functions & CTEs Quick Reference',
    summary: 'Practical copy-ready templates for ROW_NUMBER, RANK, LAG/LEAD, moving averages, and cohort retention queries.',
    highlights: [
      'PARTITION BY vs. GROUP BY mental model',
      'Top-N per category queries without slow subqueries',
      'Running totals and month-over-month growth formulas',
    ],
    relatedCourse: '/courses/data-analytics-with-genai',
  },
  {
    id: 'res-5',
    category: 'career',
    categoryLabel: 'Career Guidance',
    icon: Compass,
    readTime: '8 min read',
    level: 'Students & Switchers',
    title: 'How to Build a GitHub Portfolio That Gets Interviews',
    summary: 'Turn classroom repositories into recruiter-ready case studies with crisp READMEs, live demos, and clean commits.',
    highlights: [
      'Writing impact-driven project problem statements',
      'Structuring architecture diagrams and screenshots',
      'Highlighting measurable performance or UX outcomes',
    ],
    relatedCourse: '/courses/advanced-certification-in-software-development',
  },
  {
    id: 'res-6',
    category: 'tutorials',
    categoryLabel: 'Tutorials',
    icon: Code2,
    readTime: '9 min guide',
    level: 'Beginner Friendly',
    title: 'OWASP Top 10 Defense Checklist for Web Developers',
    summary: 'Protect your React and Node.js applications against XSS, CSRF, broken access control, and injection flaws.',
    highlights: [
      'Parameterized SQL queries and input validation',
      'Safe cookie flags (HttpOnly, SameSite, Secure)',
      'Rate-limiting authentication endpoints properly',
    ],
    relatedCourse: '/courses/cybersecurity-and-ethical-hacking',
  },
];

export function Resources() {
  const [activeTab, setActiveTab] = useState('all');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    document.title = 'Learning Resources — NinjaTech Academy (Demo)';
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return RESOURCES.filter((item) => {
      if (activeTab !== 'all' && item.category !== activeTab) return false;
      if (q) {
        return `${item.title} ${item.summary} ${item.categoryLabel}`.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeTab, query]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <section className="bg-hero-mesh text-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3 py-1 text-xs font-semibold text-orange-200 mb-3">
            <BookOpen className="h-3.5 w-3.5" />
            Free Demo Library
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">Learning Resources</h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Explore curated programming articles, step-by-step tutorials, interview preparation guides, coding cheat sheets, and career playbooks.
          </p>
          <div className="mt-7 max-w-xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search articles, tutorials, SQL, DP, RAG..."
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2 mb-8">
          {RESOURCE_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                activeTab === tab.id
                  ? 'bg-[#101828] text-white'
                  : 'border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#F36A21]/50 hover:text-[#F36A21]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#CBD5E1] bg-white p-12 text-center">
            <p className="text-lg font-bold text-[#101828]">No resources match your search</p>
            <button
              type="button"
              onClick={() => {
                setActiveTab('all');
                setQuery('');
              }}
              className="btn-primary mt-4"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((res) => {
              const Icon = res.icon;
              return (
                <article
                  key={res.id}
                  className="group flex flex-col rounded-2xl border border-[#E5E7EB] bg-white p-6 transition-all hover:-translate-y-0.5 hover:border-[#F36A21]/40 hover:shadow-lg hover:shadow-slate-900/6"
                >
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#FFF3EC] text-[#F36A21]">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#667085]">
                      <Clock className="h-3.5 w-3.5" />
                      {res.readTime}
                    </span>
                  </div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F36A21]">
                    {res.categoryLabel} · {res.level}
                  </span>
                  <h2 className="mt-1.5 text-lg font-bold text-[#101828] group-hover:text-[#F36A21] transition-colors">
                    {res.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#667085] leading-relaxed">{res.summary}</p>
                  <div className="mt-auto pt-5">
                    <button
                      type="button"
                      onClick={() => setSelected(res)}
                      className="btn-secondary w-full !py-2.5"
                    >
                      Read Summary
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <CTASection />

      <Modal
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || ''}
        subtitle={selected ? `${selected.categoryLabel} · ${selected.readTime} (Demo Summary)` : ''}
      >
        {selected && (
          <div className="space-y-4">
            <p className="text-sm text-[#344054] leading-relaxed">{selected.summary}</p>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#667085] mb-2">
                What You&rsquo;ll Learn
              </h3>
              <ul className="space-y-2">
                {selected.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-[#344054]">
                    <CheckCircle2 className="h-4 w-4 text-[#16A34A] shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
              <Link
                to={selected.relatedCourse}
                onClick={() => setSelected(null)}
                className="btn-primary flex-1"
              >
                Explore Related Course
                <ArrowRight className="h-4 w-4" />
              </Link>
              <button type="button" onClick={() => setSelected(null)} className="btn-secondary">
                Close
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
