export interface Education {
  institution: string
  degree: string
  period: string
  location: string
  details: string[]
  logo?: string
}

export interface WorkExperience {
  role: string
  org: string
  period: string
  location: string
  details: string[]
  badge?: string
  logo?: string
  /** An earlier role at the same organisation, rendered as a promotion trail
   *  beneath the current one rather than as its own card. */
  priorRole?: {
    role: string
    period: string
    details?: string[]
  }
}

export interface Program {
  name: string
  org: string
  period: string
  details: string[]
  pdf?: string
}

export interface Certification {
  name: string
  issuer: string
  year: string
  credential?: string
  pdf?: string
  status?: 'in-progress'
}

export const education: Education[] = [
  {
    institution: 'Texas State University',
    degree: 'B.S. Applied Mathematics (Honors), B.A. Economics',
    period: '2025 – 2029 (Expected)',
    location: 'San Marcos, TX',
    logo: '/logos/txstate.png',
    details: [
      'GPA: 4.0/4.0 — President\'s List (3x)',
      'Relevant Coursework: Calculus(I, II, III); Applied Linear Algebra; Probability & Statistics; Intermediate Macroeconomics (Honors); Business Statistics; Physics (I & II); Financial Accounting; Managerial Accounting,',
    ],
  },
  {
    institution: 'Waterford Kamhlaba United World College',
    degree: 'International Baccalaureate (IB) Diploma',
    period: '2023 – 2024',
    location: 'Mbabane, Eswatini',
    logo: '/logos/uwc.png',
    details: [
      'Higher Level: Math AA, Physics, English: Language and Literature',
      'Lower Level: Swahili A Self-Taught, Psychology, Business Management',
    ],
  },
]

export const workExperience: WorkExperience[] = [
  {
    role: 'Data Specialist',
    org: 'Texas State University — University Writing Center',
    period: 'November 2026 – Present',
    location: 'San Marcos, TX',
    badge: 'Campus-wide data',
    logo: '/logos/txstate.png',
    details: [
      'Forecasting campus-wide tutoring demand by course, week and time slot using regression and time-series models, so consultant hours are scheduled against expected rather than historical load',
      'Testing pre- and post-session student outcomes for statistical significance to inform staffing decisions',
    ],
    priorRole: {
      role: 'Writing Consultant',
      period: '2026',
      details: [
        'Ran one-to-one consultations with students across disciplines on argument structure, drafting and revision, before moving into the data role.',
      ],
    },
  },
  {
    role: 'Data Analyst Intern',
    org: 'National Social Security Fund',
    period: 'March 2025 – June 2025',
    location: 'Nairobi, Kenya',
    badge: 'KES 572.8B+ AUM ',
    logo: '/logos/nssf.png',
    details: [
      'Built Power BI dashboards to monitor payment flows and portfolio profitability across the national pension fund portfolio, enabling real time performance tracking',
      'Performed pivot table analysis on financial statements and reports to identify trends in fixed income, equities and real estate assets',
      'Collaborated with backend engineers on schema design and data validation rules for the member registration system',
    ],
  },
]

export const relevantExperience: WorkExperience[] = [
  {
    role: 'Undergraduate Research Assistant',
    org: 'Texas State University — Department of Economics & Finance',
    period: 'January 2026 – Present',
    location: 'San Marcos, TX',
    badge: 'R · MATLAB · LaTeX',
    logo: '/logos/txstate.png',
    details: [
      'Oil shock transmission: matched roughly 300 BEA industries to their PPI series in a modular R pipeline, and am estimating structural VARs and impulse responses that separate spot from speculative oil shocks across 43 U.S. industries',
      'SNAP and relocation: using SNAP income eligibility cutoffs in a regression discontinuity design to identify the causal effect of benefits on whether households move',
      'Tea plantations in Kenya: geolocated 100+ tea factories by hand from fragmented online sources, then consolidated factory-level data with regional macroeconomic variables to compare factory-adjacent regions against control areas',
    ],
  },
  {
    role: 'Vice President, Quant Finance Cohort',
    org: 'Financial Management Association',
    period: 'August 2026 – Present',
    location: 'San Marcos, TX',
    badge: 'Leadership',
    logo: '/logos/fma.png',
    details: [
      'Lead the quantitative markets track for the club: running technical workshops and markets education for members, and supporting recruitment into the cohort.',
    ],
  },
  {
    role: '2026 Possibilities Series — Virtual Program',
    org: 'Goldman Sachs',
    period: 'April 2026 – May 2026',
    location: 'Virtual',
    badge: '4-Day Program',
    logo: '/logos/goldman-sachs.png',
    details: [
      'Selected for Goldman Sachs\' highly selective Possibilities Series, a 4-session virtual program designed for high-potential students. Sessions spanned an introduction to Wall Street and Goldman Sachs culture, an industry trajectory panel, personal branding, and direct resume and recruiting preparation with firm representatives.',
    ],
  },
  {
    role: ' World Bank Group Youth Summit 2026',
    org: 'World Bank Group',
    period: 'June 2026',
    location: 'Virtual',
    badge: 'Invited Delegate',
    logo: '/logos/worldbank.png',
    details: [
      'Selected to the 13th World Bank Group Youth Summit — FutureWorks: Designing Jobs for the Digital Age which is a hybrid global forum convening young leaders, policymakers and senior World Bank officials including Ajay Banga, Makhtar Diop and Paschal Donohoe.',
      'Sessions covered the intersection of AI and the future of work, digital and vocational skills development, youth entrepreneurship, sustainable agriculture and financing strategies for emerging economies.',
    ],
  },
  {
    role: 'Dell Summer Series FY27',
    org: 'Dell Technologies',
    period: 'June 2026 - July 2026',
    location: 'Virtual',
    badge: 'Summer Series',
    logo: '/logos/dell.png',
    details: [
      'A virtual program exposing high-potential students to technology strategy, AI-driven solutions and business architecture through sessions with Dell professionals and industry experts.',
    ],
  },
]

export const programs: Program[] = []

export const certifications: Certification[] = [
  { name: 'Data Analytics', issuer: 'Moringa', year: '2025', pdf: '/certificates/moringa-data-analytics.pdf' },
  { name: 'Full Stack Software Engineering', issuer: 'Moringa', year: '2024', pdf: '/certificates/moringa-fullstack.pdf' },
  { name: 'Quantum Quest — Quantum Computing', issuer: 'University of Amsterdam, QuSoft & Ruhr University Bochum', year: '2023', pdf: '/certificates/quantum-quest.pdf' },
  { name: 'Securities Industry Essentials (SIE)', issuer: 'FINRA', year: '2025', status: 'in-progress' },

  // { name: 'Bloomberg Market Concepts', issuer: 'Bloomberg', year: '2024' },
]
