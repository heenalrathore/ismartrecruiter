export type NavItem = {
  label: string;
  href: string;
  description?: string;
  badge?: string;
};

export type NavColumn = {
  title: string;
  items: readonly NavItem[];
};

export type NavGroup = {
  label: string;
  href?: string;
  columns?: readonly NavColumn[];
  footerLinks?: readonly NavItem[];
};

export type FeatureIconName =
  | "analytics"
  | "automation"
  | "bot"
  | "calendar"
  | "candidate"
  | "chat"
  | "crm"
  | "globe"
  | "match"
  | "mic"
  | "portal"
  | "report"
  | "search"
  | "security"
  | "shield"
  | "source"
  | "sparkles"
  | "workflow";

export type PlatformTab = {
  id: string;
  label: string;
  headline: string;
  description: string;
  icon: FeatureIconName;
  features: readonly string[];
  ctaLabel: string;
  ctaHref: string;
};

export type AiAgent = {
  name: string;
  role: string;
  description: string;
  accent: "brand" | "violet" | "accent" | "amber" | "rose";
  image?: string;
};

export type AiCapability = {
  title: string;
  description: string;
  icon: FeatureIconName;
  href: string;
};

export type ComparisonRow = {
  capability: string;
  traditional: string;
  competitors: string;
  ismart: string;
};

export type AudienceSolution = {
  title: string;
  subtitle: string;
  description: string;
  icon: FeatureIconName;
  features: readonly string[];
  ctaLabel: string;
  href: string;
};

export type CaseStudy = {
  company: string;
  segment: string;
  challenge: string;
  outcome: string;
  metric: string;
  metricLabel: string;
};

export type Testimonial = {
  quote: string;
  name: string;
  title: string;
  company: string;
  country: string;
  rating: number;
};

export type IntegrationCategory = {
  category: string;
  tools: readonly string[];
};

export type Faq = {
  question: string;
  answer: string;
};

export type PricingPlan = {
  name: string;
  description: string;
  price: string;
  priceNote: string;
  highlighted?: boolean;
  limits: readonly string[];
  features: readonly string[];
  ctaLabel: string;
};

export type PricingSegment = {
  id: string;
  label: string;
  headline: string;
  description: string;
  plans: readonly PricingPlan[];
};

export type ComparisonCategory = {
  category: string;
  rows: readonly {
    feature: string;
    availability: readonly boolean[];
    ai?: boolean;
  }[];
};

export type FooterColumn = {
  title: string;
  links: readonly NavItem[];
};

export type BlogPost = {
  title: string;
  category: string;
  summary: string;
  readTime: string;
  date: string;
  author: string;
};

export type Award = {
  name: string;
  source: string;
  year: string;
};

export type OfficeLocation = {
  country: string;
  city: string;
  flag: string;
};

export type Stat = {
  value: string;
  label: string;
};

export type FeatureBlock = {
  title: string;
  description: string;
  icon: FeatureIconName;
  bullets?: readonly string[];
};

export type ApiSuccess<T> = {
  success: true;
  data: T;
  message?: string;
};

export type ApiFailure = {
  success: false;
  message: string;
  errors: Record<string, string>;
};

export type ApiResponse<T> = ApiSuccess<T> | ApiFailure;

export type LeadRecord = {
  id: string;
  firstName: string;
  lastName: string;
  workEmail: string;
  company: string;
  hiringVolume: string;
  message: string;
  createdAt: string;
};

export type NewsletterRecord = {
  id: string;
  email: string;
  createdAt: string;
};
