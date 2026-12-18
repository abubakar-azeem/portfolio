/**
 * Content types. These describe the shape of everything in `src/data/`.
 * If you add a field here, TypeScript will tell you everywhere it's needed.
 */

export interface SocialLink {
  /** Used to pick the icon. */
  platform: 'github' | 'linkedin' | 'email' | 'x' | 'website';
  label: string;
  href: string;
  /** Short text shown next to the link, e.g. "@abubakar-azeem". */
  handle?: string;
}

export interface PersonalInfo {
  name: string;
  /** Shown after the name, e.g. in the browser tab: "Abubakar — Software Engineer". */
  title: string;
  location: string;
  email: string;
  /** Leave empty ('') to hide it. */
  phone?: string;
  /** Headline in the hero. Wrap a word in *asterisks* to set it in italic accent type. */
  headline: string;
  /** One or two sentences under the hero headline. */
  intro: string;
  /** Paragraphs for the About section. */
  about: string[];
  /** Short facts shown beside the About text. */
  facts: { label: string; value: string }[];
  /** A few core technologies shown in the hero and the About card. */
  highlightStack: string[];
  /** Small status line in the hero, e.g. where you currently work. Empty to hide. */
  status?: string;
  /** Path inside `public/`, e.g. "images/profile.webp". */
  profileImage: string;
  profileImageAlt: string;
  /** Path inside `public/`, e.g. "resume/resume.pdf". */
  resume: string;
  /** File name used when someone downloads the resume. */
  resumeFileName: string;
  socials: SocialLink[];
  /**
   * Optional: a form endpoint, e.g. https://formsubmit.co/ajax/you@example.com or https://formspree.io/f/xxxx.
   * When empty, the contact form opens the visitor's email app with the message filled in.
   */
  contactFormEndpoint?: string;
  seo: {
    /** Full URL where the site is deployed, e.g. "https://abubakar.dev". Used for social previews. */
    siteUrl: string;
    description: string;
    keywords: string[];
    /** Path inside `public/` for the social share image (1200×630). */
    ogImage: string;
  };
}

export type SkillIconName = 'server' | 'code' | 'layers' | 'database' | 'container' | 'bot' | 'smartphone' | 'shield';

export interface SkillGroup {
  title: string;
  /** Icon shown next to the group. One of: server, code, layers, database, container, bot, smartphone, shield. */
  icon: SkillIconName;
  /** One line describing how you use this group of skills. */
  description: string;
  skills: string[];
}

export interface ExperienceProduct {
  /** Product or project name, e.g. "GrabNgo". */
  name: string;
  /** One-line description of what the product is. */
  summary: string;
  responsibilities: string[];
  technologies: string[];
}

export interface Experience {
  company: string;
  position: string;
  /** Free text, e.g. "Oct 2025". */
  start: string;
  /** Free text, or "Present". */
  end: string;
  location?: string;
  /** e.g. "Full-time", "Internship". */
  type?: string;
  products: ExperienceProduct[];
}

export interface Project {
  name: string;
  /** Short label above the title, e.g. "AI Automation". */
  category: string;
  /** Free text, e.g. "Oct 2026" or "Nov 2024 – Jun 2025". */
  date: string;
  description: string;
  features: string[];
  stack: string[];
  /**
   * The flow drawn on the project cover when there is no screenshot,
   * e.g. ["Slack", "n8n", "AI Agent", "Reply"].
   */
  flow?: string[];
  /** Path inside `public/`, e.g. "images/projects/objectiq.webp". Optional. */
  image?: string;
  imageAlt?: string;
  /** Links are only shown when filled in. */
  repo?: string;
  demo?: string;
  /** Featured projects are shown large. Others are shown in a compact list. */
  featured?: boolean;
}

export interface Education {
  institution: string;
  degree: string;
  start: string;
  end: string;
  location?: string;
  details?: string[];
}

export interface NavItem {
  id: string;
  label: string;
}
