import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { ArrowLeft, ArrowRight, Check, ExternalLink, Lightbulb, Mountain, UserRound, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { statusMeta, type Project } from '../data/projects'
import { GitHubIcon } from './BrandIcons'
import { ProjectCover } from './ProjectCover'
import './ProjectDrawer.css'

interface Props {
  project: Project | null
  onClose: () => void
  onNavigate: (dir: 1 | -1) => void
}

/** Accessible case-study panel: focus-trapped, Escape to close, arrow keys to page. */
export function ProjectDrawer({ project, onClose, onNavigate }: Props) {
  const reduce = useReducedMotion()
  const panelRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  // Latest callbacks, so the key handler (bound once per open) never goes stale.
  const cb = useRef({ onClose, onNavigate })
  cb.current = { onClose, onNavigate }
  const isOpen = !!project

  useEffect(() => {
    if (!isOpen) return
    const prevFocus = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') cb.current.onClose()
      if (e.key === 'ArrowRight') cb.current.onNavigate(1)
      if (e.key === 'ArrowLeft') cb.current.onNavigate(-1)
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      prevFocus?.focus?.()
    }
  }, [isOpen])

  // Focus the panel and reset scroll when the project changes.
  useEffect(() => {
    if (!project) return
    scrollRef.current?.scrollTo({ top: 0 })
    panelRef.current?.focus()
  }, [project])

  return (
    <AnimatePresence>
      {project && (
        <motion.div className="drawer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduce ? 0 : 0.3 }}>
          <div className="drawer__scrim" onClick={onClose} aria-hidden="true" />
          <motion.div
            ref={panelRef}
            className="drawer__panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            tabIndex={-1}
            initial={reduce ? { opacity: 0 } : { x: '100%' }}
            animate={reduce ? { opacity: 1 } : { x: 0 }}
            exit={reduce ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="drawer__top">
              <span className="mono drawer__crumb">case-study / {project.slug}</span>
              <button className="drawer__close" onClick={onClose} aria-label="Close case study">
                <X size={20} />
              </button>
            </div>

            <div className="drawer__scroll" ref={scrollRef}>
              <AnimatePresence mode="wait">
                <motion.article
                  key={project.slug}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="cs"
                >
                  <ProjectCover project={project} size="hero" />

                  <div className="cs__meta">
                    <span className="status" data-tone={statusMeta[project.status].tone} title={statusMeta[project.status].description}>
                      {statusMeta[project.status].label}
                    </span>
                    <span className="chip">{project.category}</span>
                    <span className="chip">{project.year}</span>
                  </div>

                  <h2 id="drawer-title" className="cs__title display">
                    {project.title}
                  </h2>
                  <p className="cs__tagline">{project.tagline}</p>

                  <div className="cs__links">
                    {project.github && (
                      <a className="btn btn--ghost cs__btn" href={project.github} target="_blank" rel="noreferrer">
                        <GitHubIcon size={17} /> View code
                      </a>
                    )}
                    {project.demo && (
                      <a className="btn btn--primary cs__btn" href={project.demo} target="_blank" rel="noreferrer">
                        Live demo <ExternalLink size={16} />
                      </a>
                    )}
                  </div>

                  <div className="cs__ps">
                    <div className="cs__card cs__card--problem">
                      <span className="mono cs__label">The problem</span>
                      <p>{project.problem}</p>
                    </div>
                    <span className="cs__arrow" aria-hidden="true">
                      <ArrowRight size={18} />
                    </span>
                    <div className="cs__card cs__card--solution">
                      <span className="mono cs__label">The solution</span>
                      <p>{project.solution}</p>
                    </div>
                  </div>

                  {project.features && (
                    <section className="cs__block">
                      <h3>Key features</h3>
                      <ul className="cs__features">
                        {project.features.map((f) => (
                          <li key={f}>
                            <Check size={16} aria-hidden="true" />
                            {f}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}

                  <section className="cs__block">
                    <h3>Built with</h3>
                    <ul className="cs__tech">
                      {project.tech.map((t) => (
                        <li key={t} className="chip">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </section>

                  {(project.role || project.challenges || project.lessons) && (
                    <div className="cs__trio">
                      {project.role && (
                        <section className="cs__mini">
                          <UserRound size={18} aria-hidden="true" />
                          <h3>My role</h3>
                          <p>{project.role}</p>
                        </section>
                      )}
                      {project.challenges && (
                        <section className="cs__mini">
                          <Mountain size={18} aria-hidden="true" />
                          <h3>Challenges</h3>
                          <ul>
                            {project.challenges.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </section>
                      )}
                      {project.lessons && (
                        <section className="cs__mini">
                          <Lightbulb size={18} aria-hidden="true" />
                          <h3>Lessons learned</h3>
                          <ul>
                            {project.lessons.map((c) => (
                              <li key={c}>{c}</li>
                            ))}
                          </ul>
                        </section>
                      )}
                    </div>
                  )}

                  {project.status !== 'completed' && (
                    <p className="cs__note">
                      <span className="status" data-tone={statusMeta[project.status].tone}>
                        {statusMeta[project.status].label}
                      </span>
                      {project.status === 'planned'
                        ? "This project is scoped but not built yet. It's here to show where I'm heading, not to claim finished work."
                        : project.status === 'learning'
                          ? 'Built while learning. Included to show how my skills developed.'
                          : 'Active build. Details will grow as the project does.'}
                    </p>
                  )}
                </motion.article>
              </AnimatePresence>
            </div>

            <nav className="drawer__foot" aria-label="Case study navigation">
              <button className="drawer__nav" onClick={() => onNavigate(-1)}>
                <ArrowLeft size={16} /> Previous
              </button>
              <span className="mono drawer__hint" aria-hidden="true">
                ← → to browse · esc to close
              </span>
              <button className="drawer__nav" onClick={() => onNavigate(1)}>
                Next <ArrowRight size={16} />
              </button>
            </nav>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
