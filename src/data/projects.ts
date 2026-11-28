/**
 * PROJECTS — the single place to add or edit portfolio projects.
 *
 * Honesty rules used for this file:
 *  - Facts come from the public GitHub repositories (code, package.json, commits).
 *  - `status` makes the difference between shipped work, active builds,
 *    learning exercises and planned ideas visible in the UI.
 *  - Optional fields left out are simply not rendered. Don't fill them with guesses.
 *  - `image` must be a real screenshot (put it in /public/projects/). Without it,
 *    the card shows an abstract, clearly decorative cover.
 */

export type ProjectStatus = 'completed' | 'in-progress' | 'learning' | 'planned'
export type ProjectCategory = 'Power Platform' | 'Full-stack' | 'Data & AI' | 'Frontend'

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  status: ProjectStatus
  year: string
  /** One-line hook for the card. */
  tagline: string
  problem: string
  solution: string
  tech: string[]
  features?: string[]
  role?: string
  challenges?: string[]
  lessons?: string[]
  image?: string
  imageAlt?: string
  demo?: string
  github?: string
  featured?: boolean
  /** Visual accent for the generated cover. */
  accent: 'purple' | 'pink' | 'blue'
}

export const statusMeta: Record<ProjectStatus, { label: string; tone: string; description: string }> = {
  completed: { label: 'Completed', tone: 'success', description: 'Finished and published on GitHub' },
  'in-progress': { label: 'In progress', tone: 'running', description: 'Actively being built' },
  learning: { label: 'Learning build', tone: 'learning', description: 'Built while learning a tool or course' },
  planned: { label: 'Planned', tone: 'queued', description: 'Scoped, not yet built' },
}

export const projects: Project[] = [
  {
    slug: 'lc-project-hub',
    title: 'LC Project Hub',
    category: 'Full-stack',
    status: 'in-progress',
    year: '2026',
    featured: true,
    accent: 'purple',
    tagline: 'A project and task hub for a college IT team.',
    problem:
      'An IT team in an educational organisation runs many projects at once (Wi-Fi upgrades, AV refreshes, laptop loan schemes) spread across buildings, people and equipment. Progress, owners and deadlines are hard to see in one place.',
    solution:
      'A full-stack TypeScript web app with a dashboard, project and task management, and an API designed so the data layer can move from in-memory storage to SQL Server without changing the rest of the app.',
    tech: ['TypeScript', 'React 19', 'Vite', 'React Router', 'Node.js', 'Express 5', 'Vitest', 'Testing Library'],
    features: [
      'Dashboard with metrics such as "Tasks due this week", calculated from real task data',
      'Create, browse, search, filter and edit projects with paginated results',
      'Task management inside each project: owners, deadlines and status',
      'REST API with validated queries and consistent error responses',
      'Monorepo with shared types between client and server (npm workspaces)',
      'Component and API test suites with Vitest and Testing Library',
    ],
    role: 'Designer and developer of the whole stack: data model, API, UI and tests.', // TODO: confirm wording
    challenges: [
      'Designing a repository interface so an in-memory store can be swapped for SQL Server without touching routes or UI',
      'Keeping client and server in agreement by sharing types through a workspace package',
      'Using clearly labelled fictional demo data so no real college records are exposed',
    ],
    // lessons: [], // TODO: add 2–3 lessons in your own words
    github: 'https://github.com/oluwadamilola/Lc-projectHub',
  },
  {
    slug: 'power-apps-conference-app',
    title: 'Power Apps Conference App',
    category: 'Power Platform',
    status: 'in-progress',
    year: '2026',
    accent: 'pink',
    tagline: 'A low-code conference companion built on Microsoft Power Platform.',
    // TODO: replace the next two fields with the real problem and solution.
    problem: 'Conference details, sessions and attendee information tend to be spread across emails, documents and spreadsheets.',
    solution:
      'A Power Apps experience that brings conference information together in one app. A full case study will be published once the build is complete.',
    tech: ['Power Apps', 'Power Fx'], // TODO: add data source (Dataverse / SharePoint) and any flows
    // TODO: features, role, challenges, lessons, screenshots
  },
  {
    slug: 'it-service-desk-automation',
    title: 'IT Service Desk Automation',
    category: 'Power Platform',
    status: 'planned',
    year: '2026',
    accent: 'blue',
    tagline: 'Rethinking service desk ticket intake with apps and automated flows.',
    problem:
      'Drawn from IT support experience: repetitive ticket intake, triage and status updates take time that could go to solving problems.',
    solution:
      'Planned: a ticket-intake app with automated routing and notifications, exploring where Power Apps, Power Automate and AI Builder fit. The repository is set up and the build hasn\'t started.',
    tech: ['Power Apps', 'Power Automate', 'Dataverse', 'AI Builder'], // TODO: confirm planned stack
    github: 'https://github.com/oluwadamilola/IT_service_desk_app',
  },
  {
    slug: 'financial-news-topic-modelling',
    title: 'Causal Topics in Financial News',
    category: 'Data & AI',
    status: 'completed',
    year: '2023',
    accent: 'pink',
    tagline: 'Do the topics and sentiment of financial news lead the market?',
    problem:
      'Financial news is unstructured text in huge volumes. The question was whether its topics and their sentiment can be pulled out automatically and tested as signals.',
    solution:
      'An NLP pipeline in Python that cleans CNBC news text, finds topics with LDA, scores sentiment, and runs Granger causality tests on the resulting time series.',
    tech: ['Python', 'Gensim (LDA)', 'NLTK / VADER', 'TextBlob', 'scikit-learn', 'statsmodels', 'Google Colab'],
    features: [
      'Text preprocessing: tokenisation, stop-word removal, lemmatisation',
      'LDA topic model evaluated with coherence scores on a held-out split',
      'Sentiment scoring with VADER and TextBlob',
      'Granger causality tests between topic sentiment and time-series data',
      'Word-cloud visualisations of discovered topics',
    ],
    challenges: ['Working within Colab resource limits by focusing on the CNBC subset of the dataset'],
    github: 'https://github.com/oluwadamilola/Topic-Modelling',
  },
  {
    slug: 'recommender-system',
    title: 'Recommender System',
    category: 'Data & AI',
    status: 'completed',
    year: '2023',
    accent: 'purple',
    tagline: 'Content-based and collaborative recommendations, compared side by side.',
    problem: 'Users facing large catalogues need relevant suggestions, and different recommendation methods suit different data.',
    solution:
      'A notebook that builds and compares content-based recommendations (TF-IDF with cosine similarity) and collaborative filtering (SVD and KNN with means), checked with cross-validation.',
    tech: ['Python', 'pandas', 'scikit-learn', 'Surprise', 'Plotly', 'seaborn'],
    features: [
      'TF-IDF vectorisation with cosine-similarity lookups',
      'Matrix factorisation (SVD) and KNN-with-means collaborative filtering',
      'K-fold cross-validation and accuracy metrics',
      'Embedding visualisation with TruncatedSVD and t-SNE',
    ],
    github: 'https://github.com/oluwadamilola/Recommender-system',
  },
  {
    slug: 'rick-and-morty-explorer',
    title: 'Rick & Morty Explorer',
    category: 'Frontend',
    status: 'learning',
    year: '2019',
    accent: 'blue',
    tagline: 'A React front end that consumes and renders a public API.',
    problem: 'Practise fetching, shaping and displaying data from a real REST API in React.',
    solution: 'A React app that pulls characters from the Rick and Morty API and renders them as browsable cards.',
    tech: ['React', 'JavaScript', 'REST API'],
    github: 'https://github.com/oluwadamilola/Movie_app',
  },
  {
    slug: 'github-search',
    title: 'GitHub User Search',
    category: 'Frontend',
    status: 'learning',
    year: '2020',
    accent: 'purple',
    tagline: 'Search GitHub users and visualise their profile and activity.',
    problem: 'Practise authentication, routing and data visualisation in a single React app.',
    solution:
      'A course-guided React app that queries the GitHub API, charts a user\'s repositories and secures access with Auth0.',
    tech: ['React', 'React Router', 'styled-components', 'Auth0', 'GitHub API'],
    github: 'https://github.com/oluwadamilola/github-search-app',
  },
  {
    slug: 'contacts-api',
    title: 'Contacts CRUD App & API',
    category: 'Full-stack',
    status: 'learning',
    year: '2022',
    accent: 'pink',
    tagline: 'Create, read, update and delete, from the API to the UI.',
    problem: 'Learn the full request lifecycle between a JavaScript front end and a Node.js API.',
    solution: 'A Node.js contacts API paired with a React CRUD front end for managing contacts.',
    tech: ['Node.js', 'JavaScript', 'React', 'REST'],
    github: 'https://github.com/oluwadamilola/contact-api',
  },
]
