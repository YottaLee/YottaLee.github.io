import type { StaticImageData } from "next/image";

export type Locale = "en" | "zh";

export type SocialIcon =
  | "github"
  | "linkedin"
  | "x"
  | "scholar"
  | "huggingface";

export interface SocialLink {
  name: string;
  url: string;
  icon: SocialIcon;
}

export interface WorkEntry {
  company: string;
  link: string;
  badges: string[];
  title: string;
  start: string;
  end: string | null;
  description: string;
  highlights?: string[];
}

export interface EducationEntry {
  school: string;
  degree: string;
  start: string;
  end: string | null;
}

export interface Project {
  title: string;
  techStack: string[];
  description: string;
  link?: string;
}

export interface SectionTitles {
  summary: string;
  work: string;
  education: string;
  skills: string;
  projects: string;
}

export interface UiLabels {
  present: string;
  switchLangLabel: string;
  switchLangAria: string;
  switchLangCommand: string;
  commandPlaceholder: string;
  commandEmpty: string;
  commandActionsHeading: string;
  commandLinksHeading: string;
  commandPrint: string;
  commandCopyEmail: string;
  commandHintPrefix: string;
  commandHintSuffix: string;
}

export interface ResumeData {
  locale: Locale;
  name: string;
  location: string;
  locationLink: string;
  about: string;
  summary: string;
  avatar: StaticImageData;
  siteUrl: string;
  personalWebsiteUrl?: string;
  contact: {
    email: string;
    tel: string;
    social: SocialLink[];
  };
  education: EducationEntry[];
  work: WorkEntry[];
  skills: string[];
  projects: Project[];
  sectionTitles: SectionTitles;
  ui: UiLabels;
}
