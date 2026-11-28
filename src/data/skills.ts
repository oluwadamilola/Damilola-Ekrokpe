/**
 * The ecosystem section. `status` is deliberately honest:
 *  - 'using'    → part of my current, regular toolkit
 *  - 'shipped'  → used to build published projects
 *  - 'learning' → actively studying / building with it now
 * `projects` holds project slugs from projects.ts; they become clickable links.
 *
 * TODO (Damilola): review every status. Statuses were assigned from GitHub
 * evidence and may undersell tools used in your IT support role.
 */
import type { LucideIcon } from 'lucide-react'
import {
  AppWindow,
  Workflow,
  BarChart3,
  Database,
  Sparkles,
  BrainCircuit,
  FolderTree,
  LayoutGrid,
  Cloud,
  Braces,
  Atom,
  Hexagon,
  Table2,
  GitBranch,
  FileCode2,
  Terminal,
} from 'lucide-react'

export type SkillStatus = 'using' | 'shipped' | 'learning'
export type SkillGroup = 'microsoft' | 'engineering'

export interface Skill {
  id: string
  name: string
  group: SkillGroup
  status: SkillStatus
  icon: LucideIcon
  /** Hue used for the tile glow. */
  hue: string
  blurb: string
  projects?: string[]
}

export const skillStatusMeta: Record<SkillStatus, { label: string; short: string }> = {
  using: { label: 'In my current toolkit', short: 'Using' },
  shipped: { label: 'Used in shipped projects', short: 'Shipped' },
  learning: { label: 'Actively learning', short: 'Learning' },
}

export const skills: Skill[] = [
  // ── Microsoft ecosystem
  { id: 'power-apps', name: 'Power Apps', group: 'microsoft', status: 'learning', icon: AppWindow, hue: '#c14fd4',
    blurb: 'Low-code business apps with canvas screens and Power Fx logic.', projects: ['power-apps-conference-app', 'it-service-desk-automation'] },
  { id: 'power-automate', name: 'Power Automate', group: 'microsoft', status: 'learning', icon: Workflow, hue: '#3d8bff',
    blurb: 'Cloud flows that trigger on events and remove repetitive steps.', projects: ['it-service-desk-automation'] },
  { id: 'power-bi', name: 'Power BI', group: 'microsoft', status: 'learning', icon: BarChart3, hue: '#f2c94c',
    blurb: 'Reports and dashboards that build on my data science background.' },
  { id: 'dataverse', name: 'Dataverse', group: 'microsoft', status: 'learning', icon: Database, hue: '#2fd6a3',
    blurb: 'The data platform behind Power Platform: tables, relationships and security.', projects: ['it-service-desk-automation'] },
  { id: 'copilot', name: 'Copilot', group: 'microsoft', status: 'learning', icon: Sparkles, hue: '#ff3d9a',
    blurb: 'AI-assisted development and Copilot experiences across Microsoft tools.' },
  { id: 'ai-builder', name: 'AI Builder', group: 'microsoft', status: 'learning', icon: BrainCircuit, hue: '#9d5cff',
    blurb: 'Prebuilt and custom AI models plugged into apps and flows.', projects: ['it-service-desk-automation'] },
  { id: 'sharepoint', name: 'SharePoint', group: 'microsoft', status: 'learning', icon: FolderTree, hue: '#2bb3a8',
    blurb: 'Lists, libraries and sites as a lightweight data and collaboration layer.' },
  { id: 'm365', name: 'Microsoft 365', group: 'microsoft', status: 'using', icon: LayoutGrid, hue: '#ff7a45',
    blurb: 'Supporting Microsoft 365 users and services from an IT support background.' },
  { id: 'azure', name: 'Azure', group: 'microsoft', status: 'learning', icon: Cloud, hue: '#4da3ff',
    blurb: 'Cloud services for hosting, identity and AI.' },
  // ── Engineering
  { id: 'javascript', name: 'JavaScript', group: 'engineering', status: 'shipped', icon: Braces, hue: '#f7df1e',
    blurb: 'The language I started building for the web with.', projects: ['rick-and-morty-explorer', 'contacts-api', 'github-search'] },
  { id: 'typescript', name: 'TypeScript', group: 'engineering', status: 'using', icon: FileCode2, hue: '#3d8bff',
    blurb: 'Typed, shared contracts across client and server.', projects: ['lc-project-hub'] },
  { id: 'react', name: 'React', group: 'engineering', status: 'using', icon: Atom, hue: '#61dafb',
    blurb: 'Component-driven interfaces, from course apps to a full dashboard.', projects: ['lc-project-hub', 'rick-and-morty-explorer', 'github-search'] },
  { id: 'node', name: 'Node.js', group: 'engineering', status: 'using', icon: Hexagon, hue: '#5fd068',
    blurb: 'REST APIs with Express, validation and structured error handling.', projects: ['lc-project-hub', 'contacts-api'] },
  { id: 'python', name: 'Python', group: 'engineering', status: 'shipped', icon: Terminal, hue: '#ffd43b',
    blurb: 'NLP, machine learning and analysis from my MSc in Data Science.', projects: ['financial-news-topic-modelling', 'recommender-system'] },
  { id: 'sql', name: 'SQL', group: 'engineering', status: 'learning', icon: Table2, hue: '#a78bfa',
    blurb: 'Relational data. LC Project Hub is designed for a SQL Server back end.', projects: ['lc-project-hub'] },
  { id: 'git', name: 'Git', group: 'engineering', status: 'using', icon: GitBranch, hue: '#f05032',
    blurb: 'Feature branches and pull requests. On GitHub since 2016.', projects: ['lc-project-hub'] },
]
