export interface ProjectStat {
  value: string;
  label: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  icon?: string;
  svgPath?: string;
  version?: string;
  stats?: ProjectStat[];
  tags: string[];
  year: string;
  liveUrl?: string;
  githubUrl?: string;
  featured?: boolean;
  emoji?: string;
  category: "WEB APPS" | "FULL STACK" | "FRONTEND" | "BACKEND" | "DEVOPS";
}
