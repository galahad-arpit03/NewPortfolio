import { Project } from "@/types/project";
import { BlogPost } from "@/types/journal";

export const HERO_DATA = {
  badges: ["EST. 2024", "INDIA ◈"],
  eyebrow: "THE PORTFOLIO OF",
  name: "ARPIT GUPTA",
  subtitle: "Full Stack / Frontend Developer",
  tagline: "& UI/UX Designer",
  description:
    "Full Stack / Frontend Developer with expertise in building dynamic, user-focused web applications. Skilled in developing responsive, visually appealing, and high-performance web applications while delivering seamless user experiences.",
  signature: "Arpit Gupta",
  craftedWith: ["NEXT.JS", "REACT.JS", "TAILWIND", "NODE", "MONGODB", "TYPESCRIPT"],
  stats: [
    { value: "10+", label: "PROJECTS" },
    { value: "2+", label: "INTERNSHIPS" },
  ],
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "portfolio",
    title: "PERSONAL PORTFOLIO",
    description: "A stunning personal portfolio website built with Next.js, ReactJS, Tailwind CSS.",
    emoji: "✦",
    version: "v1.0.0",
    stats: [
      { value: "100%", label: "RESPONSIVE" },
      { value: "100", label: "LIGHTHOUSE" },
      { value: "10ms", label: "LATENCY" },
    ],
    tags: ["NEXT.JS", "REACT", "TAILWIND", "TYPESCRIPT"],
    year: "2024",
    category: "FRONTEND",
    svgPath: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
  {
    id: "ecommerce",
    title: "E-COMMERCE WEBSITE",
    description: "A dynamic eCommerce website with secure Auth and Cloudinary image optimization.",
    emoji: "🛒",
    version: "v1.2.0",
    stats: [
      { value: "500+", label: "PRODUCTS" },
      { value: "Auth", label: "CLERK" },
      { value: "Fast", label: "LOADS" },
    ],
    tags: ["NEXT.JS", "REACT", "TAILWIND", "CLERK"],
    year: "2024",
    category: "FULL STACK",
    svgPath: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    id: "alumni",
    title: "ALUMNI MANAGEMENT",
    description: "Robust CRM to handle alumni network with dynamic profiles & SQL integrations.",
    emoji: "🎓",
    version: "v1.0.0",
    stats: [
      { value: "1k+", label: "USERS" },
      { value: "SQL", label: "DATABASE" },
      { value: "24/7", label: "ACTIVE" },
    ],
    tags: ["NEXT.JS", "REACT", "MYSQL", "AUTH"],
    year: "2024",
    category: "FULL STACK",
    svgPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

export const LATEST_JOURNAL: BlogPost[] = [
  {
    id: "ui-ux",
    slug: "mastering-ui-ux",
    title: "MASTERING UI/UX IN WEB APPS",
    excerpt: "Learn how to build responsive, accessible, and stunning user interfaces.",
    category: "UI/UX",
    date: "10 JUN 2024",
    readTime: "5 MIN READ",
    emoji: "🎨",
    tags: ["UI/UX", "Design"],
  },
  {
    id: "react-next",
    slug: "react-vs-nextjs",
    title: "REACT.JS VS NEXT.JS",
    excerpt: "Understanding when to use a Single Page Application vs Server Side Rendering.",
    category: "WEB DEV",
    date: "05 MAY 2024",
    readTime: "7 MIN READ",
    emoji: "⚡",
    tags: ["React", "Next.js"],
  },
  {
    id: "frontend-internship",
    slug: "my-frontend-internship-experience",
    title: "MY FRONTEND INTERNSHIP EXPERIENCE",
    excerpt: "Key takeaways from my internship at Itrika building scalable frontend architectures.",
    category: "CAREER",
    date: "15 JAN 2024",
    readTime: "6 MIN READ",
    emoji: "💼",
    tags: ["Career", "Internship"],
  },
];
