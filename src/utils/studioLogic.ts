import type {
  InquiryFormData,
  InquiryValidationErrors,
  JournalCategory,
  JournalEntry,
  ParsedRoute,
  PortfolioCategory,
  PortfolioProject,
  SeoMeta,
  WorkClassification,
} from '../types/studio';

export function filterPortfolioProjects(
  projects: PortfolioProject[],
  category: PortfolioCategory,
  classification: WorkClassification = 'All'
): PortfolioProject[] {
  return projects.filter((project) => {
    const matchesCategory = category === 'All' || project.category === category;
    const matchesClassification =
      classification === 'All' || project.classification === classification;
    return matchesCategory && matchesClassification;
  });
}

export function filterJournalEntries(
  entries: JournalEntry[],
  category: JournalCategory
): JournalEntry[] {
  if (category === 'All') {
    return entries;
  }
  return entries.filter((entry) => entry.category === category);
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isValidEmail(email: string): boolean {
  const value = normalizeEmail(email);
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
}

export function validateInquiry(form: InquiryFormData): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!form.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (form.name.trim().length < 2) {
    errors.name = 'Please enter at least 2 characters for your name.';
  }

  if (!form.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!isValidEmail(form.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!form.projectType.trim()) {
    errors.projectType = 'Please select a project type.';
  }

  if (!form.description.trim()) {
    errors.description = 'Please share a brief overview of your project or inquiry.';
  } else if (form.description.trim().length < 15) {
    errors.description = 'Please include a bit more detail (at least 15 characters).';
  }

  return errors;
}

export function formatInquirySummary(form: InquiryFormData): string {
  const lines: string[] = [
    'Hello EVE Creative Studio,',
    '',
    `Name: ${form.name.trim() || '[Your name]'}`,
    `Email: ${form.email.trim() || '[Your email]'}`,
  ];

  if (form.company.trim()) {
    lines.push(`Company / Brand: ${form.company.trim()}`);
  }

  lines.push(`Project Type: ${form.projectType.trim() || '[Select project type]'}`);

  if (form.budget.trim()) {
    lines.push(`Budget Range: ${form.budget.trim()}`);
  }

  if (form.timeline.trim()) {
    lines.push(`Expected Timeline: ${form.timeline.trim()}`);
  }

  lines.push('', 'Project Details:', form.description.trim() || '[Share your idea or opportunity]');
  lines.push('', 'Looking forward to hearing from you.');

  return lines.join('\n');
}

export function buildMailtoUrl(recipientEmail: string, form: InquiryFormData): string {
  const subjectPrefix = form.projectType.trim() ? form.projectType.trim() : 'Project Inquiry';
  const senderLabel = form.name.trim() ? ` — ${form.name.trim()}` : '';
  const subject = `EVE Creative Studio Inquiry: ${subjectPrefix}${senderLabel}`;
  const body = formatInquirySummary(form);
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGeneralMailtoUrl(recipientEmail: string): string {
  const subject = 'General Inquiry — EVE Creative Studio';
  const body =
    'Hello EVE Creative Studio,\n\nI would love to start a conversation regarding a creative project or opportunity.\n\nBest regards,';
  return `mailto:${recipientEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildWhatsAppUrl(internationalPhoneDigits: string, form: InquiryFormData): string {
  const digits = internationalPhoneDigits.replace(/\D/g, '');
  const message = formatInquirySummary(form);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(internationalPhoneDigits: string): string {
  const digits = internationalPhoneDigits.replace(/\D/g, '');
  const message = 'Hello EVE Creative Studio, I would like to discuss a creative project or opportunity.';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function parseRoute(pathname: string): ParsedRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';

  if (cleaned === '/') return { page: 'home' };
  if (cleaned === '/about') return { page: 'about' };
  if (cleaned === '/services') return { page: 'services' };
  if (cleaned === '/portfolio') return { page: 'portfolio' };
  if (cleaned.startsWith('/portfolio/')) {
    const slug = cleaned.slice('/portfolio/'.length).trim();
    return slug ? { page: 'project-detail', slug } : { page: 'portfolio' };
  }
  if (cleaned === '/writing') return { page: 'writing' };
  if (cleaned.startsWith('/writing/')) {
    const slug = cleaned.slice('/writing/'.length).trim();
    return slug ? { page: 'writing-detail', slug } : { page: 'writing' };
  }
  if (cleaned === '/journal') return { page: 'writing' };
  if (cleaned.startsWith('/journal/')) {
    const slug = cleaned.slice('/journal/'.length).trim();
    return slug ? { page: 'writing-detail', slug } : { page: 'writing' };
  }
  if (cleaned === '/studio-desk') return { page: 'studio-desk' };
  if (cleaned === '/contact') return { page: 'contact' };

  return { page: 'home' };
}

export function getPageSeo(route: ParsedRoute): SeoMeta {
  switch (route.page) {
    case 'about':
      return {
        title: 'About — EVE Creative Studio',
        description:
          'Creativity begins with paying attention. Learn about EVE Creative Studio and approximately 2.5 years of writing experience.',
      };
    case 'services':
      return {
        title: 'Services — EVE Creative Studio',
        description:
          'Explore all 8 disciplines at EVE Creative Studio: copywriting, brand storytelling, creative writing, poetry & fiction, branding & brand voice, content creation, creative production, and event concepts.',
      };
    case 'portfolio':
      return {
        title: 'Selected Concepts — EVE Creative Studio',
        description:
          'Explore 8 self-initiated concept projects demonstrating storytelling, brand communication, creative direction, and content development.',
      };
    case 'project-detail':
      return {
        title: 'Concept Project — EVE Creative Studio',
        description: 'Inspect creative direction, objectives, and concept deliverables at EVE Creative Studio.',
      };
    case 'writing':
    case 'journal':
      return {
        title: 'The Writing — EVE Creative Studio',
        description:
          'Read EVE Creative Studio’s dedicated collection of original writing: reflective essay, poetry, romantic prose, and serialized fiction.',
      };
    case 'writing-detail':
    case 'journal-article':
      return {
        title: 'Reading Room — The Writing | EVE Creative Studio',
        description: 'Dedicated literary reading room for EVE Creative Studio’s original writing.',
      };
    case 'studio-desk':
      return {
        title: 'Studio Desk — EVE Creative Studio',
        description:
          'Interactive editorial brief and manuscript refinement workspace helping shape stories, voice, and creative concepts.',
      };
    case 'contact':
      return {
        title: 'Contact — EVE Creative Studio',
        description:
          'Have something worth saying? Reach EVE Creative Studio directly via email (eveokanu@gmail.com) or WhatsApp (07036929836).',
      };
    default:
      return {
        title: 'EVE Creative Studio — Storytelling, Copywriting & Creative Direction',
        description:
          'Words that stay. Stories that speak. Ideas that connect. Read EVE’s original writing and explore self-initiated concept projects.',
      };
  }
}

export function validateStudioInput(text: string, minLength = 10, maxLength = 3000): string | null {
  const trimmed = text.trim();
  if (!trimmed) {
    return 'Please enter your notes, draft, or brief before running the desk.';
  }
  if (trimmed.length < minLength) {
    return `Please provide at least ${minLength} characters so there is enough context to work with.`;
  }
  if (trimmed.length > maxLength) {
    return `Please keep your input under ${maxLength} characters.`;
  }
  return null;
}

export function buildRoutePath(page: ParsedRoute['page'], slug?: string): string {
  switch (page) {
    case 'home':
      return '/';
    case 'about':
      return '/about';
    case 'services':
      return '/services';
    case 'portfolio':
      return '/portfolio';
    case 'project-detail':
      return slug ? `/portfolio/${slug}` : '/portfolio';
    case 'writing':
    case 'journal':
      return '/writing';
    case 'writing-detail':
    case 'journal-article':
      return slug ? `/writing/${slug}` : '/writing';
    case 'studio-desk':
      return '/studio-desk';
    case 'contact':
      return '/contact';
  }
}
