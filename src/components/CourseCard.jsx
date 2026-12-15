import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Users, ArrowRight, Star, Signal } from 'lucide-react';
import { motion } from 'framer-motion';
import { CourseThumbnail } from '../assets/CourseThumbnail';

export function CourseCard({ course, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E7EB] bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#F36A21]/40 hover:shadow-xl hover:shadow-slate-900/8"
    >
      <Link to={`/courses/${course.slug}`} className="block overflow-hidden">
        <div className="transition-transform duration-300 group-hover:scale-[1.03]">
          <CourseThumbnail
            theme={course.theme}
            iconName={course.iconName}
            categoryLabel={course.categoryLabel}
            badge={course.badge}
            className="h-44"
          />
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-[#667085]">
          <span className="font-semibold text-[#F36A21] truncate">{course.categoryLabel}</span>
          <span className="inline-flex items-center gap-1 shrink-0 font-semibold text-[#101828]">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            {course.rating}
          </span>
        </div>

        <Link to={`/courses/${course.slug}`} className="mt-2 block">
          <h3 className="text-[17px] font-bold leading-snug text-[#101828] transition-colors group-hover:text-[#F36A21] line-clamp-2 min-h-[2.75rem]">
            {course.title}
          </h3>
        </Link>

        <p className="mt-2 text-sm leading-relaxed text-[#667085] line-clamp-2">
          {course.shortDescription}
        </p>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-[#F1F5F9] pt-3.5 text-xs text-[#475467]">
          <span className="inline-flex items-center gap-1.5 font-medium">
            <Clock className="h-3.5 w-3.5 text-[#F36A21] shrink-0" />
            {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 font-medium truncate">
            <Users className="h-3.5 w-3.5 text-[#F36A21] shrink-0" />
            {course.learners}
          </span>
          <span className="col-span-2 inline-flex items-center gap-1.5 font-medium text-[#344054] truncate">
            <Signal className="h-3.5 w-3.5 text-[#16A34A] shrink-0" />
            {course.level}
          </span>
        </div>

        {/* Demo Price Row */}
        <div className="mt-3.5 flex items-baseline justify-between gap-2 border-t border-[#F1F5F9] pt-3">
          <div className="flex items-baseline gap-2">
            <span className="text-lg font-extrabold text-[#101828]">
              ₹{course.price.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-[#98A2B3] line-through">
              ₹{course.originalPrice.toLocaleString('en-IN')}
            </span>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-[#16A34A]">
            {course.discountPercent}% OFF
          </span>
        </div>

        <div className="mt-auto pt-4">
          <Link
            to={`/courses/${course.slug}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#101828] transition-all duration-200 group-hover:border-[#F36A21] group-hover:bg-[#F36A21] group-hover:text-white"
          >
            Explore Course
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
