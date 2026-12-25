export type PortfolioCategory =
  | 'All'
  | 'Copywriting'
  | 'Brand Storytelling'
  | 'Creative Writing'
  | 'Poetry & Fiction'
  | 'Branding'
  | 'Content Creation'
  | 'Creative Production'
  | 'Event Projects';

export type WorkClassification =
  | 'All'
  | 'Original Work'
  | 'Self-Initiated Concept Project';

export type JournalCategory =
  | 'All'
  | 'Article'
  | 'Poetry'
  | 'Romantic Prose'
  | 'Serialized Fiction';

export type PageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'project-detail'
  | 'writing'
  | 'writing-detail'
  | 'journal'
  | 'journal-article'
  | 'studio-desk'
  | 'contact';

export interface ParsedRoute {
  page: PageId;
  slug?: string;
}

export interface PortfolioDeliverable {
  label: string;
  detail: string;
}

export interface FictionChapter {
  number: number;
  title: string;
  summary?: string;
  body?: string[];
}

export interface CaptionPost {
  number: number;
  label: string;
  text: string;
}

export interface ExperienceElement {
  number: string;
  title: string;
  detail: string;
}

export interface PortfolioProject {
  slug: string;
  index: string;
  title: string;
  subtitleLabel?: string;
  category: Exclude<PortfolioCategory, 'All'>;
  classification: Exclude<WorkClassification, 'All'>;
  status: string;
  format: string;
  summary: string;
  excerpt: string;
  tagline?: string;
  image?: string;
  imageAlt?: string;
  aspectClass?: string;
  context: string;
  objective?: string;
  creativeDirection?: string;
  creativeDirectionList?: string[];
  coreMessage?: string;
  isOngoingStory?: boolean;
  sampleTitle?: string;
  sampleBody: string[];
  preserveLineBreaks?: boolean;
  chapters?: FictionChapter[];
  captions?: CaptionPost[];
  experienceElements?: ExperienceElement[];
  deliverables: PortfolioDeliverable[];
  externalUrl?: string;
}

export interface JournalEntry {
  slug: string;
  issue: string;
  title: string;
  subtitleLabel?: string;
  category: Exclude<JournalCategory, 'All'>;
  classification: 'Original Work';
  dateLabel: string;
  readTime: string;
  summary: string;
  image?: string;
  imageAlt?: string;
  body: string[];
  preserveLineBreaks?: boolean;
  isOngoingStory?: boolean;
  chapters?: FictionChapter[];
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  discipline: string;
  summary: string;
  focus: string;
  inquiryType: string;
}

export interface InquiryFormData {
  name: string;
  email: string;
  company: string;
  projectType: string;
  description: string;
  budget: string;
  timeline: string;
}

export interface InquiryValidationErrors {
  name?: string;
  email?: string;
  projectType?: string;
  description?: string;
}

export interface SeoMeta {
  title: string;
  description: string;
}
