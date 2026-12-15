import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { COURSES } from '../data/courses';
import { STORAGE_KEYS, readJSON, writeJSON } from '../utils/storage';

const DEFAULT_ENROLLMENTS = [
  { courseId: 'software-dev-genai', progress: 42, lessonsCompleted: 18, totalLessons: 42, enrolledAt: 'Nov 12, 2026' },
  { courseId: 'dsa-mastery', progress: 76, lessonsCompleted: 26, totalLessons: 34, enrolledAt: 'Oct 04, 2026' },
  { courseId: 'data-analytics-genai', progress: 100, lessonsCompleted: 28, totalLessons: 28, enrolledAt: 'Aug 18, 2026' },
];

const DEFAULT_PROJECTS = [
  {
    id: 'proj-1',
    name: 'Healthcare Data Analysis Dashboard',
    description: 'Analyze hospital readmission trends, bed utilization, and wait-time bottlenecks with interactive KPI views.',
    technologies: ['SQL', 'Power BI', 'Python', 'Excel'],
    status: 'Completed',
    submittedAt: 'Nov 28, 2026',
    course: 'Data Analytics with GenAI',
  },
  {
    id: 'proj-2',
    name: 'Pathfinding Algorithm Visualizer',
    description: 'Interactive grid visualizer comparing BFS, DFS, Dijkstra, and A* shortest-path traversals step by step.',
    technologies: ['JavaScript', 'React', 'BFS/DFS', 'Dijkstra'],
    status: 'In Review',
    submittedAt: 'Dec 10, 2026',
    course: 'Data Structures and Algorithms',
  },
  {
    id: 'proj-3',
    name: 'AI-Powered Code Review Workspace',
    description: 'Full-stack pull-request reviewer providing structured code hints, diff summaries, and checklist validation.',
    technologies: ['React', 'Node.js', 'PostgreSQL', 'LLM API'],
    status: 'In Progress',
    submittedAt: 'Pending',
    course: 'Software Development with GenAI',
  },
];

const CourseContext = createContext(null);

export function CourseProvider({ children }) {
  const [enrollments, setEnrollments] = useState(() => readJSON(STORAGE_KEYS.ENROLLMENTS, DEFAULT_ENROLLMENTS));
  const [projects] = useState(() => readJSON(STORAGE_KEYS.PROJECTS, DEFAULT_PROJECTS));

  useEffect(() => {
    writeJSON(STORAGE_KEYS.ENROLLMENTS, enrollments);
  }, [enrollments]);

  const enrollInCourse = useCallback((courseId) => {
    let alreadyEnrolled = false;
    setEnrollments((prev) => {
      if (prev.some((e) => e.courseId === courseId)) {
        alreadyEnrolled = true;
        return prev;
      }
      return [
        {
          courseId,
          progress: 5,
          lessonsCompleted: 1,
          totalLessons: 24,
          enrolledAt: new Date().toLocaleDateString('en-IN', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        },
        ...prev,
      ];
    });
    return !alreadyEnrolled;
  }, []);

  const advanceCourseProgress = useCallback((courseId) => {
    setEnrollments((prev) =>
      prev.map((item) => {
        if (item.courseId !== courseId) return item;
        const nextLessons = Math.min(item.totalLessons, item.lessonsCompleted + 2);
        const nextProgress = Math.min(100, Math.round((nextLessons / item.totalLessons) * 100));
        return { ...item, lessonsCompleted: nextLessons, progress: nextProgress };
      })
    );
  }, []);

  const isEnrolled = useCallback(
    (courseId) => enrollments.some((e) => e.courseId === courseId),
    [enrollments]
  );

  const getCourseBySlug = useCallback(
    (slug) => COURSES.find((c) => c.slug === slug || c.id === slug),
    []
  );

  const enrichedEnrollments = enrollments
    .map((en) => {
      const course = COURSES.find((c) => c.id === en.courseId);
      return course ? { ...en, course } : null;
    })
    .filter(Boolean);

  return (
    <CourseContext.Provider
      value={{
        courses: COURSES,
        enrollments: enrichedEnrollments,
        projects,
        enrollInCourse,
        advanceCourseProgress,
        isEnrolled,
        getCourseBySlug,
      }}
    >
      {children}
    </CourseContext.Provider>
  );
}

export function useCourses() {
  const ctx = useContext(CourseContext);
  if (!ctx) throw new Error('useCourses must be used within CourseProvider');
  return ctx;
}
