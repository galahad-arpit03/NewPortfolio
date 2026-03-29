import { Project } from "@/types/project";
import { BlogPost } from "@/types/journal";

export const HERO_DATA = {
  badges: ["EST. 2020", "INDIA ◈"],
  eyebrow: "THE PORTFOLIO OF",
  name: "ARPIT",
  subtitle: "Full Stack Developer",
  tagline: "& Problem Solver",
  description:
    "I build modern, scalable web applications and share what I learn through projects and blogs. Each line of code is crafted with precision and purpose.",
  signature: "Arpit",
  craftedWith: ["REACT", "NODE.JS", "POSTGRESQL", "NEXT.JS", "DOCKER", "TYPESCRIPT"],
  stats: [
    { value: "5+", label: "YEARS OF CRAFT" },
    { value: "20+", label: "PROJECTS" },
  ],
};

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "chat",
    title: "REAL-TIME CHAT",
    description: "Secure chat application with video calling and screen sharing capabilities.",
    emoji: "💬",
    version: "v2.0.1",
    stats: [
      { value: "2.5k+", label: "USERS" },
      { value: "99.9%", label: "UPTIME" },
      { value: "50ms", label: "LATENCY" },
    ],
    tags: ["REACT", "NODE.JS", "POSTGRESQL", "WS"],
    year: "2025",
    category: "FULL STACK",
    svgPath: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  },
  {
    id: "elearning",
    title: "E-LEARNING HUB",
    description: "Connect tutors with students for online part-time/full-time teaching.",
    emoji: "📚",
    version: "v3.0.0",
    stats: [
      { value: "500+", label: "TUTORS" },
      { value: "10k+", label: "STUDENTS" },
      { value: "150+", label: "COURSES" },
    ],
    tags: ["NEXT.JS", "SPRING", "MONGODB", "WEBRTC"],
    year: "2025",
    category: "FULL STACK",
    svgPath: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
  },
  {
    id: "analytics",
    title: "ANALYTICS DASHBOARD",
    description: "Real-time analytics platform with customizable reports and insights.",
    emoji: "📊",
    version: "v1.5.2",
    stats: [
      { value: "1M+", label: "EVENTS" },
      { value: "50+", label: "CHARTS" },
      { value: "24/7", label: "MONITOR" },
    ],
    tags: ["REACT", "EXPRESS", "POSTGRES", "REDIS"],
    year: "2024",
    category: "WEB APPS",
    svgPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
  },
];

export const LATEST_JOURNAL: BlogPost[] = [
  {
    id: "chat-app",
    slug: "building-real-time-chat-app",
    title: "BUILDING A REAL-TIME CHAT APP",
    excerpt: "Step-by-step guide on WebSocket and backend design with Node.js and Socket.io",
    category: "WEB DEV",
    date: "15 JAN 2026",
    readTime: "5 MIN READ",
    emoji: "💬",
    tags: ["WebSocket", "Node.js"],
  },
  {
    id: "docker",
    slug: "getting-started-with-docker",
    title: "GETTING STARTED WITH DOCKER",
    excerpt: "Containerize your applications and simplify deployment with Docker & Kubernetes",
    category: "DEVOPS",
    date: "20 DEC 2025",
    readTime: "7 MIN READ",
    emoji: "🐳",
    tags: ["Docker", "DevOps"],
  },
  {
    id: "rest-api",
    slug: "rest-api-best-practices",
    title: "REST API BEST PRACTICES",
    excerpt: "Design scalable and maintainable APIs with authentication and rate limiting",
    category: "BACKEND",
    date: "05 NOV 2025",
    readTime: "6 MIN READ",
    emoji: "🔧",
    tags: ["REST", "Node.js"],
  },
];
