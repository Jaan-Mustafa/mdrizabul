// Type definitions for portfolio data

export interface SocialLink {
  platform: string;
  url: string;
  icon?: string;
}

export interface HeroSection {
  name: string;
  tagline: string;
  intro: string;
  bio: string[];
  profileImage?: string;
  socialLinks: SocialLink[];
}

export interface AboutFocus {
  title: string;
  description: string;
}

export interface QuickFact {
  label: string;
  value: string;
}

export interface AboutSection {
  paragraphs: string[];
  focuses: AboutFocus[];
  quickFacts: QuickFact[];
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  status: 'Reading' | 'Read';
  note?: string;
  link?: string;
}

export interface JourneyEntry {
  id: string;
  year: string;
  period: string;
  title: string;
  subtitle?: string;
  description: string[];
}

export interface TravelPlace {
  id: string;
  slug: string;
  place: string;
  region: string;
  year: string;
  date?: string;
  startDate?: string;
  note: string;
  images?: string[];
  story?: string[];
}

export interface Link {
  text: string;
  url: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  logo: string;
  logoColor?: string;
  description: string[];
  links?: Link[];
  highlights?: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  links: {
    github?: string;
    demo?: string;
    article?: string;
  };
  featured: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  readTime: string;
  slug: string;
  content?: string;
}

export interface ContactInfo {
  email: string;
  social: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    instagram?: string;
    youtube?: string;
  };
  location?: string;
}
