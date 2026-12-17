export type ProductStatus = 'Live' | 'In Development' | 'Planned';

export type ApplicationStatus = 'submitted' | 'reviewing' | 'shortlisted' | 'archived';

export type EnquiryType = 'business' | 'partnership' | 'general';

export type EnquiryStatus = 'new' | 'in_progress' | 'resolved';

export interface TeamMember {
  id: string;
  fullName: string;
  identityTag?: string;
  position: string;
  photoUrl: string;
  linkedinUrl?: string;
  githubUrl?: string;
  xUrl?: string;
  displayOrder: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ProductListing {
  id: string;
  slug: string;
  name: string;
  category: string;
  status: ProductStatus;
  description: string;
  features: string[];
  websiteUrl?: string;
  imageUrl?: string;
  displayOrder: number;
  active: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface JobOpening {
  id: string;
  title: string;
  department: string;
  commitmentType: string;
  location: string;
  summary: string;
  responsibilities: string[];
  isOpen: boolean;
  displayOrder: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CareerApplication {
  id: string;
  fullName: string;
  email: string;
  whatsappNumber: string;
  location: string;
  position: string;
  relevantSkills: string;
  portfolioUrl: string;
  linkedinUrl?: string;
  motivation: string;
  additionalInfo?: string;
  consentAccepted: boolean;
  status: ApplicationStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactEnquiry {
  id: string;
  fullName: string;
  email: string;
  organization?: string;
  enquiryType: EnquiryType;
  subject: string;
  message: string;
  status: EnquiryStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

// Validation constants synchronized verbatim with firebase-blueprint.json & firestore.rules
export const FIELD_LIMITS = {
  EMAIL_REGEX: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ID_REGEX: /^[a-zA-Z0-9_-]+$/,
  SLUG_REGEX: /^[a-z0-9-]+$/,
  FULL_NAME_MIN: 2,
  FULL_NAME_MAX: 120,
  EMAIL_MIN: 5,
  EMAIL_MAX: 160,
  WHATSAPP_MIN: 6,
  WHATSAPP_MAX: 40,
  LOCATION_MIN: 2,
  LOCATION_MAX: 120,
  POSITION_MIN: 2,
  POSITION_MAX: 120,
  SKILLS_MIN: 3,
  SKILLS_MAX: 1500,
  URL_MIN: 4,
  URL_MAX: 300,
  MOTIVATION_MIN: 10,
  MOTIVATION_MAX: 3000,
  ADDITIONAL_INFO_MAX: 2000,
  ORGANIZATION_MAX: 160,
  SUBJECT_MIN: 3,
  SUBJECT_MAX: 160,
  MESSAGE_MIN: 10,
  MESSAGE_MAX: 3000,
} as const;
