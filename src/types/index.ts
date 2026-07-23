import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

/** A single item in the primary navigation menu. */
export interface NavItem {
  label: string;
  /** Section id (without "#") the link scrolls to. */
  href: string;
}

/** A social profile link rendered as an icon button. */
export interface SocialLink {
  label: string;
  href: string;
  icon: IconType;
}

/** A short "current focus" tag shown in the About section. */
export interface FocusArea {
  label: string;
  icon: IconType;
}

/** A technical skill with a proficiency level used to animate a progress bar. */
export interface Skill {
  name: string;
  /** Proficiency from 0-100, drives the animated skill bar width. */
  level: number;
  icon: IconType;
}

/** A group of related skills, e.g. "Backend", "Frontend", "Database". */
export interface SkillCategory {
  title: string;
  skills: Skill[];
}

/** A single portfolio project. */
export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  features?: string[];
  techStack?: string[];
  githubUrl?: string;
  frontendUrl?: string;
  backendUrl?: string;
  liveUrl?: string;
  image?: string;
  featured?: boolean;
  /** Monogram icon shown in the card's browser-mockup header when no screenshot is available. */
  icon?: LucideIcon;
}

/** A single role in the experience timeline. */
export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  description: string;
  highlights?: string[];
}
