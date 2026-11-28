import { motion, useReducedMotion, type Variants } from 'motion/react'
import type { ReactNode, ElementType } from 'react'

const EASE = [0.16, 1, 0.3, 1] as const

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 28, filter: 'blur(6px)' },
  show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.8, ease: EASE } },
}

export const stagger = (s = 0.08, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: s, delayChildren: delay } },
})

interface RevealProps {
  children: ReactNode
  className?: string
  delay?: number
  as?: 'div' | 'section' | 'li' | 'ul' | 'p' | 'span' | 'header' | 'article'
  stagger?: number
}

/** Scroll-triggered reveal. Children using `variants={fadeUp}` cascade when `stagger` is set. */
export function Reveal({ children, className, delay = 0, as = 'div', stagger: s }: RevealProps) {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  if (reduce) {
    const Plain = as as ElementType
    return <Plain className={className}>{children}</Plain>
  }
  return (
    <Comp
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      variants={s ? stagger(s, delay) : { ...fadeUp, show: { ...(fadeUp.show as object), transition: { duration: 0.8, ease: EASE, delay } } }}
    >
      {children}
    </Comp>
  )
}

/** A child that participates in a parent Reveal's stagger. */
export function RevealItem({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: RevealProps['as'] }) {
  const reduce = useReducedMotion()
  const Comp = motion[as] as typeof motion.div
  if (reduce) {
    const Plain = as as ElementType
    return <Plain className={className}>{children}</Plain>
  }
  return (
    <Comp className={className} variants={fadeUp}>
      {children}
    </Comp>
  )
}
