import { TimelineEntry, Hobby, Stat } from "@/types/experience";

export interface Certification {
  id: string;
  title: string;
  issuer: string;
}

export interface Training {
  id: string;
  title: string;
  provider: string;
}

export interface Achievement {
  id: string;
  title: string;
  role: string;
  description: string;
}

export const ABOUT_HERO = {
  badges: ["ABOUT ME", "FULL STACK"],
  eyebrow: "I'M",
  name: "ARPIT GUPTA",
  subtitle: "Full Stack / Frontend Developer",
  description1: "Full Stack / Frontend Developer with expertise in building dynamic, user-focused web applications. Skilled in developing responsive, visually appealing, and high-performance web applications while delivering seamless user experiences.",
  description2: "I have a strong foundation in UI/UX design, software development, and modern web technologies. I specialize in utilizing React.js, Next.js, and Node.js to build accessible and high-performance designs tailored to diverse user needs.",
  signature: "Arpit Gupta",
  focusAreas: [
    { icon: "⚡", label: "WEB APPS" },
    { icon: "🎨", label: "UI/UX DESIGN" },
    { icon: "🛠️", label: "FULL STACK" },
  ],
};

export const ABOUT_STATS: Stat[] = [
  { id: "experience", value: "2", label: "INTERNSHIPS" },
  { id: "projects", value: "10+", label: "PROJECTS" },
  { id: "cgpa", value: "8.35", label: "B.TECH CGPA" },
  { id: "certifications", value: "7", label: "CERTIFICATIONS" },
];

export const EDUCATION: TimelineEntry[] = [
  {
    id: "btech",
    period: "2021 - 2025",
    title: "Bachelor of Technology (B.Tech) - Computer Science & Engineering",
    organization: "Sagar Institute of Science and Technology, Bhopal (M.P.)",
    description: "CGPA: 8.35 / 10. Focused on Software Design, Data Structures & Algorithms, and modern engineering principles.",
  },
  {
    id: "class12",
    period: "2020 - 2021",
    title: "Class 12 (CBSE)",
    organization: "Nirmala English Medium Senior Secondary School, Dalli Rajhara (C.G.)",
    description: "Percentage: 81.6%. Focused on Physics, Chemistry, and Mathematics.",
  },
  {
    id: "class10",
    period: "2019 - 2020",
    title: "Class 10 (CBSE)",
    organization: "Nirmala English Medium Senior Secondary School, Dalli Rajhara (C.G.)",
    description: "Percentage: 76%.",
  },
];

export const EXPERIENCE: TimelineEntry[] = [
  {
    id: "itrika",
    period: "Sept 2023 - Dec 2023",
    title: "Frontend Developer Intern",
    organization: "Itrika (Remote)",
    description: "Designed and developed intuitive user interfaces using React.js. Improved user experience across web platforms. Contributed to scalable frontend architecture. Optimized performance and responsiveness. Ensured accessibility and modern design standards.",
  },
  {
    id: "ibm",
    period: "July 2024 - Aug 2024",
    title: "Front End Web Development Intern",
    organization: "IBM SkillsBuild (Remote)",
    description: "Led development of Green Hub Energy, an SDG-focused platform. Managed the project from requirement gathering to deployment. Handled UI/UX design and frontend development. Collaborated with cross-functional teams. Built a responsive and accessible web solution using React.js, JavaScript, Bootstrap, GSAP, CSS, and HTML5.",
  },
];

export const HOBBIES: Hobby[] = [
  { id: "basketball", icon: "🏀", title: "BASKETBALL", subtitle: "State Player" },
  { id: "hackathons", icon: "🏆", title: "HACKATHONS", subtitle: "SIH 2024 Participant" },
  { id: "design", icon: "🎨", title: "DESIGN", subtitle: "UI/UX & Color Theory" },
  { id: "coding", icon: "💻", title: "CODING", subtitle: "Building Interfaces" },
];

export const CERTIFICATIONS: Certification[] = [
  { id: "cert1", title: "Google UI/UX Design Certification", issuer: "Google" },
  { id: "cert2", title: "HackerRank Java Certification", issuer: "HackerRank" },
  { id: "cert3", title: "HackerRank JavaScript Certification", issuer: "HackerRank" },
  { id: "cert4", title: "HackerRank Python Certification", issuer: "HackerRank" },
  { id: "cert5", title: "Foundations of User Experience (UX) Design", issuer: "Google" },
  { id: "cert6", title: "HTML, CSS & JavaScript for Web Developers", issuer: "Johns Hopkins University" },
  { id: "cert7", title: "JavaScript Basics", issuer: "UC Davis" },
];

export const TRAININGS: Training[] = [
  { id: "train1", title: "10-Day Python Training", provider: "SISTec Gandhinagar" },
  { id: "train2", title: "15-Day Advanced Java Training", provider: "SISTec Gandhinagar" },
  { id: "train3", title: "15-Day Frontend Development Training", provider: "SISTec Gandhinagar" },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach1",
    title: "Smart India Hackathon (SIH) 2024",
    role: "Selected Participant",
    description: "Selected participant and represented SISTec Gandhinagar at the national level.",
  },
  {
    id: "ach2",
    title: "Nirmaan – Tech Skill Expo 2024",
    role: "Participant",
    description: "Participant in a national-level technology exhibition.",
  },
  {
    id: "ach3",
    title: "National Sagar Fiesta Fest 2024",
    role: "Event Coordinator",
    description: "Managed and coordinated major events including Clash of Codies, BGMI Tournament, and Painting Events.",
  },
  {
    id: "ach4",
    title: "State Basketball Tournament (NODALS)",
    role: "State Level Player",
    description: "Represented SISTec Gandhinagar at the state level basketball tournament.",
  },
];

export const PHILOSOPHY = {
  icon: "⚡",
  quote: '"I build systems that behave beautifully... and perform even better. I focus on creating responsive, accessible, and visually stunning user experiences that actually solve problems. Good design is not just what it looks like, but how it works."',
  signature: "- Arpit Gupta",
};
