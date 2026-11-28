import { motion, useReducedMotion } from 'motion/react'
import type { LucideIcon } from 'lucide-react'
import type { ReactNode } from 'react'
import './StepHeader.css'

interface Props {
  step: string
  kind: string
  label: string
  icon: LucideIcon
  title: ReactNode
  lede?: ReactNode
  id: string
  align?: 'left' | 'center'
}

/**
 * Every section opens like an action card in a flow:
 * a connector draws down into a step chip, then the heading reveals.
 */
export function StepHeader({ step, kind, label, icon: Icon, title, lede, id, align = 'left' }: Props) {
  const reduce = useReducedMotion()
  const view = { once: true, margin: '0px 0px -15% 0px' }
  return (
    <header className={`step-header step-header--${align}`}>
      <motion.span
        className="step-connector"
        aria-hidden="true"
        initial={reduce ? false : { scaleY: 0 }}
        whileInView={{ scaleY: 1 }}
        viewport={view}
        transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.div
        className="step-chip"
        initial={reduce ? false : { opacity: 0, y: 10, scale: 0.94 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={view}
        transition={{ duration: 0.6, delay: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="step-chip__icon">
          <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
        </span>
        <span className="step-chip__kind mono">
          {step} · {kind}
        </span>
        <span className="step-chip__label">{label}</span>
      </motion.div>
      <motion.h2
        id={id}
        className="display step-title"
        initial={reduce ? false : { opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        transition={{ duration: 0.9, delay: reduce ? 0 : 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        {title}
      </motion.h2>
      {lede && (
        <motion.p
          className="lede step-lede"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={view}
          transition={{ duration: 0.9, delay: reduce ? 0 : 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          {lede}
        </motion.p>
      )}
    </header>
  )
}
