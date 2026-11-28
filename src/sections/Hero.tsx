import { AnimatePresence, motion, useInView, useMotionValue, useReducedMotion, useSpring, useTransform, type MotionValue } from 'motion/react'
import { ArrowDown, ArrowRight, AppWindow, BarChart3, BrainCircuit, Cloud, Database, Sparkles, Workflow, MessageSquare, FileInput, GitFork, CheckCircle2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useEffect, useRef, useState, type PointerEvent } from 'react'
import { site } from '../data/site'
import { Magnetic } from '../components/Magnetic'
import { ParticleField } from '../components/ParticleField'
import './Hero.css'

const CHORES = ['repetitive work', 'manual data entry', 'approval chasing', 'copy-paste tasks', 'spreadsheet juggling']
const EASE = [0.16, 1, 0.3, 1] as const

/* ── Animated headline ─────────────────────────────────────────── */
function Headline() {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  useEffect(() => {
    if (reduce) return
    const t = setInterval(() => setI((n) => (n + 1) % CHORES.length), 3200)
    return () => clearInterval(t)
  }, [reduce])

  const line = (delay: number) => ({
    initial: reduce ? false : { y: '110%' },
    animate: { y: '0%' },
    transition: { duration: 1, ease: EASE, delay },
  })

  return (
    <h1 className="hero__title display" id="hero-title">
      <span className="visually-hidden">
        {site.headline.lead} {site.headline.struck} {site.headline.into} {site.headline.result}
      </span>
      <span aria-hidden="true">
        <span className="hero__line">
          <motion.span {...line(0.15)}>{site.headline.lead}</motion.span>
        </span>
        <span className="hero__line hero__line--struck">
          <motion.span {...line(0.25)} className="hero__chore-wrap">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={CHORES[i]}
                className="hero__chore"
                initial={{ opacity: 0, y: 18, filter: 'blur(8px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, y: -18, filter: 'blur(8px)' }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                {CHORES[i]}
                <svg className="hero__strike" viewBox="0 0 300 20" preserveAspectRatio="none">
                  <path
                    d="M2 12 C 60 6, 140 16, 200 9 S 280 10, 298 8"
                    pathLength={1}
                    style={{ animationDelay: `${i === 0 ? 1.3 : 0.55}s` }}
                  />
                </svg>
              </motion.span>
            </AnimatePresence>
          </motion.span>
        </span>
        <span className="hero__line">
          <motion.span {...line(0.35)}>
            {site.headline.into} <em className="grad-text">intelligent</em>
          </motion.span>
        </span>
        <span className="hero__line">
          <motion.span {...line(0.45)} className="grad-text">
            solutions.
          </motion.span>
        </span>
      </span>
    </h1>
  )
}

/* ── Example automation flow (decorative, looping) ─────────────── */
type NodeDef = { id: string; x: number; y: number; w: number; icon: LucideIcon; kind: string; label: string; tone: string }
const NODES: NodeDef[] = [
  { id: 'trigger', x: 50, y: 11, w: 64, icon: FileInput, kind: 'Trigger', label: 'Service request submitted', tone: 'blue' },
  { id: 'ai', x: 50, y: 37, w: 64, icon: BrainCircuit, kind: 'AI Builder', label: 'Classify & extract details', tone: 'purple' },
  { id: 'cond', x: 50, y: 63, w: 52, icon: GitFork, kind: 'Condition', label: 'Is it urgent?', tone: 'amber' },
  { id: 'yes', x: 26, y: 89, w: 44, icon: MessageSquare, kind: 'Teams', label: 'Alert on-call', tone: 'pink' },
  { id: 'no', x: 74, y: 89, w: 44, icon: Database, kind: 'Dataverse', label: 'Queue & log', tone: 'mint' },
]
// connectors in a 100 × 120 viewBox (y scaled by 1.2)
const WIRES = [
  { id: 'w1', d: 'M50 19 L50 38', from: 0 },
  { id: 'w2', d: 'M50 50 L50 69', from: 1 },
  { id: 'w3', d: 'M50 81 C50 92, 26 88, 26 99', from: 2, branch: 'yes' },
  { id: 'w4', d: 'M50 81 C50 92, 74 88, 74 99', from: 2, branch: 'no' },
]

function FlowCanvas() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '80px 0px' })
  const [tick, setTick] = useState(reduce ? 4 : 0)
  useEffect(() => {
    if (reduce || !inView) return
    const t = setInterval(() => setTick((n) => n + 1), 850)
    return () => clearInterval(t)
  }, [reduce, inView])

  const stage = reduce ? 4 : tick % 6 // 0..3 = running steps, 4..5 = succeeded hold
  const branch = reduce ? 'yes' : Math.floor(tick / 6) % 2 === 0 ? 'yes' : 'no'
  const run = Math.floor(tick / 6) + 1

  const nodeState = (idx: number, id: string) => {
    if (idx >= 3) {
      if (id !== branch) return 'idle'
      return stage >= 3 ? (stage === 3 ? 'active' : 'done') : 'idle'
    }
    return stage > idx ? 'done' : stage === idx ? 'active' : 'idle'
  }

  return (
    <div ref={ref} className="flow" role="img" aria-label="Example automation: a service request is classified by AI, checked for urgency, then either sent to the on-call team in Teams or queued in Dataverse.">
      <div className="flow__bar">
        <span className="flow__dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <span className="mono flow__name">example-flow · service-request</span>
        <span className="flow__run mono" data-done={stage >= 4}>
          {stage >= 4 ? (
            <>
              <CheckCircle2 size={13} /> Succeeded
            </>
          ) : (
            <>Run #{run}</>
          )}
        </span>
      </div>
      <div className="flow__stage">
        <svg className="flow__wires" viewBox="0 0 100 120" preserveAspectRatio="none" aria-hidden="true">
          {WIRES.map((w) => {
            const on = w.branch ? w.branch === branch && stage >= 3 : stage > w.from
            const dim = w.branch && w.branch !== branch
            return (
              <g key={w.id} data-on={on} data-dim={dim}>
                <path className="wire-base" d={w.d} vectorEffect="non-scaling-stroke" />
                <path className="wire-flow" d={w.d} vectorEffect="non-scaling-stroke" />
              </g>
            )
          })}
        </svg>
        {NODES.map((n, idx) => {
          const Icon = n.icon
          return (
            <div
              key={n.id}
              className="flow-node"
              data-state={nodeState(idx, n.id)}
              data-tone={n.tone}
              style={{ left: `${n.x}%`, top: `${n.y}%`, width: `${n.w}%` }}
            >
              <span className="flow-node__icon">
                <Icon size={15} strokeWidth={2.2} />
              </span>
              <span className="flow-node__text">
                <span className="flow-node__kind mono">{n.kind}</span>
                <span className="flow-node__label">{n.label}</span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/* ── Floating tech tiles with pointer parallax ─────────────────── */
const FLOATERS: { icon: LucideIcon; label: string; x: string; y: string; depth: number; hue: string; delay: number }[] = [
  { icon: AppWindow, label: 'Power Apps', x: '-6%', y: '8%', depth: 28, hue: '#c14fd4', delay: 0 },
  { icon: Workflow, label: 'Power Automate', x: '93%', y: '-9%', depth: 18, hue: '#3d8bff', delay: 1.2 },
  { icon: BarChart3, label: 'Power BI', x: '96%', y: '52%', depth: 34, hue: '#f2c94c', delay: 0.6 },
  { icon: Sparkles, label: 'Copilot', x: '-9%', y: '60%', depth: 22, hue: '#ff3d9a', delay: 1.8 },
  { icon: Cloud, label: 'Azure', x: '80%', y: '96%', depth: 14, hue: '#4da3ff', delay: 2.4 },
]

function Floater({ f, mx, my }: { f: (typeof FLOATERS)[number]; mx: MotionValue<number>; my: MotionValue<number> }) {
  const x = useTransform(mx, (v) => v * f.depth)
  const y = useTransform(my, (v) => v * f.depth)
  const Icon = f.icon
  return (
    <motion.span className="floater" style={{ left: f.x, top: f.y, x, y, ['--hue' as string]: f.hue }} aria-hidden="true">
      <span className="floater__tile" style={{ animationDelay: `${f.delay}s` }}>
        <Icon size={20} strokeWidth={2} />
      </span>
      <span className="floater__label mono">{f.label}</span>
    </motion.span>
  )
}

export function Hero() {
  const reduce = useReducedMotion()
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 60, damping: 18 })
  const my = useSpring(rawY, { stiffness: 60, damping: 18 })

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduce || e.pointerType !== 'mouse') return
    rawX.set(e.clientX / window.innerWidth - 0.5)
    rawY.set(e.clientY / window.innerHeight - 0.5)
  }

  return (
    <section id="home" className="hero" aria-labelledby="hero-title" onPointerMove={onMove} data-anim>
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--a" />
        <span className="orb orb--b" />
        <span className="orb orb--c" />
        <span className="hero__grid" />
        <ParticleField className="hero__particles" />
      </div>

      <div className="hero__inner container">
        <div className="hero__copy">
          <motion.p
            className="hero__eyebrow"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span className="hero__avail">
              <span className="hero__pulse" aria-hidden="true" />
              {site.availability}
            </span>
          </motion.p>

          <motion.p
            className="hero__name"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            <strong>{site.name}</strong>
            <span className="hero__roles mono">
              {site.roles.map((r, i) => (
                <span key={r}>
                  {i > 0 && <i aria-hidden="true">/</i>}
                  {r}
                </span>
              ))}
            </span>
          </motion.p>

          <Headline />

          <motion.p
            className="hero__intro lede"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.65, ease: EASE }}
          >
            {site.intro}
          </motion.p>

          <motion.div
            className="hero__ctas"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8, ease: EASE }}
          >
            <Magnetic>
              <a href="#projects" className="btn btn--primary">
                Explore my projects <ArrowRight size={18} aria-hidden="true" />
              </a>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href="#contact" className="btn btn--ghost">
                Connect with me
              </a>
            </Magnetic>
          </motion.div>
        </div>

        <motion.div
          className="hero__visual"
          data-anim
          initial={reduce ? false : { opacity: 0, scale: 0.94, rotateX: 12 }}
          animate={{ opacity: 1, scale: 1, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
        >
          {FLOATERS.map((f) => (
            <Floater key={f.label} f={f} mx={mx} my={my} />
          ))}
          <FlowCanvas />
        </motion.div>
      </div>

      <a href="#about" className="hero__scroll" aria-label="Scroll to About section">
        <span className="hero__mouse" aria-hidden="true">
          <span />
        </span>
        <span className="mono">Scroll to run the flow</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </section>
  )
}
