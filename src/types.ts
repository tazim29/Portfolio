export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  tags: string[];
  category: "marketing" | "social" | "graphics" | "web" | "all";
  image?: string;
  color: string; // Tailwind background color class e.g., 'bg-yellow-200'
  link?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string; // name of lucide icon
  color: string;
  bullets: string[];
}

export interface SkillCategory {
  title: string;
  color: string;
  skills: string[];
}

export interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  countries?: string[];
  color: string;
}
