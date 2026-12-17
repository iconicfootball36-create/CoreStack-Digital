import type { JobOpening, ProductListing, TeamMember } from '../types';

export const COMPANY_INFO = {
  name: 'CoreStack Digital',
  tagline: 'Building Digital Solutions That Scale.',
  positioning:
    'CoreStack Digital is a technology company that builds digital products and solutions designed to solve real problems, improve experiences and create meaningful impact.',
  vision:
    'To become a technology company that owns and operates multiple successful digital products.',
  mission:
    'To create useful, accessible and scalable technology solutions that address real-world challenges.',
  aboutVision:
    'To build a portfolio of successful digital products that create meaningful impact across industries and markets.',
  // Configurable via environment variables; empty string triggers clean configurable placeholder notice on Contact page
  email: import.meta.env.VITE_COMPANY_EMAIL?.trim() || '',
  socialLinks: {
    linkedin: import.meta.env.VITE_LINKEDIN_URL?.trim() || '',
    x: import.meta.env.VITE_X_URL?.trim() || '',
    github: import.meta.env.VITE_GITHUB_URL?.trim() || '',
  },
} as const;

export const CORE_VALUES = [
  {
    number: '01',
    title: 'Innovation',
    description:
      'We examine real bottlenecks with fresh engineering perspective and build practical digital tools rather than chasing short-lived trends.',
  },
  {
    number: '02',
    title: 'Ownership',
    description:
      'We take full accountability for the products we design, ship, and maintain—treating every release as a long-term commitment to users.',
  },
  {
    number: '03',
    title: 'Excellence',
    description:
      'From system architecture to interface clarity, we hold our software to high technical and product standards.',
  },
  {
    number: '04',
    title: 'Integrity',
    description:
      'We communicate honestly about what we build, what stage our products are in, and what collaborators can expect when working with us.',
  },
  {
    number: '05',
    title: 'Collaboration',
    description:
      'Strong digital products require product builders, designers, operators, and growth thinkers solving problems side by side.',
  },
  {
    number: '06',
    title: 'Continuous Improvement',
    description:
      'Every product iteration is guided by real user feedback, measured learning, and disciplined refinement over time.',
  },
] as const;

export const CONFIRMED_TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'tiamiyu-abdulsalam-adedayo',
    fullName: 'Tiamiyu Abdulsalam Adedayo',
    identityTag: 'SalamDev',
    position: 'Founder & CEO',
    photoUrl: '/assets/aistudio/ChatGPT_Image_Dec_17__2026__04_08_45_PM_6ab67520.webp',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'lateef-fawas-morenikeji',
    fullName: 'Lateef Fawas Morenikeji',
    position: 'Senior Operations Manager',
    photoUrl: '/assets/aistudio/ChatGPT_Image_Dec_17__2026__04_08_03_PM_1564503a.webp',
    displayOrder: 2,
    active: true,
  },
];

export const CONFIRMED_PRODUCTS: ProductListing[] = [
  {
    id: 'learnora',
    slug: 'learnora',
    name: 'Learnora',
    category: 'Education Technology (EdTech)',
    status: 'Live',
    description:
      'Learnora is an AI-powered academic companion designed to help students understand difficult topics, organize their studies and improve their learning experience.',
    features: [
      'AI Tutor',
      'AI Notes',
      'Quizzes',
      'Flashcards',
      'PDF-based learning',
      'Study organization',
    ],
    websiteUrl: 'https://learnora.ai.studio/',
    imageUrl:
      '/assets/aistudio/Learnora_-_Turn_what_you_have_into_what_you_know_-_Google_Chrome_11_2_2026_9_27_35_AM__1__bdd9ae88.png',
    displayOrder: 1,
    active: true,
  },
  {
    id: 'getitdone',
    slug: 'getitdone',
    name: 'GetItDone',
    category: 'Local Services Marketplace',
    status: 'In Development',
    description:
      'GetItDone is an upcoming platform concept intended to connect people who need services with individuals offering those services.',
    features: [
      'Service request matching',
      'Local provider discovery',
      'Structured task coordination',
    ],
    websiteUrl: '',
    imageUrl: '',
    displayOrder: 2,
    active: true,
  },
];

export const CONFIRMED_JOB_OPENINGS: JobOpening[] = [
  {
    id: 'marketing-growth-lead',
    title: 'Marketing & Growth Lead',
    department: 'Growth & Marketing',
    commitmentType: 'Volunteer / Internship',
    location: 'Remote',
    summary:
      'Shape positioning, product launch campaigns, and organic user acquisition strategies for CoreStack Digital products including Learnora.',
    responsibilities: [
      'Plan and execute product awareness campaigns across relevant student and digital channels',
      'Collaborate with product leadership on messaging, positioning, and user onboarding feedback',
      'Track early acquisition experiments and report clear learnings to the team',
    ],
    isOpen: true,
    displayOrder: 1,
  },
  {
    id: 'frontend-developer',
    title: 'Frontend Developer',
    department: 'Engineering',
    commitmentType: 'Volunteer / Internship',
    location: 'Remote',
    summary:
      'Build responsive, accessible, production-grade web interfaces using React, TypeScript, and modern CSS across CoreStack Digital products.',
    responsibilities: [
      'Translate product specifications and UI designs into clean, maintainable TypeScript components',
      'Maintain high standards for responsiveness, accessibility, and frontend performance',
      'Partner with product and design contributors during active development sprints',
    ],
    isOpen: true,
    displayOrder: 2,
  },
  {
    id: 'ui-ux-graphic-designer',
    title: 'UI/UX & Graphic Designer',
    department: 'Product Design',
    commitmentType: 'Volunteer / Internship',
    location: 'Remote',
    summary:
      'Design intuitive user flows, product interfaces, and consistent brand visuals that keep CoreStack Digital products clear and trustworthy.',
    responsibilities: [
      'Create user interface layouts, component systems, and interactive prototypes for web products',
      'Produce visual assets and product communication graphics aligned with brand guidelines',
      'Conduct usability reviews with leadership to simplify complex workflows',
    ],
    isOpen: true,
    displayOrder: 3,
  },
  {
    id: 'business-development-partnerships',
    title: 'Business Development & Partnerships',
    department: 'Strategy & Partnerships',
    commitmentType: 'Volunteer / Internship',
    location: 'Remote',
    summary:
      'Identify strategic institutional relationships, campus or community collaborations, and ecosystem opportunities that expand product reach.',
    responsibilities: [
      'Research and initiate outreach to relevant educational, community, and industry partners',
      'Prepare structured partnership proposals aligned with product capabilities',
      'Coordinate follow-ups and feedback loops with CoreStack Digital operations leadership',
    ],
    isOpen: true,
    displayOrder: 4,
  },
];
