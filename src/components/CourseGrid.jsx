import React from 'react';
import { CourseCard } from './CourseCard';
import { SearchX } from 'lucide-react';

export function CourseGrid({ courses, emptyTitle = 'No matching courses found', emptyHint = 'Try adjusting your search keywords or selecting a different category.', onReset }) {
  if (!courses || courses.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] px-6 py-16 text-center">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-[#E5E7EB] text-[#667085] mb-4">
          <SearchX className="h-6 w-6" />
        </div>
        <h3 className="text-lg font-bold text-[#101828]">{emptyTitle}</h3>
        <p className="mt-1.5 max-w-md text-sm text-[#667085]">{emptyHint}</p>
        {onReset && (
          <button type="button" onClick={onReset} className="btn-primary mt-5">
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((course, idx) => (
        <CourseCard key={course.id} course={course} index={idx} />
      ))}
    </div>
  );
}
