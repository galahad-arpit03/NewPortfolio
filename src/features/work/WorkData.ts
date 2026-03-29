import { Project } from "@/types/project";

export const WORK_HERO = {
  badges: ["PORTFOLIO", "SHOWCASE"],
  eyebrow: "✦ SELECTED ✦",
  name: "WORK",
  subtitle: "& PROJECTS",
  description: "A collection of my finest work - from concept to production. Each project represents a unique challenge, innovative solution, and countless hours of dedication. Here's what I've been building.",
  stats: [
    { value: "10+", label: "PROJECTS" },
    { value: "2+", label: "INTERNSHIPS" },
    { value: "2+", label: "YEARS EXP." },
  ],
};

export const FILTER_OPTIONS = ["ALL", "FULL STACK", "FRONTEND", "WEB APPS"];

export const FEATURED_PROJECT: Project = {
  id: "portfolio",
  title: "PERSONAL PORTFOLIO",
  description: "A stunning personal portfolio website built with Next.js, ReactJS, Tailwind CSS, ShadCN UI, and Aceternity UI. Features a responsive design to showcase projects, skills, and experiences with modern UI components and smooth animations.",
  emoji: "✦",
  tags: ["Next.js", "React.js", "Tailwind CSS", "ShadCN UI", "Aceternity UI", "TypeScript"],
  year: "2024",
  category: "FRONTEND",
  featured: true,
  liveUrl: "https://arpitg.me",
  githubUrl: "#",
};

export const PROJECTS: Project[] = [
  {
    id: "ecommerce",
    title: "E-COMMERCE WEBSITE",
    description: "A dynamic and responsive eCommerce website with secure user authentication via Clerk, efficient image handling through Cloudinary, and a seamless shopping experience. Built with modern full-stack technologies.",
    emoji: "🛒",
    tags: ["Next.js", "React.js", "Tailwind CSS", "ShadCN UI", "Clerk", "Cloudinary"],
    year: "2024",
    category: "FULL STACK",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "alumni-management",
    title: "ALUMNI MANAGEMENT SYSTEM",
    description: "A robust Alumni Management System with secure authentication, dynamic profile updates, and connection tools. Features a relational database schema for data integrity and an admin panel for user account management and report generation.",
    emoji: "🎓",
    tags: ["Next.js", "React.js", "SQL", "MySQL", "Authentication", "Admin Panel"],
    year: "2024",
    category: "FULL STACK",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "attendance-management",
    title: "ATTENDANCE MANAGEMENT SYSTEM",
    description: "A streamlined attendance tracking system with an intuitive user interface for effortless management. Built for accuracy, efficiency, and future-ready reliability, making attendance management hassle-free.",
    emoji: "📋",
    tags: ["React.js", "JavaScript", "CSS", "HTML", "Full Stack"],
    year: "2023",
    category: "FULL STACK",
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: "green-hub",
    title: "GREEN HUB ENERGY",
    description: "A platform addressing the UN Sustainable Development Goals (SDGs), handling everything from requirements gathering to deployment. Features responsive, accessible design promoting sustainable practices and energy awareness.",
    emoji: "🌿",
    tags: ["React.js", "JavaScript", "Bootstrap", "GSAP", "CSS", "HTML5"],
    year: "2024",
    category: "WEB APPS",
    liveUrl: "#",
    githubUrl: "#",
  },
];

export const TESTIMONIALS = [
  {
    id: "t1",
    quote: "Arpit delivered exceptional work during his internship at Itrika. His intuitive UI designs and scalable front-end architecture made a significant impact on our web platforms. Highly professional and dedicated!",
    name: "Itrika Team",
    role: "Frontend Developer Internship",
    emoji: "🏢",
  },
  {
    id: "t2",
    quote: "Arpit led the creation of Green Hub Energy end-to-end — from UI/UX design to deployment. His collaboration, technical depth, and commitment to accessibility were outstanding throughout the project.",
    name: "IBM Skills Build",
    role: "Front End Web Development Internship",
    emoji: "💼",
  },
];
