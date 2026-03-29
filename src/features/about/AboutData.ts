import { TimelineEntry, Hobby, Stat } from "@/types/experience";

export const ABOUT_HERO = {
  badges: ["ABOUT ME", "FULL STACK"],
  eyebrow: "I'M",
  name: "ARPIT GUPTA",
  subtitle: "Full Stack Developer",
  description1: "FullStack Developer with expertise in building dynamic, user-focused web applications. Skilled in creating responsive and visually appealing interfaces, and adept at collaborating with cross-functional teams to deliver seamless user experiences and high-quality software solutions.",
  description2: "I specialize in utilizing modern web technologies like React.js, Next.js, and Node.js to ensure responsive, accessible, and high-performance designs tailored to diverse user needs.",
  signature: "Arpit Gupta",
  focusAreas: [
    { icon: "⚡", label: "WEB APPS" },
    { icon: "🎨", label: "UI/UX DESIGN" },
    { icon: "🛠️", label: "FULL STACK" },
  ],
};

export const ABOUT_STATS: Stat[] = [
  { id: "experience", value: "2+", label: "YEARS EXP." },
  { id: "projects", value: "10+", label: "PROJECTS" },
  { id: "internships", value: "2", label: "INTERNSHIPS" },
  { id: "certifications", value: "5+", label: "CERTIFICATIONS" },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: "btech",
    period: "2021 - 2025",
    title: "B.Tech in Computer Science and Engineering",
    organization: "Sagar Institute of Science and Technology, Bhopal",
    description: "C.G.P.A.: 8.35. Focused on Software Designing, Data Structures, and Algorithms.",
  },
  {
    id: "hse",
    period: "2020 - 2021",
    title: "12th (C.B.S.E)",
    organization: "Nirmala Eng Med Sec Sr. School",
    description: "Completed with 81.6%.",
  },
  {
    id: "ssc",
    period: "2019 - 2020",
    title: "10th (C.B.S.E)",
    organization: "Nirmala Eng Med Sec Sr. School",
    description: "Completed with 76%.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    id: "ibm",
    period: "July 2024 - Aug 2024",
    title: "Front End Web Development Intern",
    organization: "IBM Skills Build",
    description: "Led the creation of 'Green Hub Energy', a platform addressing SDGs. Collaborated with cross-functional teams to deliver a responsive, accessible web solution.",
  },
  {
    id: "itrika",
    period: "Sept 2023 - Dec 2023",
    title: "Frontend Developer Intern",
    organization: "Itrika",
    description: "Designed and developed intuitive user interfaces in React.js. Contributed to scalable front-end architecture and optimized performance.",
  },
];

export const HOBBIES: Hobby[] = [
  { id: "coding", icon: "💻", title: "CODING", subtitle: "Building Apps" },
  { id: "design", icon: "🎨", title: "DESIGN", subtitle: "UI/UX" },
  { id: "basketball", icon: "🏀", title: "BASKETBALL", subtitle: "State Player" },
  { id: "hackathons", icon: "🏆", title: "HACKATHONS", subtitle: "SIH 2024" },
  { id: "learning", icon: "📚", title: "LEARNING", subtitle: "New Tech" },
];

export const PHILOSOPHY = {
  icon: "⚡",
  quote: '"I build systems that behave nicely... most of the time. I focus on building intuitive user interfaces and scalable architectures that actually work. I enjoy simplifying complex concepts and delivering seamless user experiences."',
  signature: "- Arpit Gupta",
};
