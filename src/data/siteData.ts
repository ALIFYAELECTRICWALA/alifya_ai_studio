import { studioAssets } from '../lib/assets';

export type PageRoute = 'home' | 'services' | 'products' | 'contact';

export const CONTACT_INFO = {
  studioName: 'ALIFYA AI STUDIO',
  fullName: 'Alifya Electricwala',
  tagline: 'Imagine. Create. Innovate. The Future Is AI-Powered.',
  location: 'Mumbai, Maharashtra, India',
  phoneDisplay: '+91 91365 90052',
  phoneHref: 'tel:+919136590052',
  whatsappNumber: '919136590052',
  email: 'amazingapp12345678@gmail.com',
  emailHref: 'mailto:amazingapp12345678@gmail.com',
  instagramHandle: '@alifya_electricwala',
  instagramUrl: 'https://www.instagram.com/alifya_electricwala/',
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${CONTACT_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_LINKS = {
  consultation: buildWhatsAppUrl(
    'Hi Alifya, I would like to book a consultation to discuss your services.'
  ),
  connect: buildWhatsAppUrl('Hi Alifya, I would like to connect with you.'),
  generalServices: buildWhatsAppUrl("Hi Alifya, I'd like to discuss your services."),
  aiFilmmaking: buildWhatsAppUrl(
    'Hi Alifya, I would like to explore AI Filmmaking & Brand Films.'
  ),
  ugcAds: buildWhatsAppUrl(
    'Hi Alifya, I would like to explore UGC Ads & AI Advertisements.'
  ),
  aiEducation: buildWhatsAppUrl(
    'Hi Alifya, I would like to explore AI Education & Training.'
  ),
  webAppDev: buildWhatsAppUrl(
    'Hi Alifya, I would like to explore Website & App Development.'
  ),
  workshop: buildWhatsAppUrl(
    'Hi Alifya, I would like to join the AI Content Creation Workshop.'
  ),
  creatorProgram: buildWhatsAppUrl(
    'Hi Alifya, I would like to enquire about the AI Creator Program.'
  ),
  personalizedLearning: buildWhatsAppUrl(
    'Hi Alifya, I would like to discuss my personalized AI learning goals.'
  ),
} as const;

export interface ExperienceItem {
  id: string;
  title: string;
  subtitle: string;
  icon: 'graduation' | 'handshake' | 'globe' | 'film';
}

export const EXPERIENCE_ITEMS: ExperienceItem[] = [
  {
    id: 'education',
    title: 'B.Sc. Computer Science',
    subtitle: 'Academic Background',
    icon: 'graduation',
  },
  {
    id: 'brands',
    title: '150+ Brand Collaborations',
    subtitle: 'Sponsored Brand Experience',
    icon: 'handshake',
  },
  {
    id: 'international',
    title: 'International Clients',
    subtitle: 'Hands-on Game Design and App Development Experience',
    icon: 'globe',
  },
  {
    id: 'ai-tech',
    title: 'AI & Creative Technology',
    subtitle: 'AI Filmmaking, Digital Content and Creative Projects',
    icon: 'film',
  },
];

export const BRAND_PARTNERS: string[] = [
  'Dot & Key',
  'Vaseline',
  'Aviora',
  'Santerra',
  'The Love Co.',
  'Blue Nectar',
  'Hira Perfumes',
  'Himalaya',
  'Pilgrim',
  'Novology',
  'Bodywise',
  'Pantene',
  'Head & Shoulders',
  'And Many More',
];

export interface ServiceCardItem {
  id: string;
  index: string;
  category: 'film' | 'marketing' | 'education' | 'development';
  categoryLabel: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  whatsappUrl: string;
  ctaLabel: string;
}

export const CORE_SERVICES: ServiceCardItem[] = [
  {
    id: 'ai-filmmaking',
    index: '01',
    category: 'film',
    categoryLabel: 'Filmmaking',
    title: 'AI Filmmaking & Brand Films',
    description:
      'Cinematic AI-powered brand narratives and visual stories designed with editorial direction and emotional resonance.',
    deliverables: [
      'Concept development & visual storyboards',
      'Generative video direction & color grading',
      'Sound design, voiceover & final cut delivery',
    ],
    image: studioAssets.cinemaCamera,
    imageAlt: 'Sleek cinema camera and color-grading monitor on a warm travertine studio desk',
    whatsappUrl: WHATSAPP_LINKS.aiFilmmaking,
    ctaLabel: 'Explore Service',
  },
  {
    id: 'ugc-ads',
    index: '02',
    category: 'marketing',
    categoryLabel: 'Commercials',
    title: 'UGC Ads & AI Advertisements',
    description:
      'High-converting creator-led UGC and AI-enhanced commercial campaigns tailored for modern consumer brands.',
    deliverables: [
      'Scripted UGC hooks & product storytelling',
      'AI-enhanced commercial product visuals',
      'Multi-format cuts for Reels & paid campaigns',
    ],
    image: studioAssets.ugcSkincare,
    imageAlt: 'Luxury skincare bottles and royal blue glass prism on warm ivory travertine',
    whatsappUrl: WHATSAPP_LINKS.ugcAds,
    ctaLabel: 'Explore Service',
  },
  {
    id: 'ai-education',
    index: '03',
    category: 'education',
    categoryLabel: 'Education',
    title: 'AI Education & Training',
    description:
      'Structured workshops and mentorship empowering creators, teams, and students to master generative AI workflows.',
    deliverables: [
      'Live practical tool demonstrations',
      'Custom team & creator workflow blueprints',
      '1-on-1 feedback and portfolio direction',
    ],
    image: studioAssets.aiEducation,
    imageAlt: 'Minimalist studio desk with architectural sketchbook, olive branch, and laptop',
    whatsappUrl: WHATSAPP_LINKS.aiEducation,
    ctaLabel: 'Explore Service',
  },
  {
    id: 'web-app-dev',
    index: '04',
    category: 'development',
    categoryLabel: 'Engineering',
    title: 'Website & App Development',
    description:
      'Custom, high-craft websites and interactive applications engineered with clean architecture and modern UX.',
    deliverables: [
      'Responsive web & mobile application builds',
      'Editorial UI/UX architecture & prototypes',
      'AI-assisted engineering & launch support',
    ],
    image: studioAssets.appDevWorkspace,
    imageAlt: 'Ultra-wide monitor and tablet displaying UI/UX wireframes and code',
    whatsappUrl: WHATSAPP_LINKS.webAppDev,
    ctaLabel: 'Explore Service',
  },
];

export interface CuratedServiceItem {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  icon: 'videocam' | 'movie' | 'sparkles' | 'play';
  whatsappUrl: string;
}

export const CURATED_SERVICES: CuratedServiceItem[] = [
  {
    id: 'content-creation',
    index: '01',
    eyebrow: 'Digital Storytelling',
    title: 'Content Creation',
    description:
      'High-impact visual storytelling, social-first campaigns, and creator-led digital content tailored for modern brands.',
    image: studioAssets.ugcSkincare,
    imageAlt: 'Editorial skincare campaign photography on warm ivory travertine',
    icon: 'videocam',
    whatsappUrl: buildWhatsAppUrl("Hi Alifya, I'd like to discuss Content Creation services."),
  },
  {
    id: 'brand-films',
    index: '02',
    eyebrow: 'Commercial Cinema',
    title: 'Brand Films',
    description:
      'Cinematic, narrative-driven commercial films crafted to elevate brand identity and emotional resonance.',
    image: studioAssets.cinemaCamera,
    imageAlt: 'Cinema camera and color grading setup for commercial brand films',
    icon: 'movie',
    whatsappUrl: buildWhatsAppUrl("Hi Alifya, I'd like to discuss Brand Films."),
  },
  {
    id: 'ai-films',
    index: '03',
    eyebrow: 'Generative Filmmaking',
    title: 'AI Films',
    description:
      'Museum-grade generative AI filmmaking, visual world-building, and next-generation directorial storytelling.',
    image: studioAssets.creativeRdStudio,
    imageAlt: 'Creative technologist working at a luminous blue and ivory studio display',
    icon: 'sparkles',
    whatsappUrl: buildWhatsAppUrl("Hi Alifya, I'd like to discuss AI Films."),
  },
  {
    id: 'youtube-creation',
    index: '04',
    eyebrow: 'Channel Architecture',
    title: 'YouTube Creation',
    description:
      'End-to-end YouTube strategy, scripting, AI-enhanced production, and channel growth systems.',
    image: studioAssets.youtubeStudio,
    imageAlt: 'Minimalist YouTube creator desk with broadcast microphone and cinema lens',
    icon: 'play',
    whatsappUrl: buildWhatsAppUrl("Hi Alifya, I'd like to discuss YouTube Creation services."),
  },
];

export const WHY_WORK_ITEMS: { number: string; text: string }[] = [
  {
    number: '01',
    text: 'B.Sc. Computer Science foundation ensuring technical depth in every creative project.',
  },
  {
    number: '02',
    text: 'Proven track record across 150+ sponsored brand collaborations.',
  },
  {
    number: '03',
    text: 'International client experience in game design and application development.',
  },
  {
    number: '04',
    text: 'End-to-end AI filmmaking and brand storytelling under one roof.',
  },
  {
    number: '05',
    text: 'Audience-first UGC and commercial ad strategies built for measurable impact.',
  },
  {
    number: '06',
    text: 'Clear, practical AI education tailored for real-world creative workflows.',
  },
  {
    number: '07',
    text: 'Collaborative, transparent process from initial concept to final delivery.',
  },
];

export interface CurriculumTopic {
  label: string;
  detail: string;
}

export const MASTERCLASS_TOPICS: CurriculumTopic[] = [
  {
    label: 'AI image generation',
    detail: 'Lighting, composition, style consistency, and art-directed campaign stills.',
  },
  {
    label: 'AI video generation',
    detail: 'Camera motion, temporal coherence, and cinematic sequence building.',
  },
  {
    label: 'AI filmmaking',
    detail: 'From concept and script breakdown to multi-scene directed short films.',
  },
  {
    label: 'UGC advertisements',
    detail: 'Authentic hooks, product integrations, and performance-ready social cuts.',
  },
  {
    label: 'AI brand films',
    detail: 'Luxury visual language tailored to brand positioning and recall.',
  },
  {
    label: 'AI animation',
    detail: 'Stylized narrative shorts, motion sequences, and character continuity.',
  },
  {
    label: 'AI storytelling',
    detail: 'Pacing, emotional framing, and translating creative briefs into stories.',
  },
  {
    label: 'AI voice generation',
    detail: 'Natural narration, tonal direction, and clean audio-visual sync.',
  },
  {
    label: 'AI content creation',
    detail: 'Repeatable weekly content pipelines for founders, brands, and creators.',
  },
  {
    label: 'Creative advertising',
    detail: 'Turning product truths into memorable, scroll-stopping ad concepts.',
  },
];

export const WORKSHOP_OUTCOMES: string[] = [
  'Creating AI advertisements & generating product visuals',
  'Creating cinematic videos & making AI-powered reels',
  'Creating AI spokesperson videos',
  'Developing creative campaigns & creating brand content',
];

export interface DevCapability {
  id: string;
  title: string;
  description: string;
  icon: 'globe' | 'smartphone' | 'layout' | 'id' | 'code' | 'terminal';
}

export const DEV_CAPABILITIES: DevCapability[] = [
  {
    id: 'website',
    title: 'Website Development',
    description: 'Editorial, responsive, and high-craft websites tailored to your brand identity.',
    icon: 'globe',
  },
  {
    id: 'application',
    title: 'Application Development',
    description: 'Functional web and mobile applications built for modern user expectations.',
    icon: 'smartphone',
  },
  {
    id: 'uiux',
    title: 'UI/UX Guidance',
    description: 'Structured user flows, interface clarity, and refined visual systems.',
    icon: 'layout',
  },
  {
    id: 'portfolio',
    title: 'Personal Portfolio Creation',
    description: 'Bespoke digital monographs that showcase your creative and technical work.',
    icon: 'id',
  },
  {
    id: 'digital-project',
    title: 'Digital Project Development',
    description: 'End-to-end execution from initial concept to launch-ready digital product.',
    icon: 'code',
  },
  {
    id: 'ai-assisted',
    title: 'AI-Assisted Development',
    description: 'Leveraging modern AI coding workflows to accelerate prototyping and delivery.',
    icon: 'terminal',
  },
];

export interface CreatorModule {
  title: string;
  icon: 'play' | 'lightbulb' | 'megaphone' | 'clapper' | 'video' | 'folder' | 'workflow';
  wide?: boolean;
}

export const CREATOR_PROGRAM_MODULES: CreatorModule[] = [
  { title: 'Practical AI tool demonstrations', icon: 'play' },
  { title: 'Guided creative projects', icon: 'lightbulb' },
  { title: 'AI advertisement creation', icon: 'megaphone' },
  { title: 'Brand film creation', icon: 'clapper' },
  { title: 'Video generation', icon: 'video' },
  { title: 'Portfolio-building guidance', icon: 'folder' },
  { title: 'AI creative workflows', icon: 'workflow', wide: true },
];

export const INQUIRY_SERVICES: string[] = [
  'AI Filmmaking & Brand Films',
  'UGC Ads & AI Advertisements',
  'Content Creation',
  'AI Films',
  'YouTube Creation',
  'AI Education & Training',
  'AI Masterclass / Workshop',
  'Website & App Development',
];
