# NinjaTech Academy — Coding Ninjas-Inspired EdTech Platform (Demo)

An independent, multi-page educational technology web application built with **React**, **Vite**, **Tailwind CSS v4**, **React Router DOM**, **Framer Motion**, and **Lucide React**.

> **Disclaimer:** This is an independent educational/portfolio demonstration inspired by Coding Ninjas. It is not officially affiliated with Coding Ninjas. All statistics, testimonials, prices, learner counts, and accounts are illustrative demo data persisted locally in the browser (`localStorage` / `sessionStorage`).

## Features

- **51 Demo Courses across 14 Categories** (`src/data/courses.js`, `src/data/categories.js`)
- **Course Discovery** (`/courses` & `/courses/:category`): Live search, category sidebar, subcategory pills, difficulty/duration/price/rating/audience filters, sorting, and `Load More` pagination
- **Dynamic Course Details** (`/courses/:slug`): Pricing, skills, technologies, expandable curriculum modules, projects, instructor card, FAQs, related courses, and auth-gated demo enrollment
- **Demo Authentication & Student Dashboard** (`/login`, `/signup`, `/dashboard`): Web Crypto salted SHA-256 demo auth, `Remember me`, protected dashboard route, course progress tracking, projects, certificates, and editable profile
- **Additional Pages**: `/about`, `/contact`, `/resources`, `/community`, `/privacy-policy`, `/terms`
- **Vercel SPA Routing**: Configured via `vercel.json`

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```
