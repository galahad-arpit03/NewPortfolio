import { SkillCategory } from "@/types/skills";

export const SKILLS_HERO = {
  badges: ["EXPERTISE", "MASTERY"],
  eyebrow: "✦ TECHNICAL ✦",
  name: "SKILLS",
  subtitle: "& TOOLCHAIN",
  description: "I believe in mastering the tools of the trade. Here's my technical arsenal - from frontend aesthetics and user experiences to backend systems and database logic. Each represents countess hours of coding, testing, and continuous learning.",
  stats: [
    { value: "8+", label: "LANGUAGES" },
    { value: "12+", label: "LIBRARIES & FRAMEWORKS" },
    { value: "3", label: "DATABASES" },
    { value: "6", label: "TOOLS & PLATFORMS" },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "FRONTEND TECHNOLOGIES",
    emoji: "🎨",
    skills: [
      { name: "React.js", level: 95 },
      { name: "Next.js", level: 90 },
      { name: "Tailwind CSS", level: 95 },
      { name: "HTML & CSS", level: 95 },
      { name: "Bootstrap", level: 90 },
    ],
    tags: ["Vue.js", "Material UI", "ShadCN UI", "Aceternity UI", "GSAP", "Framer Motion", "Chart.js"],
  },
  {
    id: "backend-databases",
    title: "BACKEND & DATABASES",
    emoji: "⚙️",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 85 },
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 80 },
      { name: "Firebase", level: 80 },
    ],
    tags: ["REST APIs", "SQL", "Schema Design", "Authentication", "Clerk", "Cloudinary"],
  },
  {
    id: "languages",
    title: "PROGRAMMING LANGUAGES",
    emoji: "💻",
    skills: [
      { name: "JavaScript", level: 92 },
      { name: "TypeScript", level: 88 },
      { name: "Java", level: 82 },
      { name: "SQL", level: 85 },
      { name: "C / C++", level: 75 },
    ],
    tags: ["ES6+", "OOP", "Data Structures & Algorithms", "Software Design"],
  },
  {
    id: "tools-platforms",
    title: "TOOLS & PLATFORMS",
    emoji: "🛠️",
    skills: [
      { name: "Git & GitHub", level: 90 },
      { name: "NPM & Vite", level: 85 },
      { name: "Figma", level: 85 },
      { name: "WordPress", level: 80 },
    ],
    tags: ["UI/UX Design", "Wireframing", "Prototyping", "Version Control", "Responsive Web Design"],
  },
];

export const SOFT_SKILLS = [
  "Observation",
  "Decision Making",
  "Communication",
  "Multi-tasking",
  "Collaboration",
  "Team Management",
  "Problem Solving",
  "Analytical Thinking",
  "Color Theory Understanding",
];

export const ADDITIONAL_EXPERTISE = [
  "UI/UX Design",
  "Software Design",
  "Data Structures & Algorithms",
  "Web Performance Optimization",
  "REST API Integration",
  "Responsive Web Design",
  "Unit & Integration Testing",
  "Agile/Scrum Collaboration",
  "Version Control",
  "Cross-browser Compatibility",
];

export const LANGUAGES_KNOWN = [
  { name: "English", emoji: "🇬🇧", level: "PRO" },
  { name: "Hindi", emoji: "🇮🇳", level: "NATIVE" },
];
