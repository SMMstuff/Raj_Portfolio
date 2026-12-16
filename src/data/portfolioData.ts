import { PlatformId } from '../components/PlatformLogos';

export interface NavLinkItem {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
];

export interface StatCardItem {
  id: string;
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  context: string;
  period: string;
  accent: 'blue' | 'purple' | 'cyan';
  sparkline: number[];
}

// Grouped strictly by employment period so results are never combined or implied for a single client.
export const PREVIOUS_EXPERIENCE_STATS: StatCardItem[] = [
  {
    id: 'prev-budget',
    value: 25,
    prefix: '$',
    suffix: 'K',
    label: 'Previous Monthly Ad Budget Managed',
    context: 'Rajarshi Solutions',
    period: 'Dec 2024 – Sep 2026',
    accent: 'blue',
    sparkline: [22, 34, 41, 52, 60, 74, 88],
  },
  {
    id: 'intl-accounts',
    value: 12,
    suffix: '+',
    label: 'International Client Accounts Managed',
    context: 'Canada, USA, India, Denmark & Australia',
    period: 'Rajarshi Solutions',
    accent: 'purple',
    sparkline: [18, 25, 36, 48, 64, 72, 85],
  },
  {
    id: 'lead-quality',
    value: 30,
    suffix: '%',
    label: 'Improvement in Lead Quality & Sales',
    context: 'Reported across agency accounts',
    period: 'Rajarshi Solutions',
    accent: 'cyan',
    sparkline: [20, 28, 39, 46, 58, 70, 84],
  },
  {
    id: 'cpl-reduction',
    value: 20,
    suffix: '%',
    label: 'CPL Reduction Achieved',
    context: 'Cost Per Lead optimization',
    period: 'Rajarshi Solutions',
    accent: 'blue',
    sparkline: [85, 76, 68, 60, 52, 44, 36],
  },
  {
    id: 'aso-apps',
    value: 10,
    suffix: '+',
    label: 'Mobile Applications Supported via ASO',
    context: 'Keyword, metadata & creative research',
    period: 'Techmero Solution',
    accent: 'purple',
    sparkline: [15, 28, 42, 55, 68, 78, 92],
  },
];

export const CURRENT_ROLE_STATS: StatCardItem[] = [
  {
    id: 'curr-budget',
    value: 10,
    prefix: '~$',
    suffix: 'K',
    label: 'Monthly Advertising Budget',
    context: 'Meta Ads & Apple Search Ads',
    period: 'Techmero Solution · Oct 2026 – Present',
    accent: 'cyan',
    sparkline: [32, 44, 52, 63, 70, 79, 86],
  },
  {
    id: 'curr-installs',
    value: 3000,
    suffix: '',
    label: 'App Installs Reported in CV',
    context: 'Paid acquisition & Apple Search Ads',
    period: 'Techmero Solution · Oct 2026 – Present',
    accent: 'blue',
    sparkline: [14, 29, 41, 58, 71, 82, 95],
  },
  {
    id: 'curr-leads',
    value: 160,
    suffix: '',
    label: 'Leads Generated (CV Reported)',
    context: 'In-house product growth initiatives',
    period: 'Techmero Solution · Oct 2026 – Present',
    accent: 'purple',
    sparkline: [20, 31, 46, 54, 67, 78, 89],
  },
];

export interface ExperienceItem {
  id: string;
  number: string;
  role: string;
  company: string;
  location: string;
  period: string;
  highlight: string;
  summary: string;
  achievements: string[];
  tags: string[];
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-01',
    number: '01',
    role: 'Social Media Marketer',
    company: 'Freelancing',
    location: 'Dubai, UAE',
    period: 'November 2023 – September 2024',
    highlight: 'International Freelancing Experience',
    summary:
      'Partnered with local fitness and hospitality brands in Dubai to launch lead-focused social advertising and structured reporting workflows.',
    achievements: [
      'Generated leads using Facebook Ads Lead Forms for multiple gyms.',
      'Contributed to a 35% increase in gym subscription rates.',
      'Developed social media content strategies for local restaurants and gyms.',
      'Managed client communication and campaign discussions.',
      'Prepared daily, weekly, and monthly performance reports.',
      'Advised clients and creative teams on effective media combinations.',
    ],
    tags: ['Facebook Lead Forms', 'Content Strategy', 'Client Reporting', 'Dubai Market'],
  },
  {
    id: 'exp-02',
    number: '02',
    role: 'Social Media Executive',
    company: 'Rajarshi Solutions',
    location: 'Vadodara, India',
    period: 'December 2024 – September 2026',
    highlight: 'International Client Management & Paid Advertising',
    summary:
      'Managed multi-region paid media portfolios across five countries, scaling lead generation and ecommerce sales while lowering acquisition costs.',
    achievements: [
      'Managed 12+ domestic and international client accounts.',
      'Worked with clients across Canada, USA, India, Denmark, and Australia.',
      'Managed approximately $25K in monthly advertising budgets.',
      'Improved lead quality and sales by 30%.',
      'Reduced Cost Per Lead by 20%.',
      'Executed Meta Ads campaigns for lead generation and online sales.',
      'Supported Google Ads Search and Display campaigns.',
      'Managed reporting and client communication.',
    ],
    tags: ['Meta Ads', 'Google Ads Search & Display', '$25K/mo Budgets', '5 Countries'],
  },
  {
    id: 'exp-03',
    number: '03',
    role: 'Performance Marketing Specialist',
    company: 'Techmero Solution',
    location: 'Vadodara, India',
    period: 'October 2026 – Present',
    highlight: 'Performance Marketing, Apple Ads & ASO',
    summary:
      'Leading full-funnel paid user acquisition and App Store Optimization for in-house mobile and digital products, including HappyRewards.',
    achievements: [
      'Manage approximately $10K in monthly advertising budgets.',
      'Work on paid acquisition campaigns across Meta Ads and Apple Ads.',
      'Generated 3,000 app installs and 160 leads as reported in my CV.',
      'Manage Meta Ads campaigns for lead generation, sales, traffic, and retargeting.',
      'Handle end-to-end Apple Search Ads management.',
      'Manage ASO activities across 10+ mobile applications.',
      'Conduct keyword research, metadata optimization, competitor research, and app screenshot strategy.',
      'Coordinate with development and design teams.',
    ],
    tags: ['Apple Search Ads', 'Meta Ads', 'ASO (10+ Apps)', 'HappyRewards'],
  },
];

export interface SkillItem {
  name: string;
  descriptor: string;
  logo?: PlatformId;
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  focusLabel: string;
  accent: 'blue' | 'purple' | 'cyan';
  skills: SkillItem[];
}

// Categorized with descriptive labels only (no invented proficiency percentages).
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'paid-ads',
    title: 'Paid Advertising',
    subtitle: 'Multi-channel acquisition & funnel execution',
    focusLabel: 'Core Acquisition Channels',
    accent: 'blue',
    skills: [
      { name: 'Meta Ads', descriptor: 'Lead forms, sales, traffic & retargeting funnels', logo: 'meta' },
      { name: 'Google Ads', descriptor: 'Search & Display campaign support', logo: 'google-ads' },
      { name: 'Apple Search Ads', descriptor: 'End-to-end keyword bidding & iOS acquisition', logo: 'apple-ads' },
      {
        name: 'LinkedIn Ads',
        descriptor: 'B2B platform familiarity & audience targeting structure',
        logo: 'linkedin-ads',
      },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & Tracking',
    subtitle: 'Measurement, attribution & decision reporting',
    focusLabel: 'Data & Attribution Stack',
    accent: 'cyan',
    skills: [
      { name: 'Google Analytics 4 (GA4)', descriptor: 'Event monitoring & acquisition analysis', logo: 'ga4' },
      { name: 'Conversion Tracking', descriptor: 'Lead & purchase event verification' },
      { name: 'Campaign Performance Analysis', descriptor: 'CPL, CTR, CPC & funnel diagnostics' },
      { name: 'Marketing Reporting', descriptor: 'Daily, weekly & monthly client insights' },
      { name: 'KPI Monitoring', descriptor: 'Budget pacing & efficiency benchmarks' },
    ],
  },
  {
    id: 'app-marketing',
    title: 'App Marketing',
    subtitle: 'Organic discovery & store conversion strategy',
    focusLabel: 'Mobile Growth & ASO',
    accent: 'purple',
    skills: [
      { name: 'App Store Optimization (ASO)', descriptor: 'Store visibility across 10+ mobile apps' },
      { name: 'Keyword Research', descriptor: 'High-intent search term mapping' },
      { name: 'Metadata Optimization', descriptor: 'Titles, subtitles & keyword fields' },
      { name: 'Competitor Analysis', descriptor: 'Category positioning & rank tracking' },
      { name: 'App Store Creative Research', descriptor: 'App screenshot & visual messaging strategy' },
    ],
  },
  {
    id: 'crm',
    title: 'CRM & Automation',
    subtitle: 'Connecting ad clicks to structured pipelines',
    focusLabel: 'Lead Lifecycle Workflows',
    accent: 'cyan',
    skills: [
      { name: 'GoHighLevel', descriptor: 'Lead capture & pipeline workflow support', logo: 'gohighlevel' },
      { name: 'CRM Integration', descriptor: 'Syncing lead forms into follow-up stages' },
      { name: 'Marketing Automation', descriptor: 'Streamlined trigger & nurturing sequences' },
      { name: 'Lead Management', descriptor: 'Lead quality tracking & status alignment' },
    ],
  },
  {
    id: 'ai-tools',
    title: 'AI Tools',
    subtitle: 'Modern productivity & strategic acceleration',
    focusLabel: 'AI-Assisted Workflows',
    accent: 'purple',
    skills: [
      { name: 'ChatGPT', descriptor: 'Market research, ideation & campaign brainstorming', logo: 'chatgpt' },
      { name: 'Claude', descriptor: 'Content structuring, data support & documentation', logo: 'claude' },
    ],
  },
];

export interface PlatformShowcaseItem {
  id: PlatformId;
  name: string;
  category: string;
  description: string;
  accentColor: string;
}

export const PLATFORMS_SHOWCASE: PlatformShowcaseItem[] = [
  {
    id: 'meta',
    name: 'Meta Ads',
    category: 'Paid Social',
    description:
      'Full-funnel lead generation, Facebook Lead Forms, online sales, traffic, and retargeting campaigns across international markets.',
    accentColor: '#0081FB',
  },
  {
    id: 'google-ads',
    name: 'Google Ads',
    category: 'Search & Display',
    description:
      'High-intent Search and Display campaigns supporting multi-channel customer acquisition and budget optimization.',
    accentColor: '#4285F4',
  },
  {
    id: 'apple-ads',
    name: 'Apple Search Ads',
    category: 'Mobile Acquisition',
    description:
      'End-to-end iOS campaign setup, keyword research, bid management, and install scaling directly inside the App Store.',
    accentColor: '#397BFF',
  },
  {
    id: 'linkedin-ads',
    name: 'LinkedIn Ads',
    category: 'B2B Platform Skill',
    description:
      'Platform architecture and professional audience targeting capability within the broader paid media toolkit.',
    accentColor: '#0A66C2',
  },
  {
    id: 'ga4',
    name: 'Google Analytics 4',
    category: 'Web & App Analytics',
    description:
      'Event-based conversion tracking, user journey analysis, and cross-channel attribution for data-backed decisions.',
    accentColor: '#F9AB00',
  },
  {
    id: 'gohighlevel',
    name: 'GoHighLevel',
    category: 'CRM & Automation',
    description:
      'Connecting paid media lead forms to automated CRM pipelines, follow-ups, and lead quality management.',
    accentColor: '#35D6E8',
  },
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Ideation & Research',
    description:
      'Rapid audience research, ad copy variations, hook brainstorming, and daily marketing workflow acceleration.',
    accentColor: '#10A37F',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Analysis & Docs',
    description:
      'Structured campaign documentation, messaging architecture, and clear interpretation support for marketing datasets.',
    accentColor: '#D97757',
  },
];

export interface ProjectCaseStudy {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  companyOrLocation: string;
  platforms: string[];
  platformLogos: PlatformId[];
  objective: string;
  strategyOrResponsibilities: string[];
  reportedResults: { label: string; value: string }[];
  mediaPlaceholders: {
    title: string;
    type: 'Screenshot Slot' | 'Creative Preview' | 'Dashboard Slot';
    note: string;
  }[];
  accent: 'blue' | 'purple' | 'cyan';
}

// Modular project data: easily add real screenshots, creatives, or extra metrics later.
export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'gym-lead-gen-dubai',
    number: 'Project 01',
    title: 'Gym Lead Generation | Dubai',
    subtitle: 'Local Fitness Acquisition via Facebook Lead Forms',
    companyOrLocation: 'Dubai, UAE · Freelancing',
    platforms: ['Facebook Ads'],
    platformLogos: ['meta'],
    objective: 'Generate qualified leads for gym subscriptions.',
    strategyOrResponsibilities: [
      'Facebook Lead Forms structured for frictionless mobile sign-ups.',
      'Local audience targeting tailored to Dubai fitness demographics.',
      'Continuous campaign optimization based on daily lead feedback.',
      'Direct client communication and media combination recommendations.',
    ],
    reportedResults: [
      { label: 'Gym Subscription Rates', value: '+35% Increase' },
      { label: 'Primary Funnel', value: 'Facebook Lead Forms' },
    ],
    mediaPlaceholders: [
      {
        title: 'Ad Creative & Lead Form Preview',
        type: 'Creative Preview',
        note: 'Ready for gym campaign creative assets',
      },
      {
        title: 'Lead Volume & Weekly Report Snapshot',
        type: 'Dashboard Slot',
        note: 'Placeholder for Ads Manager export',
      },
    ],
    accent: 'blue',
  },
  {
    id: 'international-client-campaigns',
    number: 'Project 02',
    title: 'International Client Campaigns',
    subtitle: 'Multi-Country Lead Gen & Online Sales Portfolio',
    companyOrLocation: 'Rajarshi Solutions',
    platforms: ['Meta Ads', 'Google Ads'],
    platformLogos: ['meta', 'google-ads'],
    objective: 'Generate quality leads and drive online sales across international markets.',
    strategyOrResponsibilities: [
      'End-to-end campaign management across Canada, USA, India, Denmark, and Australia.',
      'Audience targeting & segmentation across Meta Ads and Google Search/Display.',
      'Monthly budget optimization across ~$25K combined agency ad spend.',
      'Daily, weekly, and monthly performance reporting & client communication.',
    ],
    reportedResults: [
      { label: 'Lead Quality & Sales', value: '+30% Improvement' },
      { label: 'Cost Per Lead (CPL)', value: '20% Reduction' },
    ],
    mediaPlaceholders: [
      {
        title: 'Multi-Region Campaign Structure',
        type: 'Dashboard Slot',
        note: 'Ready for client-approved anonymized view',
      },
      {
        title: 'Search & Meta Ad Variations',
        type: 'Screenshot Slot',
        note: 'Placeholder for campaign creative library',
      },
    ],
    accent: 'purple',
  },
  {
    id: 'happyrewards-growth',
    number: 'Project 03',
    title: 'HappyRewards',
    subtitle: 'In-House App Acquisition & Multi-Objective Paid Media',
    companyOrLocation: 'Techmero Solution',
    platforms: ['Meta Ads', 'Apple Search Ads'],
    platformLogos: ['meta', 'apple-ads'],
    objective: 'Paid acquisition and performance marketing for an in-house product.',
    strategyOrResponsibilities: [
      'Meta Ads execution for lead generation, sales, traffic, and retargeting.',
      'Apple Search Ads keyword research, bidding strategy, and campaign optimization.',
      'Cross-functional alignment with creative and development teams.',
      'Performance pacing within ~$10K monthly ad budget.',
    ],
    reportedResults: [
      { label: 'App Installs (CV Reported)', value: '3,000' },
      { label: 'Leads Generated (CV Reported)', value: '160' },
    ],
    mediaPlaceholders: [
      {
        title: 'Apple Search Ads Keyword & Bid View',
        type: 'Dashboard Slot',
        note: 'Ready for ASA dashboard screenshot',
      },
      {
        title: 'HappyRewards Retargeting Creatives',
        type: 'Creative Preview',
        note: 'Placeholder for Meta ad visuals',
      },
    ],
    accent: 'cyan',
  },
  {
    id: 'app-store-optimization',
    number: 'Project 04',
    title: 'App Store Optimization',
    subtitle: 'Organic Store Visibility & Creative Conversion Research',
    companyOrLocation: 'Techmero Solution',
    platforms: ['App Store Optimization (ASO)'],
    platformLogos: ['apple-ads', 'ga4'],
    objective: 'Improve app store visibility and optimize app listings.',
    strategyOrResponsibilities: [
      'Comprehensive keyword research for discoverability.',
      'Metadata optimization across titles, subtitles, and descriptions.',
      'Competitor analysis and category benchmarking.',
      'App screenshot research and app content strategy with design & dev teams.',
    ],
    reportedResults: [
      { label: 'Portfolio Scope', value: '10+ Mobile Apps' },
      { label: 'Core Focus', value: 'Keywords, Metadata & Creatives' },
    ],
    mediaPlaceholders: [
      {
        title: 'Before / After Store Listing Mockup',
        type: 'Screenshot Slot',
        note: 'Ready for App Store screenshot comparison',
      },
      {
        title: 'Keyword Ranking & Metadata Sheet',
        type: 'Dashboard Slot',
        note: 'Placeholder for ASO tracking snapshot',
      },
    ],
    accent: 'purple',
  },
];

// Clearly labeled ILLUSTRATIVE visualization series (never presented as actual campaign numbers)
export const ILLUSTRATIVE_TREND_DATA = [
  { period: 'Wk 1', cplIndex: 100, ctr: 1.4, cpcIndex: 100, leadsIndex: 42 },
  { period: 'Wk 2', cplIndex: 94, ctr: 1.65, cpcIndex: 96, leadsIndex: 51 },
  { period: 'Wk 3', cplIndex: 89, ctr: 1.82, cpcIndex: 91, leadsIndex: 59 },
  { period: 'Wk 4', cplIndex: 84, ctr: 2.05, cpcIndex: 88, leadsIndex: 68 },
  { period: 'Wk 5', cplIndex: 79, ctr: 2.24, cpcIndex: 83, leadsIndex: 77 },
  { period: 'Wk 6', cplIndex: 74, ctr: 2.48, cpcIndex: 79, leadsIndex: 88 },
];

export const ILLUSTRATIVE_BUDGET_MIX = [
  { channel: 'Meta Prospecting', share: 42 },
  { channel: 'Meta Retargeting', share: 18 },
  { channel: 'Apple Search Ads', share: 24 },
  { channel: 'Google Search & Display', share: 16 },
];

export const CONTACT_INFO = {
  email: 'raj.gandhi232@gmail.com',
  phone: '+91 940 808 1151',
  phoneHref: 'tel:+919408081151',
  location: 'Vadodara, Gujarat, India',
  linkedinPlaceholderNote: 'LinkedIn Profile Placeholder — Add your LinkedIn URL in src/data/portfolioData.ts',
  linkedinUrl: '', // Intentionally left empty until user provides real LinkedIn profile URL
};
