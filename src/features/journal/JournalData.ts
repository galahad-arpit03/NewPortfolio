import { BlogPost } from "@/types/journal";

export const JOURNAL_HERO = {
  badges: ["THOUGHTS", "STORIES"],
  eyebrow: "✦ THE ✦",
  name: "JOURNAL",
  subtitle: "OF A DEVELOPER",
  description: "Musings, tutorials, and deep dives into the world of software development. I write about what I learn, the challenges I face, and the solutions I discover. Because developers deserve fewer headaches.",
  stats: [
    { value: "25+", label: "ARTICLES" },
    { value: "10k+", label: "READERS" },
    { value: "4", label: "CATEGORIES" },
    { value: "2023", label: "STARTED" },
  ],
};

export const JOURNAL_CATEGORIES = ["ALL", "WEB DEV", "BACKEND", "DEVOPS", "UI/UX", "CAREER"];

export const FEATURED_POST: BlogPost = {
  id: "chat-app",
  slug: "how-i-built-real-time-chat",
  title: "How I Built a Real-Time Chat Application",
  excerpt: "A comprehensive step-by-step guide on designing and developing a real-time chat application using WebSocket, Node.js, and React. From architecture decisions to deployment strategies, here's everything I learned building a production-ready chat app.",
  category: "WEB DEV",
  date: "15 JAN 2026",
  readTime: "12 min read",
  emoji: "📝",
  tags: ["WebSocket", "Node.js", "React", "Redis", "System Design"],
  featured: true,
};

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "docker",
    slug: "getting-started-with-docker",
    title: "Getting Started with Docker",
    excerpt: "Containerize your applications and simplify deployment with Docker. Learn the basics of containers, Dockerfiles, and docker-compose.",
    category: "DEVOPS",
    date: "20 DEC 2025",
    readTime: "7 min read",
    emoji: "🐳",
    tags: ["Docker", "Containers", "DevOps"],
  },
  {
    id: "rest-api",
    slug: "best-practices-for-rest-apis",
    title: "Best Practices for REST APIs",
    excerpt: "Design scalable and maintainable APIs with authentication, rate limiting, and proper error handling. Real-world examples included.",
    category: "BACKEND",
    date: "05 NOV 2025",
    readTime: "10 min read",
    emoji: "🔧",
    tags: ["REST", "API Design", "Node.js"],
  },
  {
    id: "react-perf",
    slug: "react-performance-optimization",
    title: "React Performance Optimization",
    excerpt: "Techniques to make your React apps faster: memoization, code splitting, virtual lists, and when to use useMemo vs useCallback.",
    category: "WEB DEV",
    date: "18 OCT 2025",
    readTime: "8 min read",
    emoji: "⚛️",
    tags: ["React", "Performance", "JavaScript"],
  },
  {
    id: "pg-mongo",
    slug: "postgresql-vs-mongodb",
    title: "PostgreSQL vs MongoDB",
    excerpt: "When to choose SQL vs NoSQL? A practical guide based on project requirements, scalability needs, and data structure.",
    category: "BACKEND",
    date: "02 SEP 2025",
    readTime: "6 min read",
    emoji: "💾",
    tags: ["PostgreSQL", "MongoDB", "Databases"],
  },
  {
    id: "design-systems",
    slug: "design-systems-for-developers",
    title: "Design Systems for Developers",
    excerpt: "How to build and maintain a design system that bridges the gap between designers and developers. Component libraries and tokens explained.",
    category: "UI/UX",
    date: "15 AUG 2025",
    readTime: "9 min read",
    emoji: "🎨",
    tags: ["Design Systems", "Figma", "Tailwind"],
  },
  {
    id: "cicd",
    slug: "cicd-pipelines-github-actions",
    title: "CI/CD Pipelines with GitHub Actions",
    excerpt: "Automate your testing and deployment workflows. Learn how to set up CI/CD pipelines that actually work.",
    category: "DEVOPS",
    date: "28 JUL 2025",
    readTime: "7 min read",
    emoji: "☁️",
    tags: ["GitHub Actions", "CI/CD", "Automation"],
  },
];

export const QUOTE = {
  text: "The best code is no code at all. Every new line of code you willingly bring into the world is code that has to be debugged, code that has to be read and understood, a code that has to be supported.",
  author: "— Jeff Atwood",
};
