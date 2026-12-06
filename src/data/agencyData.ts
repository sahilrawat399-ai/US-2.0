export type AppRoute =
  | 'home'
  | 'services'
  | 'about'
  | 'pricing'
  | 'policies'
  | 'contact';

export type PolicyTab = 'privacy' | 'terms' | 'delivery-refund';

export interface CompanyInfo {
  legalName: string;
  website: string;
  entityType: string;
  founder: string;
  activity: string;
  serviceArea: string;
  address: string;
  email: string;
  phone: string;
  hours: string;
  deliveryNotice: string;
}

export const COMPANY_INFO: CompanyInfo = {
  legalName: 'US REPAIRS LLC',
  website: 'usrepairs.us',
  entityType: 'Limited Liability Company (LLC) · Wyoming, United States',
  founder: 'Gaurav Bisht',
  activity: 'Digital Marketing & Online Business Solutions',
  serviceArea: 'United States — Remote Digital Services.',
  address: '30 N Gould Street, Suite R, Sheridan, WY 82801, United States',
  email: 'info@usrepairs.us',
  phone: '+1 (870) 339-8202',
  hours: 'Monday–Friday, 9:00 AM–6:00 PM (ET)',
  deliveryNotice: 'Remote and Electronically Delivered Digital Services',
};

export interface DashboardMonthData {
  id: string;
  tabLabel: string;
  cycleTitle: string;
  inquiriesManaged: number;
  qualifiedLeads: number;
  qualifiedGrowth: string;
  blendedCpa: string;
  cpaDelta: string;
  strategyReview: string;
  kpiAudits: string;
  cvr: string;
  googleAdsRoas: string;
  organicKeywords: string;
  metaCtr: string;
  emailOpenRate: string;
  leadsCurve: number[];
  searchCurve: number[];
  roasCurve: number[];
  activeStageIndex: number;
}

export const DASHBOARD_MONTHS: DashboardMonthData[] = [
  {
    id: 'm1',
    tabLabel: 'Month 1',
    cycleTitle: 'Month 1 (Audit) — Baseline Diagnostics & Tag Calibration',
    inquiriesManaged: 48,
    qualifiedLeads: 31,
    qualifiedGrowth: '+18%',
    blendedCpa: '$41.80',
    cpaDelta: 'Baseline',
    strategyReview: 'Bi-Weekly',
    kpiAudits: '100%',
    cvr: '2.6%',
    googleAdsRoas: '2.1x',
    organicKeywords: '+28',
    metaCtr: '2.1%',
    emailOpenRate: '31.4%',
    leadsCurve: [24, 31, 35, 38],
    searchCurve: [18, 28, 32, 36],
    roasCurve: [21, 23, 25, 27],
    activeStageIndex: 0,
  },
  {
    id: 'm2',
    tabLabel: 'Month 2',
    cycleTitle: 'Month 2 (Launch) — Structured Campaigns & Creative Rollout',
    inquiriesManaged: 69,
    qualifiedLeads: 49,
    qualifiedGrowth: '+58%',
    blendedCpa: '$36.20',
    cpaDelta: '-13%',
    strategyReview: 'Bi-Weekly',
    kpiAudits: '100%',
    cvr: '3.4%',
    googleAdsRoas: '2.8x',
    organicKeywords: '+64',
    metaCtr: '3.0%',
    emailOpenRate: '36.2%',
    leadsCurve: [24, 49, 54, 58],
    searchCurve: [18, 44, 52, 60],
    roasCurve: [21, 28, 31, 33],
    activeStageIndex: 1,
  },
  {
    id: 'm3',
    tabLabel: 'Month 3',
    cycleTitle: 'Month 3 (Prune) — Negative Query Filtering & CRO Refinements',
    inquiriesManaged: 91,
    qualifiedLeads: 68,
    qualifiedGrowth: '+112%',
    blendedCpa: '$31.50',
    cpaDelta: '-25%',
    strategyReview: 'Bi-Weekly',
    kpiAudits: '100%',
    cvr: '4.1%',
    googleAdsRoas: '3.4x',
    organicKeywords: '+104',
    metaCtr: '3.7%',
    emailOpenRate: '39.5%',
    leadsCurve: [24, 49, 68, 74],
    searchCurve: [18, 44, 72, 79],
    roasCurve: [21, 28, 34, 37],
    activeStageIndex: 2,
  },
  {
    id: 'm4',
    tabLabel: 'Month 4 (Optimized)',
    cycleTitle: 'Month 4 (Optimized) — Scaling & Multi-Channel',
    inquiriesManaged: 112,
    qualifiedLeads: 84,
    qualifiedGrowth: '+148%',
    blendedCpa: '$28.40',
    cpaDelta: '-32%',
    strategyReview: 'Bi-Weekly',
    kpiAudits: '100%',
    cvr: '4.8%',
    googleAdsRoas: '3.9x',
    organicKeywords: '+146',
    metaCtr: '4.2%',
    emailOpenRate: '42.8%',
    leadsCurve: [24, 49, 68, 84],
    searchCurve: [18, 44, 72, 92],
    roasCurve: [21, 28, 34, 39],
    activeStageIndex: 3,
  },
];

export const VELOCITY_STAGES = [
  'Kickoff & Tracking Setup',
  'Audience Calibration',
  'Negative Keyword Tuning',
  'Continuous Scaling',
];

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  price: string;
  billingCycle: string;
  note: string;
  benefits: string[];
  deliverables: string[];
  deliveryFormat: string;
  turnaround: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'seo',
    index: '01',
    title: 'Search Engine Optimization (SEO)',
    description:
      'Comprehensive organic search strategy, keyword research, technical SEO audits, on-page structuring, and monthly visibility tracking designed to grow qualified search traffic.',
    price: '$799',
    billingCycle: 'USD / per month',
    note: 'Custom quotes available for multi-region and enterprise sites.',
    benefits: [
      'Stronger organic search visibility',
      'Higher intent search traffic',
      'Technical site health & crawlability',
    ],
    deliverables: [
      'Full technical crawl audit (canonicalization, indexation, schema, Core Web Vitals)',
      'Commercial keyword research & search intent mapping spreadsheet',
      'On-page title, meta, header hierarchy & internal linking optimization',
      'Google Search Console & GA4 organic attribution setup',
      'Monthly electronic SEO ranking & traffic progress report',
    ],
    deliveryFormat: 'Electronic delivery via shared workspace, email reports & CMS updates',
    turnaround: 'Initial audit delivered within 5–7 business days; ongoing monthly cycle',
  },
  {
    id: 'social',
    index: '02',
    title: 'Social Media Marketing',
    description:
      'Structured content calendars, custom brand graphics, copywriting, cross-channel scheduling, and engagement reporting to strengthen brand visibility across key social platforms.',
    price: '$699',
    billingCycle: 'USD / per month',
    note: 'Custom multi-platform retainers available on request.',
    benefits: [
      'Consistent professional brand presence',
      'Sustained audience engagement',
      'Clear monthly channel reporting',
    ],
    deliverables: [
      'Monthly editorial & campaign content calendar for client approval',
      'Custom-designed visual graphics and formatted post creatives',
      'Platform-tailored copywriting and hashtag/topic structuring',
      'Cross-channel scheduling & publishing management',
      'Monthly reach, engagement & link-click summary report',
    ],
    deliveryFormat: 'Remote approval workflow, shared cloud asset folders & electronic reports',
    turnaround: 'Monthly calendar delivered 5 days prior to each cycle',
  },
  {
    id: 'ppc',
    index: '03',
    title: 'Google Ads and PPC Management',
    description:
      'End-to-end campaign architecture, keyword targeting, bid management, ad copy testing, and conversion tracking for Google Search and paid acquisition channels.',
    price: '$899',
    billingCycle: 'USD / per month management retainer',
    note: 'Direct advertising spend is paid by the client directly to ad platforms.',
    benefits: [
      'Focused commercial search traffic',
      'Controlled budget pacing & waste reduction',
      'Transparent cost-per-lead visibility',
    ],
    deliverables: [
      'Campaign, ad group & match-type architecture inside client-owned ad account',
      'Responsive Search Ad copywriting and extension setup',
      'Weekly search term audits & negative keyword list pruning',
      'Conversion tag & call/form tracking verification',
      'Bi-weekly spend pacing & cost-per-lead performance summary',
    ],
    deliveryFormat: 'Direct management inside client-owned Google Ads & Meta accounts',
    turnaround: 'Campaign architecture ready for launch within 5–7 business days',
  },
  {
    id: 'content',
    index: '04',
    title: 'Content Marketing',
    description:
      'Search-aligned blog articles, service page copywriting, brand messaging guides, and conversion-focused written content tailored to your target audience.',
    price: '$599',
    billingCycle: 'USD / per month',
    note: 'Project-based article packages can be quoted separately.',
    benefits: [
      'Clearer product and service positioning',
      'Stronger organic content authority',
      'Higher reader engagement',
    ],
    deliverables: [
      'Topic cluster & editorial brief aligned with commercial search demand',
      'Long-form SEO blog articles and conversion-focused service page copy',
      'Brand voice & messaging positioning reference guide',
      'Meta descriptions, structured headings & internal link recommendations',
      'Electronic document delivery ready for immediate web publishing',
    ],
    deliveryFormat: 'Delivered electronically via shared documents & optional CMS publishing',
    turnaround: 'First content batch delivered within 7 business days',
  },
  {
    id: 'web-opt',
    index: '05',
    title: 'Website Optimization',
    description:
      'Page speed tuning, mobile responsiveness refinements, conversion-focused layout improvements, and user experience updates to convert more existing visitors.',
    price: '$849',
    billingCycle: 'USD / one-time project fee',
    note: '$450 / month for ongoing conversion & technical optimization.',
    benefits: [
      'Faster page loading performance',
      'Seamless mobile & desktop responsiveness',
      'Improved inquiry & lead conversion flow',
    ],
    deliverables: [
      'Core Web Vitals, asset compression & script load optimization',
      'Mobile & desktop breakpoint responsiveness audit and CSS/layout fixes',
      'Above-the-fold CTA clarity & lead form friction reduction',
      'Broken link, 404 redirect & metadata health remediation',
      'Before-and-after benchmark performance & UX summary report',
    ],
    deliveryFormat: 'Remote code/CMS updates with documented changelog via email',
    turnaround: 'Standard project completion within 7–10 business days',
  },
  {
    id: 'consultation',
    index: '06',
    title: 'Digital Marketing Consultation',
    description:
      'One-on-one strategic advisory, digital presence audits, channel prioritization, budget planning, and actionable growth roadmaps tailored to your business objectives.',
    price: '$450',
    billingCycle: 'USD / Single Strategic Consultation & Roadmap',
    note: '$950 / month for ongoing monthly strategic advisory.',
    benefits: [
      'Actionable multi-channel roadmap',
      'Clear prioritization of marketing spend',
      'Direct guidance from senior strategists',
    ],
    deliverables: [
      '60-minute live remote video strategy & diagnostic review session',
      'Written multi-channel digital presence audit & competitive gap review',
      '90-day prioritized execution roadmap with channel budget allocation',
      'Tracking & KPI measurement framework recommendations',
      'Follow-up summary PDF delivered electronically within 48 hours',
    ],
    deliveryFormat: 'Scheduled online video meeting + written PDF roadmap via email',
    turnaround: 'Session scheduled within 48 hours; roadmap delivered within 2 business days post-call',
  },
];

export interface StrengthItem {
  title: string;
  description: string;
}

export const AGENCY_STRENGTHS: StrengthItem[] = [
  {
    title: 'Data-Driven Strategies',
    description:
      'Every ad campaign, keyword target, and page optimization is guided by measurable metrics and clear business objectives.',
  },
  {
    title: 'Remote Electronic Delivery',
    description:
      'All services are delivered remotely and electronically across the United States, enabling responsive collaboration without geographic bottlenecks.',
  },
  {
    title: 'Transparent Reporting',
    description:
      'Receive structured performance summaries detailing campaign activity, channel metrics, and optimization priorities without confusing jargon.',
  },
  {
    title: 'Structured Testing & Optimization',
    description:
      'We analyze search query data, test messaging variations, and refine landing page experiences to improve efficiency over time.',
  },
  {
    title: 'Conversion-Focused Creative',
    description:
      'We align visual assets, ad copywriting, and web structure so prospective customers understand your offer quickly.',
  },
  {
    title: 'Direct Client Communication',
    description:
      'Connect directly with our team by email at info@usrepairs.us, by phone at +1 (870) 339-8202, or via scheduled online meetings.',
  },
  {
    title: 'Clear Scope & Authorization',
    description:
      'Specific scope, pricing in USD, and delivery timelines are communicated and reviewed with the client prior to purchase.',
  },
];

export interface MethodologyPhase {
  number: string;
  phaseLabel: string;
  title: string;
  description: string;
}

export const METHODOLOGY_PHASES: MethodologyPhase[] = [
  {
    number: '01',
    phaseLabel: 'Phase 01',
    title: 'Discovery & Scope Review',
    description:
      'We review your existing digital presence, understand your goals, and confirm service scope and pricing before work begins.',
  },
  {
    number: '02',
    phaseLabel: 'Phase 02',
    title: 'Market & Search Research',
    description:
      'We evaluate search demand, competitor positioning, and conversion gaps across your target channels.',
  },
  {
    number: '03',
    phaseLabel: 'Phase 03',
    title: 'Strategy Formulation',
    description:
      'We prepare a clear roadmap outlining recommended channels, deliverables, and campaign milestones.',
  },
  {
    number: '04',
    phaseLabel: 'Phase 04',
    title: 'Campaign & Asset Launch',
    description:
      'Our team prepares copy, creative assets, tracking configuration, and technical updates for launch.',
  },
  {
    number: '05',
    phaseLabel: 'Phase 05',
    title: 'Active Optimization',
    description:
      'We monitor performance trends, prune wasted ad spend, and refine pages and messaging continuously.',
  },
  {
    number: '06',
    phaseLabel: 'Phase 06',
    title: 'Reporting & Strategic Review',
    description:
      'We deliver structured electronic reports and review outcomes with your team to plan next steps.',
  },
];

export interface AccountabilityStandard {
  number: string;
  title: string;
  description: string;
}

export const ACCOUNTABILITY_STANDARDS: AccountabilityStandard[] = [
  {
    number: 'Standard 01',
    title: 'Clear Scope Before Purchase',
    description:
      'Deliverables, USD pricing, and timelines are shared in writing for client review and authorization prior to billing.',
  },
  {
    number: 'Standard 02',
    title: 'Client-Owned Accounts',
    description:
      'Clients retain direct ownership of their Google Ads, Meta Business Manager, website, and analytics properties.',
  },
  {
    number: 'Standard 03',
    title: 'Remote Electronic Delivery',
    description:
      'All reports, creative assets, website optimizations, and consultations are delivered remotely across the United States.',
  },
  {
    number: 'Standard 04',
    title: 'Transparent Support',
    description:
      'Reach US REPAIRS LLC directly at info@usrepairs.us or +1 (870) 339-8202 during business hours.',
  },
];

export interface PricingTier {
  id: string;
  tierKicker: string;
  name: string;
  popular?: boolean;
  description: string;
  price: string;
  period: string;
  billing: string;
  included: string[];
  deliverables: string[];
  ctaLabel: string;
}

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'starter',
    tierKicker: 'Foundational Tier',
    name: 'Starter',
    description:
      'Designed for small and emerging businesses establishing foundational search visibility and structured digital marketing.',
    price: '$599',
    period: '/ month',
    billing: 'Billing: USD / Month',
    included: [
      'Targeted Keyword Research & Mapping',
      'Foundational On-Page SEO Optimizations',
      'Setup & Management of 1 Primary Ad or Social Channel',
      'Google Analytics 4 & Conversion Tag Configuration',
      'Custom Visual Creative Assets (8 Assets / Month)',
    ],
    deliverables: [
      'Monthly SEO & Search Performance Summary',
      'Campaign Structure Setup & Creative Delivery',
      'Electronic Delivery via Email & Shared Cloud Folders',
      'Business-Hours Email & Phone Support',
    ],
    ctaLabel: 'Get a Quote — Starter',
  },
  {
    id: 'growth',
    tierKicker: 'Most Popular for Scaling',
    name: 'Growth',
    popular: true,
    description:
      'A multi-channel retainer built for growing businesses seeking coordinated SEO, paid search, content, and conversion support.',
    price: '$1,199',
    period: '/ month',
    billing: 'Billing: USD / Month',
    included: [
      'Full-Funnel SEO Strategy & Technical Audits',
      'Multi-Channel Campaign Management (Google Ads & Meta Ads)',
      'Ongoing Bid Optimization & Negative Keyword Pruning',
      'Content Marketing (2 SEO Articles / Month)',
      'Visual Creative Production (18 Assets / Month)',
      'Landing Page Conversion Reviews',
    ],
    deliverables: [
      'Bi-Weekly Campaign Spend & Pacing Review',
      'Search & Social Ad Sets with Copy Variations',
      'Comprehensive Monthly Analytics Report',
      'Monthly 45-Minute Remote Strategy Consultation',
    ],
    ctaLabel: 'Get a Quote — Growth',
  },
  {
    id: 'premium',
    tierKicker: 'Comprehensive Tier',
    name: 'Premium',
    description:
      'Full-scope digital marketing management with high-volume creative production, omnichannel campaigns, and dedicated advisory.',
    price: '$2,099',
    period: '/ month',
    billing: 'Billing: USD / Month',
    included: [
      'Omnichannel Strategy (Search, Paid Social & Web)',
      'Advanced SEO & Core Web Vitals Optimization',
      'Multi-Platform Paid Advertising Management',
      'Content Marketing (4 SEO Articles & Landing Copy)',
      'High-Volume Creative Production (35+ Assets / Month)',
      'Conversion Rate Optimization Implementation',
    ],
    deliverables: [
      'Custom Looker Studio Reporting Dashboard',
      'Weekly Campaign Optimization & Pacing Reviews',
      'Bi-Weekly Executive Strategy Meetings',
      'Priority Support via Email, Phone & Video Call',
    ],
    ctaLabel: 'Get a Quote — Premium',
  },
  {
    id: 'custom',
    tierKicker: 'Tailored Scope',
    name: 'Custom',
    description:
      'Custom service pricing and bespoke digital marketing architecture tailored around your organization’s specific goals and budget.',
    price: 'Custom Quote',
    period: '',
    billing: 'Billing: USD / Project or Retainer',
    included: [
      'Custom Multi-Channel Marketing Architecture',
      'Flexible Combination of SEO, PPC, Social & Web CRO',
      'Dedicated Campaign Management & Scaling Plan',
      'Custom Reporting Cadence & Executive Reviews',
    ],
    deliverables: [
      'Written Scope & Custom Pricing Proposal Before Purchase',
      'Milestone Schedule Tailored to Project Goals',
      'Remote Electronic Delivery & Dedicated Point of Contact',
    ],
    ctaLabel: 'Get a Custom Quote',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  hasAboutLink?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'identity',
    question: 'What is US REPAIRS LLC and what services do you provide through usrepairs.us?',
    answer:
      'US REPAIRS LLC is a limited liability company registered in the State of Wyoming, United States, operating through usrepairs.us. We specialize exclusively in remote digital marketing and online business solutions—including SEO, Social Media Marketing, Google Ads/PPC, Content Marketing, Website Optimization, and Digital Marketing Consultation. We do not offer physical hardware or computer repair services.',
    hasAboutLink: true,
  },
  {
    id: 'delivery',
    question: 'How are your services delivered?',
    answer:
      '100% of our services are delivered remotely and electronically across the United States and internationally. Campaign builds, technical SEO updates, creative assets, written content, and performance reports are delivered via email, shared cloud workspaces, direct updates inside client-owned advertising/analytics accounts, and scheduled online strategy meetings.',
  },
  {
    id: 'pricing-budgets',
    question: 'How are pricing and advertising budgets handled?',
    answer:
      'All service retainers and one-time project fees are quoted and billed transparently in US dollars (USD), with written scope and deliverables confirmed prior to purchase. Direct media spend on Google Ads, Meta Ads, or other advertising platforms is paid separately and directly by the client to those platforms using the client’s own payment method and ad account.',
  },
  {
    id: 'cancellation-refund',
    question: 'What are your cancellation and refund policies?',
    answer:
      'Monthly retainers operate on a transparent month-to-month basis with no long-term lock-in contracts. Clients may cancel any upcoming monthly retainer by providing written notice via email to info@usrepairs.us at least 7 calendar days prior to the next billing date. For one-time projects or consultations, full refunds are available prior to work kickoff; once strategy execution or deliverable production has begun, partial refunds are evaluated proportionally based on uncompleted milestones as outlined in our Delivery & Refund Policy.',
  },
  {
    id: 'contact',
    question: 'How do I contact US REPAIRS LLC?',
    answer:
      'You can reach our team directly via email at info@usrepairs.us, by phone at +1 (870) 339-8202 during business hours (Monday–Friday, 9:00 AM–6:00 PM ET), or by submitting an Opportunity Audit or Strategy Consultation request on usrepairs.us.',
  },
];

export interface PolicySection {
  heading: string;
  body: string[];
}

export interface PolicyDocument {
  id: PolicyTab;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export const POLICY_DOCUMENTS: PolicyDocument[] = [
  {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'How US REPAIRS LLC (usrepairs.us) collects, uses, and safeguards client and visitor information.',
    lastUpdated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. Entity Scope & Contact Responsibility',
        body: [
          'This Privacy Policy governs the website usrepairs.us and the remote digital marketing and online business services operated by US REPAIRS LLC, a limited liability company registered in the State of Wyoming, United States (30 N Gould Street, Suite R, Sheridan, WY 82801).',
          'For privacy inquiries, data access requests, or deletion requests, contact us directly at info@usrepairs.us or +1 (870) 339-8202.',
        ],
      },
      {
        heading: '2. Information We Collect',
        body: [
          'Contact & Inquiry Data: When you request a Free Marketing Audit, book a Strategy Consultation, or request a quote, we collect the information you voluntarily submit, including your name, business name, website URL, work email address, telephone number, budget range, and marketing objectives.',
          'Client Account & Campaign Data: When engaged for services, we access advertising, analytics, and website platforms authorized directly by you (such as Google Analytics 4, Google Search Console, Google Ads, or Meta Business Manager) strictly to execute the agreed written scope.',
          'Technical & Usage Data: Standard server logs and non-intrusive diagnostic telemetry (such as browser type, viewport dimensions, and referral URL) may be recorded to maintain site reliability and security.',
        ],
      },
      {
        heading: '3. How We Use Information',
        body: [
          'We use submitted information solely to prepare requested digital marketing audits, deliver written service proposals, schedule and conduct remote strategy consultations, execute contracted digital marketing deliverables, and issue invoices or electronic reports.',
          'US REPAIRS LLC does not sell, rent, or broker client contact lists or campaign performance data to third parties.',
        ],
      },
      {
        heading: '4. Client Confidentiality & Data Ownership',
        body: [
          'Clients retain full legal ownership of their advertising accounts, website properties, analytics properties, and proprietary business records. We protect non-public campaign metrics under strict confidentiality and do not publish unverified testimonials or proprietary client performance data.',
        ],
      },
      {
        heading: '5. Data Security, Retention & Your Rights',
        body: [
          'We maintain administrative and technical safeguards appropriate to electronic business communications and shared cloud workspaces. Access to client accounts is restricted to assigned specialists working on your engagement.',
          'You may request access to, correction of, or deletion of personal contact records held by US REPAIRS LLC at any time by emailing info@usrepairs.us. Requests are processed within 10 business days.',
        ],
      },
    ],
  },
  {
    id: 'terms',
    title: 'Terms & Conditions',
    subtitle: 'Service terms governing remote digital presence repair, marketing retainers, and consultations provided by US REPAIRS LLC.',
    lastUpdated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. Nature of Services (Remote Digital Solutions Only)',
        body: [
          'US REPAIRS LLC, operating via usrepairs.us, provides exclusively remote and electronically delivered digital marketing, website optimization, search visibility repair, and online business consultation services.',
          'Explicit Clarification: US REPAIRS LLC does not perform physical computer, smartphone, electronics, or hardware repair services, nor does it dispatch on-site technicians. All references to "repair" or "usrepairs.us" pertain strictly to repairing and strengthening a business’s online presence, website health, and customer acquisition channels.',
        ],
      },
      {
        heading: '2. Written Scope & Authorization Before Purchase',
        body: [
          'Prior to billing or work commencement, US REPAIRS LLC provides a written statement of scope detailing specific deliverables, USD pricing, billing cadence, and estimated delivery timelines. Client authorization of the written scope constitutes agreement to these Terms & Conditions.',
        ],
      },
      {
        heading: '3. Client-Owned Accounts & Direct Ad Spend',
        body: [
          'All Google Ads, Meta Business Manager, analytics, and website hosting accounts remain owned and controlled by the client. Direct advertising spend paid to third-party ad networks is billed directly by those platforms to the client’s payment method and is separate from US REPAIRS LLC management fees.',
        ],
      },
      {
        heading: '4. Intellectual Property & Deliverables',
        body: [
          'Upon full payment of applicable invoices in USD, clients receive full rights to use custom written copy, visual creative assets, audit reports, and website optimizations produced specifically for their engagement.',
        ],
      },
      {
        heading: '5. Performance Disclaimer & Limitation of Liability',
        body: [
          'While US REPAIRS LLC applies industry-standard optimization, testing, and transparent analytics practices, search engine algorithms and paid auction dynamics are controlled by independent third parties. Sample dashboard figures displayed on usrepairs.us are illustrative only and do not constitute a guarantee of specific revenue or ROAS.',
          'To the maximum extent permitted by law, US REPAIRS LLC’s total liability under any engagement shall not exceed the service fees paid by the client during the preceding billing period. These Terms are governed by the laws of the State of Wyoming, United States.',
        ],
      },
    ],
  },
  {
    id: 'delivery-refund',
    title: 'Remote Delivery, Cancellation & Refund Policy',
    subtitle: 'Clear USD billing, electronic delivery workflows, month-to-month cancellation, and refund rules.',
    lastUpdated: 'Effective Date: January 1, 2026',
    sections: [
      {
        heading: '1. 100% Remote Electronic Delivery',
        body: [
          'All deliverables—including SEO audits, keyword maps, social media graphics, ad campaign structures, written articles, website code/layout optimizations, Looker Studio dashboards, and strategy roadmaps—are delivered electronically via email, shared cloud folders, direct authorized account updates, and scheduled video meetings.',
          'No physical goods are shipped. Standard initial deliverables are issued within 5 to 10 business days of scope authorization and onboarding access confirmation, depending on the selected package.',
        ],
      },
      {
        heading: '2. Month-to-Month Retainer Cancellation',
        body: [
          'All recurring monthly marketing packages (Starter, Growth, Premium, or Custom Retainers) operate on a month-to-month basis with no multi-month lock-in penalties.',
          'To cancel or pause an active monthly retainer, send written notice to info@usrepairs.us at least 7 calendar days before your next scheduled billing date. Cancellation stops all future recurring charges while keeping current-cycle deliverables active through the end of the paid month.',
        ],
      },
      {
        heading: '3. Refund Eligibility & Evaluation',
        body: [
          'Pre-Kickoff Full Refund: If a client cancels a one-time project, audit, consultation, or initial retainer before onboarding discovery or production work has started, 100% of the USD service fee is refunded to the original payment method within 5–7 business days.',
          'In-Progress Work: Because digital marketing audits, creative production, and technical optimizations involve immediate specialist time, fees for completed and delivered milestones or active retainer periods are non-refundable. If a one-time project is terminated mid-engagement prior to final delivery, any unearned portion corresponding to unstarted milestones will be refunded proportionally upon written review.',
          'Third-Party Ad Spend: Ad spend paid directly to Google, Meta, or other advertising platforms is governed by those platforms’ respective billing policies and cannot be refunded by US REPAIRS LLC.',
        ],
      },
      {
        heading: '4. Billing Support & Dispute Resolution',
        body: [
          'If you have any question regarding an invoice, deliverable status, or cancellation confirmation, please contact our team before initiating a payment dispute so we can resolve it promptly: info@usrepairs.us or +1 (870) 339-8202 (Monday–Friday, 9:00 AM–6:00 PM ET).',
        ],
      },
    ],
  },
];

export const AUDIT_SERVICE_OPTIONS = [
  'Search Engine Optimization (SEO)',
  'Social Media Marketing',
  'Content Creation',
  'Website Optimization',
  'Digital Advertising Management',
  'Email Marketing',
  'Marketing Strategy & Consultation',
  'Analytics & Reporting',
];

export const BUDGET_OPTIONS = [
  '$500 – $1,000 / month',
  '$1,000 – $2,500 / month',
  '$2,500 – $5,000 / month',
  '$5,000+ / month',
  'One-Time Project / Consultation',
];

export const GOAL_OPTIONS = [
  'Lead Generation & Customer Acquisition',
  'Search Engine Visibility & Organic Traffic',
  'Website Conversion Rate & Speed Repair',
  'Paid Ads Efficiency & ROAS Improvement',
  'Full-Funnel Brand & Social Presence',
];

export const CONSULTATION_TOPICS = [
  'Multi-Channel Growth Strategy',
  'SEO & Search Presence Repair',
  'Google Ads & PPC Audit',
  'Website Conversion & Speed Optimization',
  'Custom Retainer & Scope Planning',
];

export const TIME_WINDOWS = [
  '9:00 AM (ET)',
  '10:00 AM (ET)',
  '11:30 AM (ET)',
  '2:00 PM (ET)',
  '4:00 PM (ET)',
];
