export interface SkillItem {
  name: string;
  level: number; // 0–100
}

export interface SkillCategory {
  id: string;
  title: string;
  emoji: string;
  skills: SkillItem[];
  tags: string[];
}

export interface ToolItem {
  name: string;
  emoji: string;
}
