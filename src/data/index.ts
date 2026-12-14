import type { BlogPost, NavLink, Project, WorkExperience } from '../types';

export const navLinks: NavLink[] = [
  { label: 'Home', href: '#home' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#blog' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const workExperiences: WorkExperience[] = [
  {
    id: 'moniepoint',
    company: 'Moniepoint Group',
    role: 'Senior Software Engineer',
    period: 'Jul 2026 – Present',
    type: 'past',
    highlights: [
      'Took complete ownership of the B2C web app for the Value Added Services payments pod, migrating it from a monolith to a React-based micro-frontend architecture across 7 major flows including Airtime & Data purchase and Bill Payment.',
      'Set up multiple internal Backoffice admin consoles to support new deliverables for the Gift Cards product line.',
      'Created multiple AI skills to enable AI-assisted migration of the B2C monolith repository and streamline day-to-day development.',
    ],
    stack: ['Technical Leadership', 'Mentoring & Coaching', 'Technical Design Reviews', 'React', 'TypeScript', 'Tailwind CSS', 'Frontend Architecture', 'Micro-Frontends', 'Zustand', 'Redux Toolkit', 'React Query', 'WebSockets', 'Storybook', 'Playwright', 'Jest & Vitest', 'AWS', 'GitHub Actions', 'Harness', 'Jenkins', 'Docker'],
  },
  {
    id: 'angelone',
    company: 'AngelOne',
    role: 'Software Development Engineer II',
    period: 'Aug 2023 – Jul 2026',
    type: 'past',
    highlights: [
      'Led development of Mutual Fund NXT Dashboard serving 500+ sub-brokers, reducing portfolio analysis time by 60% through real-time data visualisation and consolidated external holdings view.',
      'Migrated 200+ components to Svelte 5, eliminating 98% legacy code and significantly improving maintainability.',
      'Improved Core Web Vitals (CLS, LCP, FCP), halving initial document size and improving FCP by ~0.4s.',
      'Re-architected the shared HTTP client layer with AbortController and a circuit breaker pattern to improve network resilience and prevent cascading failures.',
      'Designed a dynamic cohort-based widget system, reducing new widget development effort by ~80% and experiment setup time from days to hours.',
    ],
    stack: ['Svelte 5', 'TypeScript', 'WebSockets', 'AbortController', 'Core Web Vitals'],
  },
  {
    id: 'sharechat',
    company: 'ShareChat',
    role: 'Software Development Engineer II → I',
    period: 'Jul 2021 – Aug 2023',
    type: 'past',
    highlights: [
      'Led frontend development for complete ads platform redesign, delivering 50+ redesigned screens and improving advertiser workflow efficiency by 35%.',
      'Developed and maintained a self-serve advertising platform serving 1000+ advertisers across ShareChat and Moj apps.',
      'Architected an interactive webcard advertising solution for enterprise clients, achieving 40% higher engagement rates compared to standard ad formats.',
    ],
    stack: ['Vue.js', 'Redux', 'Vuex', 'JavaScript', 'CSS-in-JS'],
  },
  {
    id: 'toppr',
    company: 'Toppr',
    role: 'Software Engineer',
    period: 'Jul 2020 – Jun 2021',
    type: 'past',
    highlights: [
      'Built and optimised Live Tests, Profile, and Solutions features for Toppr Ask using Next.js, serving 100K+ daily active students with real-time updates.',
      'Developed an automated PDF generation system for teacher assignments using Puppeteer, reducing manual processing time by 70% and handling 10K+ PDFs monthly.',
      'Optimised page speed using multiple techniques to improve search engine rankings for Toppr Answr.',
    ],
    stack: ['Next.js', 'React', 'Node.js', 'Puppeteer', 'SEO'],
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: 'postmessage-cross-domain',
    title: 'Using JavaScript and window.postMessage for safe cross-domain communication',
    description:
      'A practical guide to using the postMessage API for secure communication between different origins.',
    date: 'Oct 2024',
    tags: ['JavaScript', 'Web APIs'],
    url: 'https://medium.com/@vg.vishal.gupta.10/using-javascript-and-window-postmessage-for-safe-cross-domain-communication-71651da4d1d9',
  },
  {
    slug: 'react-server-components',
    title: 'What is React Server Component and how to use it',
    description:
      'An introduction to React Server Components — what they are, how they work, and how to get started.',
    date: 'Sep 2024',
    tags: ['React', 'Deep Dive'],
    url: 'https://medium.com/@vg.vishal.gupta.10/what-is-react-server-component-and-how-to-use-c84325d52676',
  },
  {
    slug: 'building-codedeck',
    title: 'Building CodeDeck — a JavaScript playground with a custom runtime and Web Workers',
    description:
      'How I built an in-browser JavaScript playground using a custom runtime and Web Workers for safe, sandboxed code execution.',
    date: 'Dec 2026',
    tags: ['JavaScript', 'Project'],
    url: 'https://medium.com/@vg.vishal.gupta.10/building-codedeck-how-i-built-a-javascript-playground-with-a-custom-runtime-and-web-workers-23cb0583c612',
  },
];

export const projects: Project[] = [
  {
    id: 'code-deck',
    name: 'CodeDeck',
    description:
      'A JavaScript playground built with a custom runtime and Web Workers for safe, sandboxed code execution in the browser.',
    stack: ['React', 'TypeScript', 'Web Workers'],
    url: 'https://code-deck-mauve.vercel.app/',
    github: 'https://github.com/vg18gupta/code-deck',
    blog: 'https://medium.com/@vg.vishal.gupta.10/building-codedeck-how-i-built-a-javascript-playground-with-a-custom-runtime-and-web-workers-23cb0583c612'
  },
  {
    id: 'tab-sync-canvas',
    name: 'One Canvas, Many Tabs',
    description:
      'A shared drawing canvas that stays in real-time sync across browser tabs with zero backend.',
    stack: ['React', 'TypeScript', 'react-canvas-draw', 'React Router'],
    url: 'https://tab-sync-canvas-sigma.vercel.app/',
    github: 'https://github.com/vg18gupta/tab-sync-canvas',
    blog: 'https://medium.com/@vg.vishal.gupta.10/one-canvas-many-tabs-real-time-sync-with-zero-backend-d7f9c95b7dcc',
  },
];
