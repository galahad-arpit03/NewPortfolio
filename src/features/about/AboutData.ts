import { TimelineEntry, Hobby, Stat } from "@/types/experience";

export const ABOUT_HERO = {
  badges: ["ABOUT ME", "FULL STACK"],
  eyebrow: "I'M",
  name: "ARPIT",
  subtitle: "Full Stack Developer",
  description1: "I'm a Full Stack Developer passionate about building clean and efficient software solutions. I enjoy working with modern technologies like React, Node.js, and PostgreSQL. My focus is on writing maintainable code and designing intuitive user interfaces.",
  description2: "I started my journey in development by building small projects and gradually moved towards full-stack applications and system design. Every line of code I write is crafted with precision and purpose.",
  signature: "Arpit",
  focusAreas: [
    { icon: "⚡", label: "WEB APPS" },
    { icon: "🏗️", label: "ARCHITECTURE" },
    { icon: "🛠️", label: "DEV TOOLS" },
  ],
};

export const ABOUT_STATS: Stat[] = [
  { id: "years", value: "5+", label: "YEARS" },
  { id: "projects", value: "20+", label: "PROJECTS" },
  { id: "clients", value: "10+", label: "CLIENTS" },
  { id: "coffee", value: "∞", label: "COFFEE" },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: "btech",
    period: "2020 - 2024",
    title: "B.Tech in Computer Science",
    organization: "Indian Institute of Technology",
    description: "Specialized in Software Engineering and System Design. Graduated with honors, focusing on full-stack development and distributed systems.",
  },
  {
    id: "hse",
    period: "2018 - 2020",
    title: "Higher Secondary Education",
    organization: "Delhi Public School",
    description: "Science stream with Computer Science as major. Built first web application for school project.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    id: "odenkirk",
    period: "Mar 2025 - Present",
    title: "Software Engineer",
    organization: "Odenkirk",
    description: "Transitioned into full-time software developer role, taking ownership of critical projects and leading development initiatives. Designing scalable, high-performance applications.",
  },
  {
    id: "stackmentalist",
    period: "Jan 2025 - Mar 2025",
    title: "Software Developer Intern",
    organization: "Stackmentalist",
    description: "Completed intensive internship focused on modern software development practices. Contributed to innovative projects and implemented robust solutions.",
  },
  {
    id: "freelance",
    period: "2023 - 2024",
    title: "Freelance Developer",
    organization: "Self-Employed",
    description: "Built web applications for local businesses and startups. Worked with clients to deliver custom solutions.",
  },
];

export const HOBBIES: Hobby[] = [
  { id: "reading", icon: "📚", title: "READING", subtitle: "Tech & Fiction" },
  { id: "music", icon: "🎸", title: "MUSIC", subtitle: "Guitar & Piano" },
  { id: "chess", icon: "♟️", title: "CHESS", subtitle: "Problem Solving" },
  { id: "trekking", icon: "🏔️", title: "TREKKING", subtitle: "Mountain Explorer" },
  { id: "photography", icon: "📷", title: "PHOTOGRAPHY", subtitle: "Street & Nature" },
  { id: "gaming", icon: "🎮", title: "GAMING", subtitle: "Strategy & RPG" },
  { id: "blogging", icon: "✍️", title: "BLOGGING", subtitle: "Tech Writing" },
  { id: "coffee", icon: "☕", title: "COFFEE", subtitle: "Brewing Art" },
];

export const PHILOSOPHY = {
  icon: "⚡",
  quote: '"I build systems that behave nicely... most of the time. Whether it\'s full-stack development, performance tuning, or wrestling with JavaScript (a universal sport), I focus on building things that actually work - not just locally. I enjoy simplifying complex concepts and share it to the community because developers deserve fewer headaches."',
  signature: "- Arpit",
};
