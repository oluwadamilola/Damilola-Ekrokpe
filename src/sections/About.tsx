import { Code2, Headset, LineChart, Sparkles, Zap } from 'lucide-react'
import { StepHeader } from '../components/StepHeader'
import { PhotoFrame } from '../components/PhotoFrame'
import { Reveal, RevealItem } from '../components/Reveal'
import { Counter } from '../components/Counter'
import { skills } from '../data/skills'
import './About.css'

const STATEMENT =
  "I've sat on both sides of the ticket. Working in IT support at an educational organisation showed me exactly where people lose time. Software engineering and an MSc in Data Science gave me the tools to win it back. Now I bring them together on Microsoft Power Platform and AI, building apps, flows and intelligent automations that people actually want to use."
const HIGHLIGHT = new Set(['ticket.', 'lose', 'time.', 'win', 'back.', 'Power', 'Platform', 'AI,', 'actually', 'use.'])

/**
 * Words brighten as the paragraph scrolls through the viewport using CSS
 * scroll-driven animations (zero JS per frame). Browsers without support,
 * and reduced-motion users, simply see the full-contrast paragraph.
 */
function ScrollStatement() {
  const words = STATEMENT.split(' ')
  return (
    <p className="about__statement">
      <span className="visually-hidden">{STATEMENT}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className={`about__w${HIGHLIGHT.has(w) ? ' about__hl' : ''}`} style={{ ['--i' as string]: i / words.length }}>
            {w}{' '}
          </span>
        ))}
      </span>
    </p>
  )
}

const PILLARS = [
  { icon: Code2, title: 'Software engineering', text: 'JavaScript, TypeScript, React and Node.js: full-stack apps with tests, typed APIs and clean architecture.', tone: 'blue' },
  { icon: Headset, title: 'IT & real users', text: 'Front-line IT support in education. I design for the people who will actually click the buttons.', tone: 'mint' },
  { icon: LineChart, title: 'Data science', text: 'An MSc grounding in NLP, machine learning and analysis that I bring to reporting and AI work.', tone: 'amber' },
  { icon: Sparkles, title: 'Microsoft & AI', text: 'Power Apps, Power Automate, Dataverse, AI Builder and Copilot, turning processes into products.', tone: 'pink' },
]

export function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <StepHeader
          id="about-title"
          step="01"
          kind="Trigger"
          label="When someone wants to know who I am"
          icon={Zap}
          title={
            <>
              A developer who understands <span className="grad-text">the problem</span> before the platform.
            </>
          }
        />

        <div className="about__grid">
          <Reveal className="about__photo">
            <PhotoFrame />
          </Reveal>
          <div>
            <ScrollStatement />
          </div>
        </div>

        <Reveal className="pillars" stagger={0.1} as="ul">
          {PILLARS.map((p, i) => {
            const Icon = p.icon
            return (
              <RevealItem key={p.title} className="pillar" as="li">
                <span className="pillar__num mono">0{i + 1}</span>
                <span className="pillar__icon" data-tone={p.tone}>
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </RevealItem>
            )
          })}
        </Reveal>

        <Reveal className="stats" stagger={0.08} as="ul">
          <RevealItem as="li" className="stat">
            <strong>
              <Counter to={new Date().getFullYear() - 2016} suffix="+" />
            </strong>
            <span>years building in public on GitHub</span>
          </RevealItem>
          <RevealItem as="li" className="stat">
            <strong>
              <Counter to={59} />
            </strong>
            <span>public repositories</span>
          </RevealItem>
          <RevealItem as="li" className="stat">
            <strong>MSc</strong>
            <span>in Data Science</span>
          </RevealItem>
          <RevealItem as="li" className="stat">
            <strong>
              <Counter to={skills.length} />
            </strong>
            <span>tools in my working ecosystem</span>
          </RevealItem>
        </Reveal>
      </div>
    </section>
  )
}
