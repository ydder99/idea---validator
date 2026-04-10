// ── SAMPLE DATA ──────────────────────────────────────────
export const SAMPLE_IDEAS = [
  {
    id: 1,
    title: 'AI Resume Screener for SMBs',
    description: "Automated resume parsing and candidate scoring tool built for small businesses that can't afford enterprise ATS.",
    category: 'SaaS',
    model: 'Subscription',
    imageUrl: null,
    score: 78,
    scores: { problem: 82, market: 75, competition: 70, monetization: 80, execution: 78 },
    strengths: ['Clear pain point for under-served SMB market', 'Strong monetization potential via subscription', 'Defined target customer with budget authority'],
    weaknesses: ['Crowded market with established players', 'High onboarding friction expected', 'AI accuracy concerns for non-technical buyers'],
    gaps: ['No competitor moat defined', 'Customer acquisition strategy missing', 'Data privacy / compliance plan absent', 'Pricing tiers not specified'],
    suggestions: [
      'Interview 10 HR managers at companies with 10–100 employees to confirm pain depth.',
      'Define one feature that no existing ATS offers — that becomes your wedge.',
      'Build a free tier limited to 10 resumes/month to drive viral adoption.',
      'Partner with a payroll provider (Gusto, Rippling) for distribution leverage.',
    ],
    tags: ['AI', 'HR Tech', 'B2B'],
    date: '2026-03-20',
    saved: false,
  },
  {
    id: 2,
    title: 'Carbon Credit Marketplace for Freelancers',
    description: 'Platform allowing remote workers to offset their digital carbon footprint and trade verified credits.',
    category: 'CleanTech',
    model: 'Marketplace',
    imageUrl: null,
    score: 62,
    scores: { problem: 70, market: 55, competition: 60, monetization: 65, execution: 58 },
    strengths: ['Growing ESG awareness among professionals', 'Unique niche not well served today', 'Scalable marketplace model'],
    weaknesses: ['Carbon credit market is complex and regulated', 'Willingness to pay unclear among freelancers', 'Marketplace cold-start problem'],
    gaps: ['Regulatory compliance path undefined', 'Supply-side (credit sellers) acquisition strategy missing', 'Unit economics not validated', 'Trust and verification mechanism absent'],
    suggestions: [
      'Start with B2B — sell to companies that want to offset their freelancer workforce footprint.',
      'Partner with an existing verified carbon registry (Gold Standard, Verra) to handle compliance.',
      'Run a demand test: pre-sell offsets to 50 freelancers before building the platform.',
      'Focus on one vertical first (remote dev teams) before expanding.',
    ],
    tags: ['Climate', 'Marketplace'],
    date: '2026-03-18',
    saved: true,
  },
  {
    id: 3,
    title: 'Micro-Learning Platform for Trades',
    description: '5-minute video lessons for electricians, plumbers, and HVAC technicians to stay certified.',
    category: 'EdTech',
    model: 'Freemium',
    imageUrl: null,
    score: 88,
    scores: { problem: 90, market: 88, competition: 82, monetization: 92, execution: 86 },
    strengths: ['Massive underserved market with mandatory certification needs', 'High willingness to pay (required for employment)', 'Mobile-first fits the field worker workflow', 'Strong recurring revenue via annual certifications'],
    weaknesses: ['Content production is expensive and slow', 'Regulatory approval required per state/country', 'Incumbent training providers have incumbent relationships'],
    gaps: ['State licensing board partnership strategy', 'Content update cadence plan', 'Instructor / SME sourcing strategy'],
    suggestions: [
      'Partner with one trade union in one state to pilot — get their endorsement first.',
      'Focus on HVAC first (fastest growing trade, highest cert refresh rate).',
      'Hire 3 retired master tradespeople as content advisors — they are the credibility moat.',
      'Build a B2B2C model: sell to trade schools who give access to their students.',
    ],
    tags: ['EdTech', 'Trades', 'Mobile'],
    date: '2026-03-15',
    saved: false,
  },
]

// ── CATEGORIES ────────────────────────────────────────────
export const CATEGORIES = [
  'All', 'SaaS', 'Marketplace', 'EdTech',
  'FinTech', 'HealthTech', 'CleanTech', 'Consumer', 'B2B',
]

// ── BUSINESS MODELS ───────────────────────────────────────
export const BUSINESS_MODELS = [
  'SaaS / Subscription',
  'Marketplace (take rate)',
  'Freemium',
  'One-time purchase',
  'Advertising',
  'Usage-based / Pay-per-use',
  'Enterprise / B2B Sales',
  'Other',
]

// ── CLOUDINARY CONFIG ─────────────────────────────────────
// Replace these with your own Cloudinary credentials
export const CLOUDINARY_CONFIG = {
  cloudName:    'YOUR_CLOUD_NAME',    // e.g. 'my-app'
  uploadPreset: 'YOUR_UPLOAD_PRESET', // e.g. 'idea_validator'
}

// ── STORAGE KEYS ─────────────────────────────────────────
export const STORAGE_KEYS = {
  ideas:    'ideavalidator:ideas',
  settings: 'ideavalidator:settings',
}
