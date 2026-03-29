export type JournalCategory = "WEB DEV" | "BACKEND" | "DEVOPS" | "UI/UX" | "CAREER";

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  category: JournalCategory;
  date: string;
  readTime: string;
  tags: string[];
  emoji: string;
  featured?: boolean;
  slug: string;
}
