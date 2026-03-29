import { SkillCategory } from "@/types/skills";

export const SKILLS_HERO = {
  badges: ["EXPERTISE", "MASTERY"],
  eyebrow: "✦ TECHNICAL ✦",
  name: "SKILLS",
  subtitle: "& TOOLCHAIN",
  description: "I believe in mastering the tools of the trade. Here's my technical arsenal - from frontend aesthetics to backend logic, and everything in between. Each skill represents countless hours of practice and real-world application.",
  stats: [
    { value: "6+", label: "LANGUAGES" },
    { value: "8+", label: "LIBRARIES" },
    { value: "2+", label: "DATABASES" },
    { value: "5+", label: "TOOLS" },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "FRONTEND",
    emoji: "🎨",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5/CSS3", level: 95 },
    ],
    tags: ["GSAP", "ShadCN UI", "Aceternity UI", "Framer Motion", "Responsive Design"],
  },
  {
    id: "backend",
    title: "BACKEND & TOOLS",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", level: 80 },
      { name: "Firebase", level: 82 },
      { name: "REST APIs", level: 88 },
      { name: "Git/GitHub", level: 90 },
      { name: "Vite / NPM", level: 85 },
    ],
    tags: ["Authentication", "Clerk", "Cloudinary", "Deployment", "CI/CD"],
  },
  {
    id: "database",
    title: "DATABASE",
    emoji: "🗄️",
    skills: [
      { name: "MySQL", level: 82 },
      { name: "MongoDB", level: 80 },
      { name: "SQL", level: 85 },
    ],
    tags: ["Relational DB", "NoSQL", "Schema Design", "Data Integrity"],
  },
  {
    id: "languages",
    title: "LANGUAGES",
    emoji: "💻",
    skills: [
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 85 },
      { name: "Java", level: 80 },
      { name: "CSS", level: 90 },
      { name: "HTML", level: 95 },
      { name: "SQL", level: 82 },
    ],
    tags: ["ES6+", "OOP", "DSA", "Algorithms"],
  },
];

export const DESIGN_SKILLS = [
  { name: "UI Design", level: 88 },
  { name: "UX Research", level: 80 },
  { name: "Prototyping", level: 82 },
  { name: "Design Systems", level: 85 },
];

export const DESIGN_PRINCIPLES = [
  { name: "Responsive Design", level: 95 },
  { name: "Accessibility", level: 80 },
  { name: "Performance", level: 82 },
  { name: "UI/UX Designing", level: 88 },
];

export const LANGUAGES = [
  { name: "JavaScript", emoji: "🟡" },
  { name: "TypeScript", emoji: "🔷" },
  { name: "Java", emoji: "☕" },
  { name: "CSS", emoji: "🎨" },
  { name: "HTML", emoji: "🌐" },
  { name: "SQL", emoji: "🗃️" },
];
