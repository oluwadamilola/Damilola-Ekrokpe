/**
 * JOURNEY — rendered as a "run history".
 *  status 'succeeded' → done / happened
 *  status 'running'   → happening now
 *  status 'queued'    → next up / planned
 *
 * Dates come from public GitHub activity unless marked TODO.
 * Never list a certification here until it is actually earned.
 */
export type RunStatus = 'succeeded' | 'running' | 'queued'
export type RunKind = 'education' | 'work' | 'build' | 'learning' | 'milestone'

export interface JourneyRun {
  id: string
  when: string
  title: string
  detail: string
  status: RunStatus
  kind: RunKind
  link?: string
  /** True when the entry still needs real details from Damilola. */
  placeholder?: boolean
}

export const journey: JourneyRun[] = [
  {
    id: 'start',
    when: '2016',
    title: 'First commits on GitHub',
    detail: 'Started building for the web: HTML, CSS and JavaScript experiments, including a canvas game.',
    status: 'succeeded',
    kind: 'milestone',
    link: 'https://github.com/oluwadamilola',
  },
  {
    id: 'nbird',
    when: '2017',
    title: 'NBIRD: birth & death rate monitoring system',
    detail: 'An early web project aimed at recording and monitoring public data.',
    status: 'succeeded',
    kind: 'build',
    link: 'https://github.com/oluwadamilola/NBIRD',
  },
  {
    id: 'alc',
    when: '2019',
    title: 'ALC scholarship challenge: Android',
    detail: 'Built Java Android apps, including "Travelmantics", for the Andela Learning Community challenge.',
    status: 'succeeded',
    kind: 'learning',
    link: 'https://github.com/oluwadamilola/Travelmantics',
  },
  {
    id: 'react-era',
    when: '2019 – 2022',
    title: 'Going deep on React & Node.js',
    detail: 'Shipped a run of React, Redux and Node.js apps: API explorers, CRUD apps, a contacts API and a GitHub search tool.',
    status: 'succeeded',
    kind: 'build',
  },
  {
    id: 'msc',
    when: '', // TODO: graduation year
    title: 'MSc Data Science',
    detail: 'Machine learning, NLP and recommender systems, including a causal analysis of financial-news topics.', // TODO: add university
    status: 'succeeded',
    kind: 'education',
    placeholder: true,
  },
  {
    id: 'it-support',
    when: '', // TODO: dates
    title: 'IT Support: educational organisation',
    detail: 'Supporting staff and students day to day, and seeing first-hand which repetitive processes deserve automation.', // TODO: role title + organisation if you want it public
    status: 'running',
    kind: 'work',
    placeholder: true,
  },
  {
    id: 'lc-hub',
    when: 'Oct 2026',
    title: 'Built LC Project Hub',
    detail: 'A tested full-stack TypeScript monorepo for an IT team: dashboard, projects and tasks.',
    status: 'running',
    kind: 'build',
    link: 'https://github.com/oluwadamilola/Lc-projectHub',
  },
  {
    id: 'pl900',
    when: 'Nov 2026',
    title: 'Studying Power Platform fundamentals (PL-900)',
    detail: 'Working through the Microsoft Learning PL-900 labs: Power Apps, Power Automate, Power BI and Dataverse.',
    status: 'running',
    kind: 'learning',
  },
  {
    id: 'agentic',
    when: 'Nov 2026',
    title: 'Exploring agentic AI & GitHub Copilot',
    detail: 'Hands-on labs in AI-assisted development and agent-based workflows.',
    status: 'running',
    kind: 'learning',
  },
  {
    id: 'next',
    when: 'Next',
    title: 'IT Service Desk Automation',
    detail: 'Bringing Power Apps, Power Automate and AI Builder together on a real IT problem.',
    status: 'queued',
    kind: 'build',
  },
]

/** Small "currently running" experiments strip. Keep these honest and current. */
export const experiments = [
  { title: 'Power Fx patterns', note: 'Formulas, delegation and data-source behaviour in canvas apps.' },
  { title: 'Flow-driven triage', note: 'Using triggers and conditions to route requests without manual steps.' },
  { title: 'AI-assisted dev', note: 'Copilot and agentic workflows in my day-to-day coding.' },
]
