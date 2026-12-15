import React, { useMemo, useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { SlidersHorizontal, ArrowUpDown, FolderKanban, ChevronDown } from 'lucide-react';
import { SearchBar } from '../components/SearchBar';
import { CourseGrid } from '../components/CourseGrid';
import {
  COURSE_CATEGORIES,
  DURATION_FILTERS,
  DIFFICULTY_FILTERS,
  PRICE_FILTERS,
  RATING_FILTERS,
} from '../data/categories';
import { COURSES } from '../data/courses';

export function Courses({ routeCategory }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialCategory = routeCategory || searchParams.get('category') || 'all';
  const initialAudience = searchParams.get('audience') || 'all';

  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState('all');
  const [audience, setAudience] = useState(initialAudience);
  const [difficulty, setDifficulty] = useState('all');
  const [duration, setDuration] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [minRating, setMinRating] = useState('all');
  const [sortBy, setSortBy] = useState('popular');
  const [visibleCount, setVisibleCount] = useState(12);
  const [mobileCatOpen, setMobileCatOpen] = useState(false);

  const activeCategoryObj = useMemo(
    () => COURSE_CATEGORIES.find((c) => c.id === category) || COURSE_CATEGORIES[0],
    [category]
  );

  useEffect(() => {
    document.title =
      category === 'all'
        ? `Explore All ${COURSES.length} Courses — NinjaTech Academy (Demo)`
        : `${activeCategoryObj.label} Courses — NinjaTech Academy (Demo)`;
  }, [category, activeCategoryObj.label]);

  useEffect(() => {
    const nextCat = routeCategory || searchParams.get('category') || 'all';
    setCategory(nextCat);
    setSubcategory('all');
    setAudience(searchParams.get('audience') || 'all');
    setVisibleCount(12);
  }, [routeCategory, searchParams]);

  const categoryCounts = useMemo(() => {
    const counts = { all: COURSES.length };
    for (const c of COURSES) {
      counts[c.category] = (counts[c.category] || 0) + 1;
    }
    return counts;
  }, []);

  const handleCategoryChange = (next) => {
    setCategory(next);
    setSubcategory('all');
    setMobileCatOpen(false);
    if (routeCategory) {
      navigate(next === 'all' ? '/courses' : `/courses/${next}`);
      return;
    }
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('category');
    else params.set('category', next);
    setSearchParams(params, { replace: true });
  };

  const handleAudienceChange = (next) => {
    setAudience(next);
    const params = new URLSearchParams(searchParams);
    if (next === 'all') params.delete('audience');
    else params.set('audience', next);
    setSearchParams(params, { replace: true });
  };

  const resetAll = () => {
    setQuery('');
    setCategory('all');
    setSubcategory('all');
    setAudience('all');
    setDifficulty('all');
    setDuration('all');
    setPriceRange('all');
    setMinRating('all');
    setSortBy('popular');
    setVisibleCount(12);
    if (routeCategory) {
      navigate('/courses');
    } else {
      setSearchParams({}, { replace: true });
    }
  };

  const hasActiveFilters =
    query ||
    category !== 'all' ||
    subcategory !== 'all' ||
    audience !== 'all' ||
    difficulty !== 'all' ||
    duration !== 'all' ||
    priceRange !== 'all' ||
    minRating !== 'all';

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COURSES.filter((course) => {
      if (category !== 'all' && course.category !== category) return false;
      if (subcategory !== 'all' && course.subcategory !== subcategory) return false;
      if (audience !== 'all' && course.audience !== audience) return false;
      if (difficulty !== 'all' && !course.level.toLowerCase().includes(difficulty)) return false;
      if (duration === 'short' && course.durationMonths > 4) return false;
      if (duration === 'medium' && (course.durationMonths < 5 || course.durationMonths > 6)) return false;
      if (duration === 'long' && course.durationMonths < 7) return false;
      if (priceRange === 'under-5000' && course.price >= 5000) return false;
      if (priceRange === '5000-15000' && (course.price < 5000 || course.price > 15000)) return false;
      if (priceRange === 'above-15000' && course.price <= 15000) return false;
      if (minRating !== 'all' && course.rating < Number(minRating)) return false;
      if (q) {
        const hay = `${course.title} ${course.categoryLabel} ${course.subcategory} ${course.shortDescription} ${course.level} ${course.skills.join(' ')} ${course.technologies.join(' ')}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'az') return a.title.localeCompare(b.title);
      if (sortBy === 'za') return b.title.localeCompare(a.title);
      if (sortBy === 'duration') return a.durationMonths - b.durationMonths;
      if (sortBy === 'rating') return b.rating - a.rating || b.popularity - a.popularity;
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      return b.popularity - a.popularity;
    });
  }, [query, category, subcategory, audience, difficulty, duration, priceRange, minRating, sortBy]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-20">
      {/* Header Band */}
      <section className="bg-hero-mesh text-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center rounded-full border border-orange-400/30 bg-[#F36A21]/15 px-3 py-1 text-xs font-semibold text-orange-200 mb-3">
            {COURSES.length} Programs · 14 Domains (Demo Catalog)
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight">
            {category === 'all' ? 'Find Your Next Career Track' : activeCategoryObj.label}
          </h1>
          <p className="mt-3 max-w-2xl text-base text-slate-300">
            Search and combine category, subcategory, difficulty, duration, price, and rating filters across our expanded demo curriculum.
          </p>

          <div className="mt-7 max-w-2xl">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder="Search by title, React, Python, SQL, AWS, Docker, GenAI, DSA..."
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Category Sidebar */}
          <aside className="lg:col-span-3">
            <div className="rounded-2xl border border-[#E5E7EB] bg-white p-4 shadow-xs lg:sticky lg:top-24">
              <button
                type="button"
                onClick={() => setMobileCatOpen((o) => !o)}
                className="flex w-full items-center justify-between lg:cursor-default"
              >
                <span className="inline-flex items-center gap-2 text-sm font-extrabold text-[#101828]">
                  <FolderKanban className="h-4 w-4 text-[#F36A21]" />
                  Categories (14)
                </span>
                <ChevronDown
                  className={`h-4 w-4 text-[#667085] lg:hidden transition-transform ${mobileCatOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <div className={`mt-3 space-y-1 ${mobileCatOpen ? 'block' : 'hidden lg:block'}`}>
                {COURSE_CATEGORIES.map((cat) => {
                  const active = category === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleCategoryChange(cat.id)}
                      className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-medium transition-colors ${
                        active
                          ? 'bg-[#FFF3EC] font-bold text-[#F36A21]'
                          : 'text-[#344054] hover:bg-[#F8FAFC] hover:text-[#101828]'
                      }`}
                    >
                      <span className="truncate">{cat.label}</span>
                      <span
                        className={`ml-2 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          active ? 'bg-[#F36A21] text-white' : 'bg-[#F1F5F9] text-[#667085]'
                        }`}
                      >
                        {categoryCounts[cat.id] || 0}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* Main Catalog Content */}
          <div className="lg:col-span-9">
            {/* Subcategory Pills */}
            {activeCategoryObj.subcategories?.length > 0 && (
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#667085] mr-1">
                  Subcategory:
                </span>
                <button
                  type="button"
                  onClick={() => setSubcategory('all')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    subcategory === 'all'
                      ? 'bg-[#101828] text-white'
                      : 'border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#F36A21]'
                  }`}
                >
                  All {activeCategoryObj.label}
                </button>
                {activeCategoryObj.subcategories.map((sub) => (
                  <button
                    key={sub}
                    type="button"
                    onClick={() => setSubcategory(sub)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      subcategory === sub
                        ? 'bg-[#F36A21] text-white'
                        : 'border border-[#E5E7EB] bg-white text-[#475467] hover:border-[#F36A21]'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            )}

            {/* Multi-Filter & Sort Toolbar */}
            <div className="mb-6 rounded-2xl border border-[#E5E7EB] bg-white p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#667085] mr-1">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Filters
                </span>

                <select
                  aria-label="Filter by difficulty"
                  value={difficulty}
                  onChange={(e) => setDifficulty(e.target.value)}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                >
                  {DIFFICULTY_FILTERS.map((df) => (
                    <option key={df.id} value={df.id}>
                      {df.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by duration"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                >
                  {DURATION_FILTERS.map((df) => (
                    <option key={df.id} value={df.id}>
                      {df.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by price"
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                >
                  {PRICE_FILTERS.map((pf) => (
                    <option key={pf.id} value={pf.id}>
                      {pf.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by rating"
                  value={minRating}
                  onChange={(e) => setMinRating(e.target.value)}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                >
                  {RATING_FILTERS.map((rf) => (
                    <option key={rf.id} value={rf.id}>
                      {rf.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by audience"
                  value={audience}
                  onChange={(e) => handleAudienceChange(e.target.value)}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                >
                  <option value="all">All Learners</option>
                  <option value="working-professionals">Working Professionals</option>
                  <option value="college-students">College Students</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#F1F5F9] pt-3">
                <div className="flex items-center gap-3">
                  <p className="text-sm text-[#667085]">
                    Showing <span className="font-bold text-[#101828]">{filtered.length}</span> of{' '}
                    <span className="font-semibold text-[#344054]">{COURSES.length}</span> courses
                  </p>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAll}
                      className="text-xs font-semibold text-[#F36A21] hover:underline"
                    >
                      Clear all filters
                    </button>
                  )}
                </div>

                <div className="inline-flex items-center gap-1.5">
                  <ArrowUpDown className="h-3.5 w-3.5 text-[#667085]" />
                  <select
                    aria-label="Sort courses"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] px-2.5 py-1.5 text-xs sm:text-sm font-medium text-[#101828] outline-none focus:border-[#F36A21]"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="rating">Highest Rated</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="az">Title (A → Z)</option>
                    <option value="za">Title (Z → A)</option>
                    <option value="duration">Shortest First</option>
                  </select>
                </div>
              </div>
            </div>

            <CourseGrid courses={filtered.slice(0, visibleCount)} onReset={resetAll} />

            {visibleCount < filtered.length && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((prev) => prev + 12)}
                  className="btn-secondary !px-8 !py-3"
                >
                  Load More ({filtered.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
