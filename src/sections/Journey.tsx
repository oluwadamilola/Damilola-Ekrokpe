import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { CheckCircle2, Clock3, ExternalLink, History, Loader2, FlaskConical } from 'lucide-react'
import { useRef } from 'react'
import { experiments, journey, type RunStatus } from '../data/journey'
import { StepHeader } from '../components/StepHeader'
import { Reveal, RevealItem } from '../components/Reveal'
import './Journey.css'

const STATUS: Record<RunStatus, { label: string; tone: string; icon: typeof CheckCircle2 }> = {
  succeeded: { label: 'Succeeded', tone: 'success', icon: CheckCircle2 },
  running: { label: 'Running', tone: 'running', icon: Loader2 },
  queued: { label: 'Queued', tone: 'queued', icon: Clock3 },
}
const KIND: Record<string, string> = { education: 'Education', work: 'Work', build: 'Build', learning: 'Learning', milestone: 'Milestone' }

export function Journey() {
  const reduce = useReducedMotion()
  const listRef = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 0.75', 'end 0.6'] })
  const line = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })
  const counts = journey.reduce<Record<RunStatus, number>>((a, r) => ({ ...a, [r.status]: a[r.status] + 1 }), { succeeded: 0, running: 0, queued: 0 })

  return (
    <section id="journey" className="section journey" aria-labelledby="journey-title">
      <div className="container journey__grid">
        <div className="journey__aside">
          <StepHeader
            id="journey-title"
            step="04"
            kind="Run history"
            label="How I got here, and what's running now"
            icon={History}
            title={
              <>
                Always <span className="grad-text">learning</span>, always building.
              </>
            }
            lede="My path as a run log: what's done, what's running right now, and what's queued next."
          />

          <ul className="runsum" aria-label="Run summary">
            {(Object.keys(STATUS) as RunStatus[]).map((s) => (
              <li key={s} data-tone={STATUS[s].tone}>
                <strong>{counts[s]}</strong>
                <span className="mono">{STATUS[s].label}</span>
              </li>
            ))}
          </ul>

          <Reveal className="lab" stagger={0.08}>
            <RevealItem className="lab__head">
              <FlaskConical size={16} aria-hidden="true" />
              <span className="mono">Currently in the lab</span>
            </RevealItem>
            {experiments.map((e) => (
              <RevealItem key={e.title} className="lab__item">
                <strong>{e.title}</strong>
                <span>{e.note}</span>
              </RevealItem>
            ))}
          </Reveal>
        </div>

        <div className="runs-wrap" data-anim>
          <div className="runs__track" aria-hidden="true">
            <motion.span className="runs__fill" style={reduce ? { scaleY: 1 } : { scaleY: line }} />
          </div>
          <ol className="runs" ref={listRef}>
            {journey.map((r, i) => {
              const st = STATUS[r.status]
              const Icon = st.icon
              return (
                <motion.li
                  key={r.id}
                  className="run"
                  data-status={r.status}
                  initial={reduce ? false : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '0px 0px -10% 0px' }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: reduce ? 0 : 0.05 }}
                >
                  <span className="run__node" data-tone={st.tone} aria-hidden="true">
                    <Icon size={16} strokeWidth={2.4} />
                  </span>
                  <div className="run__card">
                    <div className="run__meta">
                      <span className="status" data-tone={st.tone}>
                        {st.label}
                      </span>
                      <span className="chip">{KIND[r.kind]}</span>
                      {r.when && <span className="run__when mono">{r.when}</span>}
                      <span className="run__id mono" aria-hidden="true">
                        #{String(i + 1).padStart(3, '0')}
                      </span>
                    </div>
                    <h3 className="run__title">
                      {r.link ? (
                        <a href={r.link} target="_blank" rel="noreferrer">
                          {r.title} <ExternalLink size={14} aria-label="(opens in a new tab)" />
                        </a>
                      ) : (
                        r.title
                      )}
                    </h3>
                    <p className="run__detail">{r.detail}</p>
                  </div>
                </motion.li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
