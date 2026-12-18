export type AwardCategory = 'academic' | 'competition' | 'scholarship' | 'leadership'

export interface Award {
  id: number
  title: string
  org: string
  year: string
  description: string
  category: AwardCategory
  highlight?: string
  /** Surfaced in the featured strip at the top of the page. */
  featured?: boolean
  image?: string   // place photos in public/awards/ e.g. /awards/mit-hackathon.jpg
  link?: string
}

export const awards: Award[] = [
  // Academic honors
  {
    id: 2,
    title: "President's List (3x)",
    org: 'Texas State University',
    year: '2025-2026',
    description: 'Earned a perfect 4.0 GPA across three semesters.',
    category: 'academic',
    highlight: '4.0 GPA',
    featured: true,
  },
  {
    id: 1,
    title: 'Beta Gamma Sigma',
    org: 'McCoy College of Business',
    year: '2026',
    description: 'Recognised for academic standing among the top 10% of eligible undergraduate business students.',
    category: 'academic',
    highlight: 'Top 10%',
  },
  {
    id: 11,
    title: 'Alpha Chi National College Honor Society',
    org: 'Texas State University',
    year: '2026',
    description: 'Invited in recognition of academic standing within the top 10% of eligible students across disciplines.',
    category: 'academic',
    highlight: 'Top 10% - Invited',
  },
  {
    id: 12,
    title: 'Phi Kappa Phi Honor Society',
    org: 'Texas State University',
    year: '2026',
    description: 'Invited to an interdisciplinary academic honor society recognising outstanding scholastic achievement.',
    category: 'academic',
    highlight: 'Invited',
  },

  // Competitions
  {
    id: 10,
    title: 'Jump Trading Probability Cup',
    org: 'Jump Trading',
    year: '2026',
    description: 'Placed among the top 5% of submissions in an algorithmic forecasting competition.',
    category: 'competition',
    highlight: 'Top 5% Globally',
    featured: true,
  },
  {
    id: 13,
    title: 'College Fed Challenge',
    org: 'Federal Reserve & Texas State University',
    year: '2026',
    description: "Selected to represent Texas State and analyse U.S. financial market conditions. Identified a divergence between elevated long-term Treasury yields and resilient equity and credit markets, supporting the team's recommendation of a 25bp rate hike.",
    category: 'competition',
    highlight: '1 of 5 Selected',
    featured: true,
    link: '/slides/fed-challenge-2026.pdf',
  },
  {
    id: 8,
    title: 'MIT Policy Hackathon',
    org: 'Massachusetts Institute of Technology',
    year: '2024',
    description: 'Reached the finals of an international policy competition, developing data-driven solutions to socioeconomic challenges.',
    category: 'competition',
    highlight: 'Global Finalist',
    featured: true,
  },
  {
    id: 7,
    title: 'National Bronze Medal - Table Tennis',
    org: 'Eswatini Collegiate Tournament',
    year: '2024',
    description: 'Placed third in the national collegiate table tennis tournament, following six gold medals throughout high school.',
    category: 'competition',
    highlight: '3rd Nationally',
  },

  // Scholarships
  {
    id: 3,
    title: 'Davis UWC Scholar',
    org: 'Texas State University',
    year: '2025-2029',
    description: 'Received full undergraduate funding through the Davis UWC Scholars Program.',
    category: 'scholarship',
    highlight: 'Full Scholarship',
    featured: true,
  },
  {
    id: 5,
    title: 'Dare to Dream Scholar',
    org: 'Waterford Kamhlaba UWC',
    year: '2023-2024',
    description: 'Received full funding for the two-year International Baccalaureate Diploma Programme in Eswatini.',
    category: 'scholarship',
    highlight: 'Full Scholarship',
  },
  {
    id: 6,
    title: 'Moringa School Scholar',
    org: 'Moringa School',
    year: '2024',
    description: 'Awarded a full scholarship for software engineering training covering full-stack development and data structures.',
    category: 'scholarship',
    highlight: 'Full Scholarship',
  },

  // Leadership and professional recognition
  {
    id: 14,
    title: 'Goldman Sachs Possibilities Series',
    org: 'Goldman Sachs',
    year: '2026',
    description: 'Selected for a professional development programme exploring financial markets, career pathways and recruitment at Goldman Sachs.',
    category: 'leadership',
    highlight: 'Selected Participant',
  },
  {
    id: 4,
    title: 'Treasurer - International Student Organization',
    org: 'Texas State University',
    year: '2026',
    description: 'Oversee budgeting, financial operations and resource allocation for the international student community.',
    category: 'leadership',
    highlight: '1,500+ Members',
  },
  {
    id: 9,
    title: 'Graduating Class Address',
    org: 'Waterford Kamhlaba UWC',
    year: '2024',
    description: 'Selected by faculty to deliver the official thank-you address on behalf of the graduating class.',
    category: 'leadership',
    highlight: 'Faculty Selected',
    link: 'https://www.youtube.com/watch?v=44ONYABRzKk&t=6648s',
  },
]

export const categoryMeta: Record<AwardCategory, { label: string; color: string; tagClass: string }> = {
  academic:    { label: 'Academic Honors',          color: '#2e615a', tagClass: 'tag-gold'    },
  competition: { label: 'Competitions',             color: '#4a7c6f', tagClass: 'tag-navy'    },
  scholarship: { label: 'Scholarships',             color: '#4a5578', tagClass: 'tag-rust'    },
  leadership:  { label: 'Leadership & Recognition', color: '#5d9186', tagClass: 'tag-default' },
}

/** Render order for the grouped sections. */
export const categoryOrder: AwardCategory[] = ['academic', 'competition', 'scholarship', 'leadership']
