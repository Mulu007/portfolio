export interface Skill {
  name: string
  level: number   // 1-5
  category: 'lang' | 'lib' | 'tool' | 'finance'
  color: string
}

export interface Book {
  title: string
  author: string
  tag: string
}

export interface Interest {
  label: string
  description: string
  icon: string
  image?: string   // place photos in public/interests/ e.g. /interests/running.jpg
}

export const skills: Skill[] = [
  // Languages
  { name: 'Javascript',  level: 4, category: 'lang', color: '#2e615a' },
  { name: 'Python',  level: 2, category: 'lang', color: '#2e615a' },
  { name: 'R',       level: 5, category: 'lang', color: '#4a7c6f' },
  { name: 'SQL',     level: 3, category: 'lang', color: '#6b8f84' },
  { name: 'MATLAB',  level: 2, category: 'lang', color: '#6b7490' },
  { name: 'LaTeX',   level: 2, category: 'lang', color: '#6b7490' },

  // Libraries
 // { name: 'pandas',       level: 3, category: 'lib', color: '#2e615a' },
 // { name: 'NumPy',        level: 5, category: 'lib', color: '#4a7c6f' },
 //{ name: 'scikit-learn', level: 4, category: 'lib', color: '#6b8f84' },
 //{ name: 'statsmodels',  level: 4, category: 'lib', color: '#4a5578' },
 //{ name: 'PyTorch',      level: 3, category: 'lib', color: '#6b7490' },
 //{ name: 'cvxpy',        level: 3, category: 'lib', color: '#2e615a' },
  { name: 'ggplot2',      level: 5, category: 'lib', color: '#4a7c6f' },
  { name: 'tidyverse',    level: 4, category: 'lib', color: '#4a7c6f' },
  { name: 'vars',         level: 4, category: 'lib', color: '#4a7c6f' },
  { name: 'dplyr',        level: 4, category: 'lib', color: '#6b8f84' },
  { name: 'React.js',     level: 4, category: 'lib', color: '#2e615a' },
  // Tools
  { name: 'Git',       level: 4, category: 'tool', color: '#4a5578' },
  { name: 'Jupyter',   level: 5, category: 'tool', color: '#2e615a' },
  { name: 'Bloomberg Terminal', level: 3, category: 'tool', color: '#6b8f84' },
  { name: 'Power BI',  level: 4, category: 'tool', color: '#9a6b2f' },
  { name: 'Excel',     level: 5, category: 'tool', color: '#4a7c6f' },
  // Finance concepts
  { name: 'Derivatives',       level: 4, category: 'finance', color: '#2e615a' },
  { name: 'Time Series',       level: 4, category: 'finance', color: '#4a7c6f' },
  { name: 'Fixed Income',      level: 4, category: 'finance', color: '#6b8f84' },
  { name: 'Monte Carlo Simulation',  level: 3, category: 'finance', color: '#6b8f84' },
]

export const books: Book[] = [
  { title: 'The Man Who Solved the Market', author: 'Gregory Zuckerman',     tag: 'Quant History' },
  { title: 'Options Volatility & Pricing',  author: 'Sheldon Natenberg',     tag: 'Derivatives'   },
  { title: 'Advances in Financial ML',      author: 'Marcos López de Prado', tag: 'ML × Finance'  },
  { title: 'Thinking in Bets',              author: 'Annie Duke',            tag: 'Decision Theory'},
  { title: 'When Genius Failed',            author: 'Roger Lowenstein',      tag: 'Risk'          },
  { title: 'The Quant',                     author: 'Scott Patterson',       tag: 'Quant History' },
  { title: 'Active Portfolio Management',   author: 'Grinold & Kahn',        tag: 'PM'            },
  { title: 'Fooled by Randomness',          author: 'Nassim Taleb',          tag: 'Risk'          },
]

export const interests: Interest[] = [
  {
    label: 'Table Tennis',
    icon: '🏓',
    description: 'The sport I have played the longest, earning six gold medals throughout high school and a national bronze in Eswatini in 2024. What fascinates me is how much of the game happens before the ball reaches you: reading an opponent, anticipating their next move and making decisions under uncertainty.',
  },
  {
    label: 'Chess',
    icon: '♞',
    description: 'A relatively recent obsession. I started playing seriously this year and am still learning, often through humbling defeats. I particularly enjoy the middlegame, where memorized openings give way to creativity, positional judgment and thinking several moves ahead.',
  },
  {
    label: 'Golf',
    icon: '⛳',
    description: 'Still learning. I\'m probably more likely to hit air than the ball, although my hybrid and driver swings are surprisingly decent. It\'s also one of the few occasions where swinging my hips counts as a useful skill.',
  },
  {
    label: 'Chicken Farming',
    icon: '🐔',
    description: 'A farmer at heart. Raising 300 chickens has taught me firsthand about managing uncertainty, balancing input costs, and running a small enterprise. Perhaps the most unpredictable part of the business is dealing with chickens that seem determined to escape.',
  },
  // {
  //   label: 'Running',
  //   icon: '',
  //   description: 'Long-distance running is my reset button. No music, no distractions, just the road and whatever problem I was pretending not to think about. Something about sustained physical discomfort at 6am builds the same tolerance you need when a position moves against you.',
  //   image: '/interests/running.jpg',   // add your photo here
  // },
  // {
  //   label: 'Checkers',
  //   icon: '',
  //   description: 'Most people learn checkers as children and forget it exists. I discovered it through Assassin\'s Creed IV: Black Flag. A pirate game accidentally gave me a strategy obsession',
  //   image: 'https://i.ytimg.com/vi/aRizDiH-cuQ/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLCeXDPefQDkv4uv02vX3oWvQAks0g',
  // },
  // {
  //   label: 'Farming · 300 Chickens',
  //   icon: '',
  //   description: 'A farmer at heart. Daily feed schedules, mortality risk, supply chain logistics, margin optimization: it is essentially a small enterprise that occasionally tries to escape. Closer to a portfolio management problem than most people would expect.',
  //   image: '/interests/farm.jpg',      // add your farm photo here
  // },
  // {
  //   label: 'My Cats & Dog',
  //   icon: '',
  //   description: 'Three cats and one dog each with a completely distinct personality and zero interest in coordinating with each other. Genuinely the most useful behavioral economics case study I have access to - at least their incentives are transparent.',
  //   image: '/interests/pets.jpg',      // add your pets photo here
  // },
  // {
  //   label: 'Market Research',
  //   icon: '📊',
  //   description: 'Follow macro trends, Fed policy, earnings releases, and volatility regime shifts daily. Markets are the world\'s most fascinating real-time experiment in human coordination.',
  // },
  // {
  //   label: 'Competitive Math',
  //   icon: '∑',
  //   description: 'The precision of mathematics is its beauty. From combinatorics to number theory — pure math is the foundation everything else I do stands on.',
  // },
]

export const competitions: { name: string; org: string; detail: string }[] = [
  { name: 'Jump Trading Probability Cup', org:'Jump Trading', detail:'Competed in Jump Trading\'s Probability Cup forecasting competition, placing in the top 5% of algorithmic forecast submissions globally.'}, 
  { name: 'MIT Policy Hackathon',       org: 'Massachusetts Institute of Technology', detail: 'Top Finalist globally — data-driven socio-economic solutions' },
  { name: 'Table Tennis U20 Tournamet', org: 'Waterford Kamhlaba', detail: '3rd place' },
  
 // { name: 'Citadel Datathon',           org: 'Citadel / Citadel Securities',          detail: 'Quantitative finance & data science challenge' },
 // { name: 'QMSA Case Competition',      org: 'Quant Management Society',              detail: 'Portfolio construction under constraints' },
]
