import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Cable } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { skills, skillStatusMeta, type Skill, type SkillStatus } from '../data/skills'
import { projects } from '../data/projects'
import { StepHeader } from '../components/StepHeader'
import { openProject } from './Projects'
import './Skills.css'

const STATUS_TONE: Record<SkillStatus, string> = { using: 'success', shipped: 'running', learning: 'learning' }

function layout(list: Skill[]) {
  const ms = list.filter((s) => s.group === 'microsoft')
  const eng = list.filter((s) => s.group === 'engineering')
  const pos = new Map<string, { x: number; y: number }>()
  ms.forEach((s, i) => {
    const a = (i / ms.length) * Math.PI * 2 - Math.PI / 2
    pos.set(s.id, { x: 50 + Math.cos(a) * 43, y: 50 + Math.sin(a) * 43 })
  })
  eng.forEach((s, i) => {
    const a = (i / eng.length) * Math.PI * 2 - Math.PI / 2 + Math.PI / eng.length
    pos.set(s.id, { x: 50 + Math.cos(a) * 24, y: 50 + Math.sin(a) * 24 })
  })
  return pos
}

export function Skills() {
  const reduce = useReducedMotion()
  const [selected, setSelected] = useState<string>('power-automate')
  const [filter, setFilter] = useState<SkillStatus | 'all'>('all')
  const pos = useMemo(() => layout(skills), [])
  const panelRef = useRef<HTMLDivElement>(null)

  const choose = (id: string) => {
    setSelected(id)
    // On stacked layouts the detail panel sits below the grid, so bring it into view.
    const panel = panelRef.current
    if (panel && window.matchMedia('(max-width: 920px)').matches) {
      const r = panel.getBoundingClientRect()
      if (r.top > window.innerHeight - 120 || r.bottom < 0) panel.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' })
    }
  }
  const sel = skills.find((s) => s.id === selected)!

  const related = useMemo(() => {
    const set = new Set(sel.projects ?? [])
    return new Set(skills.filter((s) => s.id !== sel.id && s.projects?.some((p) => set.has(p))).map((s) => s.id))
  }, [sel])

  const linked = (sel.projects ?? []).map((slug) => projects.find((p) => p.slug === slug)).filter(Boolean) as typeof projects

  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <StepHeader
          id="skills-title"
          step="03"
          kind="Connectors"
          label="The tools I plug together"
          icon={Cable}
          title={
            <>
              My <span className="grad-text">ecosystem</span>, honestly mapped.
            </>
          }
          lede="Microsoft's Power Platform and my engineering core, wired together. Select any tool to see how I use it, how far along I am, and which projects it connects to."
        />

        <div className="legend" role="group" aria-label="Filter by status">
          {(['all', 'using', 'shipped', 'learning'] as const).map((f) => (
            <button key={f} className="legend__btn" aria-pressed={filter === f} onClick={() => setFilter(f)} data-tone={f === 'all' ? undefined : STATUS_TONE[f]}>
              {f !== 'all' && <span className="legend__dot" aria-hidden="true" />}
              {f === 'all' ? 'Everything' : skillStatusMeta[f].label}
            </button>
          ))}
        </div>

        <div className="eco">
          <div className="orbit" data-anim>
            <svg className="orbit__lines" viewBox="0 0 100 100" aria-hidden="true">
              <circle cx="50" cy="50" r="43" className="orbit__ring" />
              <circle cx="50" cy="50" r="24" className="orbit__ring orbit__ring--inner" />
              {skills.map((s) => {
                const p = pos.get(s.id)!
                const on = s.id === selected
                return (
                  <line
                    key={s.id}
                    x1="50"
                    y1="50"
                    x2={p.x}
                    y2={p.y}
                    className="orbit__line"
                    data-on={on}
                    data-related={related.has(s.id)}
                  />
                )
              })}
            </svg>

            <div className="orbit__hub" aria-hidden="true">
              <span className="orbit__hub-core">D</span>
            </div>

            <ul className="orbit__nodes">
              {skills.map((s, i) => {
                const p = pos.get(s.id)!
                const Icon = s.icon
                const dim = filter !== 'all' && s.status !== filter
                return (
                  <li
                    key={s.id}
                    className="onode"
                    data-group={s.group}
                    style={{ ['--x' as string]: `${p.x}%`, ['--y' as string]: `${p.y}%`, ['--hue' as string]: s.hue, ['--d' as string]: `${(i % 5) * 0.6}s` }}
                  >
                    <button
                      className="onode__btn"
                      aria-pressed={selected === s.id}
                      data-related={related.has(s.id)}
                      data-dim={dim}
                      onClick={() => choose(s.id)}
                    >
                      <span className="onode__tile">
                        <Icon size={20} strokeWidth={2} aria-hidden="true" />
                        <span className="onode__status" data-tone={STATUS_TONE[s.status]} aria-hidden="true" />
                      </span>
                      <span className="onode__name">{s.name}</span>
                      <span className="visually-hidden">, {skillStatusMeta[s.status].label}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="eco__panel" aria-live="polite" ref={panelRef}>
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={sel.id}
                initial={reduce ? false : { opacity: 0, y: 14, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={reduce ? undefined : { opacity: 0, y: -10, filter: 'blur(6px)' }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="detail"
                style={{ ['--hue' as string]: sel.hue }}
              >
                <div className="detail__top">
                  <span className="detail__icon">
                    <sel.icon size={26} strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="mono detail__group">{sel.group === 'microsoft' ? 'Microsoft ecosystem' : 'Engineering core'}</span>
                    <h3 className="detail__name">{sel.name}</h3>
                  </div>
                </div>
                <span className="status" data-tone={STATUS_TONE[sel.status]}>
                  {skillStatusMeta[sel.status].label}
                </span>
                <p className="detail__blurb">{sel.blurb}</p>

                {linked.length > 0 ? (
                  <div className="detail__links">
                    <span className="mono detail__label">Connected projects</span>
                    <ul>
                      {linked.map((p) => (
                        <li key={p.slug}>
                          <button onClick={() => openProject(p.slug)} className="detail__project" aria-haspopup="dialog">
                            <span>{p.title}</span>
                            <ArrowUpRight size={16} aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <p className="detail__none mono">No public project yet. It's on the build list.</p>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
