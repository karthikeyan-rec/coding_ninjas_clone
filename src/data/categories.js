export const COURSE_CATEGORIES = [
  { id: 'all', label: 'All Courses', subcategories: [] },
  {
    id: 'software-development',
    label: 'Software Development',
    subcategories: ['Full Stack Engineering', 'System Design', 'Enterprise Engineering'],
  },
  {
    id: 'programming-languages',
    label: 'Programming Languages',
    subcategories: ['Core Languages', 'Systems Programming', 'Scripting'],
  },
  {
    id: 'dsa',
    label: 'Data Structures & Algorithms',
    subcategories: ['DSA Foundations', 'Competitive Programming', 'Algorithms Mastery'],
  },
  {
    id: 'data-science',
    label: 'Data Science',
    subcategories: ['Applied ML', 'NLP & Text', 'MLOps'],
  },
  {
    id: 'data-analytics',
    label: 'Data Analytics',
    subcategories: ['BI & Dashboards', 'Spreadsheets & SQL', 'Business Analytics'],
  },
  {
    id: 'artificial-intelligence',
    label: 'Artificial Intelligence',
    subcategories: ['Machine Learning', 'Deep Learning', 'Computer Vision'],
  },
  {
    id: 'generative-ai',
    label: 'Generative AI',
    subcategories: ['LLMs & RAG', 'AI Agents', 'Prompt Engineering'],
  },
  {
    id: 'cybersecurity',
    label: 'Cybersecurity',
    subcategories: ['Ethical Hacking', 'Network Defense', 'Web Security'],
  },
  {
    id: 'web-development',
    label: 'Web Development',
    subcategories: ['Frontend', 'Backend', 'Full Stack'],
  },
  {
    id: 'mobile-app-development',
    label: 'Mobile App Development',
    subcategories: ['Cross-Platform', 'Native Android', 'Native iOS'],
  },
  {
    id: 'cloud-computing',
    label: 'Cloud Computing',
    subcategories: ['AWS', 'Azure', 'Cloud Architecture'],
  },
  {
    id: 'devops',
    label: 'DevOps',
    subcategories: ['Containers', 'Orchestration', 'CI/CD Automation'],
  },
  {
    id: 'database-management',
    label: 'Database Management',
    subcategories: ['Relational SQL', 'NoSQL & Caching', 'Data Modeling'],
  },
  {
    id: 'interview-preparation',
    label: 'Interview Preparation',
    subcategories: ['Coding Interviews', 'System Design Interviews', 'Behavioral & Career'],
  },
];

export const EXPERIENCE_LEVELS = [
  'College Student (1st - 2nd Year)',
  'College Student (3rd - Final Year)',
  'Recent Graduate / Fresher',
  'Working Professional (Tech)',
  'Working Professional (Non-Tech)',
];

export const DURATION_FILTERS = [
  { id: 'all', label: 'Any Duration' },
  { id: 'short', label: 'Up to 4 Months' },
  { id: 'medium', label: '5 - 6 Months' },
  { id: 'long', label: '7+ Months' },
];

export const DIFFICULTY_FILTERS = [
  { id: 'all', label: 'Any Difficulty' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

export const PRICE_FILTERS = [
  { id: 'all', label: 'Any Price' },
  { id: 'under-5000', label: 'Under ₹5,000' },
  { id: '5000-15000', label: '₹5,000 – ₹15,000' },
  { id: 'above-15000', label: 'Above ₹15,000' },
];

export const RATING_FILTERS = [
  { id: 'all', label: 'Any Rating' },
  { id: '4.5', label: '4.5★ & above' },
  { id: '4.7', label: '4.7★ & above' },
  { id: '4.8', label: '4.8★ & above' },
];

export const WORKING_PRO_PROGRAM_IDS = [
  'software-dev-genai',
  'data-analytics-genai',
  'data-science-genai',
  'genai-multi-agent',
  'forward-deployed-engineering',
];

export const COLLEGE_PROGRAM_IDS = [
  'adv-cert-software-dev',
  'dsa-mastery',
  'college-data-analytics-genai',
  'training-internship-cert',
];

export function isCategorySlug(slug) {
  return COURSE_CATEGORIES.some((c) => c.id !== 'all' && c.id === slug);
}
