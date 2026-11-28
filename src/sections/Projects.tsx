import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight, Boxes, Check } from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { projects, statusMeta, type Project, type ProjectCategory } from '../data/projects'
import { StepHeader } from '../components/StepHeader'
import { TiltCard } from '../components/TiltCard'
import { ProjectCover } from '../components/ProjectCover'
import { ProjectDrawer } from '../components/ProjectDrawer'
import { GitHubIcon } from '../components/BrandIcons'
import './Projects.css'

type Filter = 'All' | ProjectCategory
const FILTERS: Filter[] = ['All', 'Power Platform', 'Full-stack', 'Data & AI', 'Frontend']
const HASH = '#project-'

/** Let any component open a case study: window.dispatchEvent(new CustomEvent('open-project', { detail: slug })) */
export const openProject = (slug: string) => window.dispatchEvent(new CustomEvent('open-project', { detail: slug }))

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const meta = statusMeta[project.status]
  return (
    <TiltCard className={`pcard${project.featured ? ' pcard--featured' : ''}`} max={project.featured ? 4 : 7}>
      <ProjectCover project={project} />
      <div className="pcard__body">
        <div className="pcard__meta">
          <span className="status" data-tone={meta.tone} title={meta.description}>
            {meta.label}
          </span>
          <span className="pcard__year mono">{project.year}</span>
        </div>
        <h3 className="pcard__title">
          <button className="pcard__open" onClick={onOpen} aria-haspopup="dialog">
            {project.title}
          </button>
        </h3>
        <p className="pcard__tagline">{project.tagline}</p>
        {project.featured && <p className="pcard__problem">{project.problem}</p>}
        {project.featured && project.features && (
          <ul className="pcard__features">
            {project.features.slice(0, 4).map((f) => (
              <li key={f}>
                <Check size={15} aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        )}
        <ul className="pcard__tech" aria-label="Technologies">
          {project.tech.slice(0, project.featured ? 6 : 3).map((t) => (
            <li key={t} className="chip">
              {t}
            </li>
          ))}
          {project.tech.length > (project.featured ? 6 : 3) && <li className="chip">+{project.tech.length - (project.featured ? 6 : 3)}</li>}
        </ul>
        <div className="pcard__foot">
          <span className="pcard__cta" aria-hidden="true">
            Read case study <ArrowUpRight size={16} />
          </span>
          {project.github && (
            <a className="pcard__gh" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} on GitHub (opens in a new tab)`}>
              <GitHubIcon size={17} />
            </a>
          )}
        </div>
      </div>
    </TiltCard>
  )
}

export function Projects() {
  const reduce = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('All')
  const [openSlug, setOpenSlug] = useState<string | null>(null)

  const visible = useMemo(() => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)), [filter])
  const counts = useMemo(() => {
    const c: Record<string, number> = { All: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1))
    return c
  }, [])

  const open = useCallback((slug: string) => {
    setOpenSlug(slug)
    history.replaceState(null, '', `${HASH}${slug}`)
  }, [])
  const close = useCallback(() => {
    setOpenSlug(null)
    history.replaceState(null, '', '#projects')
  }, [])

  // Deep links (#project-slug) and cross-section requests.
  useEffect(() => {
    const fromHash = () => {
      const h = decodeURIComponent(location.hash)
      if (h.startsWith(HASH)) {
        const slug = h.slice(HASH.length)
        if (projects.some((p) => p.slug === slug)) setOpenSlug(slug)
      }
    }
    fromHash()
    const onOpen = (e: Event) => open((e as CustomEvent<string>).detail)
    window.addEventListener('hashchange', fromHash)
    window.addEventListener('open-project', onOpen)
    return () => {
      window.removeEventListener('hashchange', fromHash)
      window.removeEventListener('open-project', onOpen)
    }
  }, [open])

  const current = projects.find((p) => p.slug === openSlug) ?? null
  const navigate = (dir: 1 | -1) => {
    if (!current) return
    const list = visible.some((p) => p.slug === current.slug) ? visible : projects
    const i = list.findIndex((p) => p.slug === current.slug)
    open(list[(i + dir + list.length) % list.length].slug)
  }

  return (
    <section id="projects" className="section projects" aria-labelledby="projects-title">
      <div className="container">
        <div className="projects__head">
          <StepHeader
            id="projects-title"
            step="02"
            kind="Actions"
            label="Things I've designed, built and shipped"
            icon={Boxes}
            title={
              <>
                Projects that turn <span className="grad-text">problems into products.</span>
              </>
            }
            lede="Real repositories, honestly labelled. Every card says whether it's completed, in progress, a learning build or still planned. Open any card for the full case study."
          />
        </div>

        <LayoutGroup>
          <div className="filters" role="toolbar" aria-label="Filter projects by category">
            {FILTERS.filter((f) => counts[f]).map((f) => (
              <button key={f} className="filter" aria-pressed={filter === f} onClick={() => setFilter(f)}>
                {filter === f && <motion.span layoutId="filter-pill" className="filter__pill" transition={{ type: 'spring', stiffness: 420, damping: 34 }} />}
                <span className="filter__label">{f}</span>
                <span className="filter__count mono">{counts[f]}</span>
              </button>
            ))}
          </div>

          <p className="visually-hidden" aria-live="polite">
            Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
            {filter !== 'All' ? ` in ${filter}` : ''}
          </p>

          <motion.ul layout={!reduce} className="pgrid" data-anim>
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((p, i) => (
                <motion.li
                  key={p.slug}
                  layout={!reduce}
                  className={p.featured ? 'pgrid__featured' : undefined}
                  initial={reduce ? false : { opacity: 0, y: 40, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '0px 0px -8% 0px' }}
                  exit={reduce ? undefined : { opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.7, delay: reduce ? 0 : (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProjectCard project={p} onOpen={() => open(p.slug)} />
                </motion.li>
              ))}
              <motion.li key="more" layout={!reduce} className="pgrid__more">
                <a className="more-card" href="https://github.com/oluwadamilola?tab=repositories" target="_blank" rel="noreferrer">
                  <GitHubIcon size={28} />
                  <span className="more-card__title">More experiments on GitHub</span>
                  <span className="more-card__sub">Notebooks, course builds and early prototypes</span>
                  <span className="more-card__cta">
                    Browse repositories <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </a>
              </motion.li>
            </AnimatePresence>
          </motion.ul>
        </LayoutGroup>
      </div>

      <ProjectDrawer project={current} onClose={close} onNavigate={navigate} />
    </section>
  )
}
