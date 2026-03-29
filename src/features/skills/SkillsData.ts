import { SkillCategory } from "@/types/skills";

export const SKILLS_HERO = {
  badges: ["EXPERTISE", "MASTERY"],
  eyebrow: "✦ TECHNICAL ✦",
  name: "SKILLS",
  subtitle: "& TOOLCHAIN",
  description: "I believe in mastering the tools of the trade. Here's my technical arsenal - from frontend aesthetics to backend architecture, and everything in between. Each skill represents countless hours of practice and real-world application.",
  stats: [
    { value: "8+", label: "LANGUAGES" },
    { value: "15+", label: "TECHNOLOGIES" },
    { value: "5+", label: "DATABASES" },
    { value: "10+", label: "TOOLS" },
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
      { name: "TypeScript", level: 88 },
      { name: "Tailwind CSS", level: 92 },
      { name: "HTML5/CSS3", level: 95 },
    ],
    tags: ["Redux", "Vue.js", "SASS", "Webpack", "Figma"],
  },
  {
    id: "backend",
    title: "BACKEND",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", level: 92 },
      { name: "Express.js", level: 90 },
      { name: "Spring Boot", level: 85 },
      { name: "Python", level: 80 },
      { name: "REST APIs", level: 95 },
    ],
    tags: ["GraphQL", "Socket.io", "JWT", "OAuth", "Swagger"],
  },
  {
    id: "database",
    title: "DATABASE",
    emoji: "🗄️",
    skills: [
      { name: "PostgreSQL", level: 90 },
      { name: "MongoDB", level: 88 },
      { name: "MySQL", level: 85 },
      { name: "Redis", level: 80 },
    ],
    tags: ["Prisma", "Mongoose", "TypeORM", "SQL", "NoSQL"],
  },
  {
    id: "devops",
    title: "DEVOPS & TOOLS",
    emoji: "🛠️",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Git/GitHub", level: 95 },
      { name: "AWS", level: 75 },
      { name: "CI/CD", level: 80 },
    ],
    tags: ["GitHub Actions", "Kubernetes", "Jenkins", "Nginx", "Linux"],
  },
];

export const DESIGN_SKILLS = [
  { name: "Figma", level: 85 },
  { name: "Adobe XD", level: 75 },
  { name: "Sketch", level: 70 },
  { name: "Photoshop", level: 65 },
];

export const DESIGN_PRINCIPLES = [
  { name: "UI Design", level: 85 },
  { name: "UX Research", level: 75 },
  { name: "Prototyping", level: 80 },
  { name: "Design Systems", level: 88 },
];

export const LANGUAGES = [
  { name: "JavaScript", emoji: "🟡" },
  { name: "TypeScript", emoji: "🔷" },
  { name: "Python", emoji: "🐍" },
  { name: "Java", emoji: "☕" },
  { name: "C++", emoji: "⚡" },
  { name: "Go", emoji: "🐹" },
  { name: "SQL", emoji: "🗃️" },
  { name: "Bash", emoji: "🖥️" },
];
