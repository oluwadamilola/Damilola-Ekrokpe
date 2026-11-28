import { motion, useMotionTemplate, useMotionValue, useReducedMotion, useSpring, useTransform } from 'motion/react'
import type { ReactNode, PointerEvent } from 'react'
import { useFinePointer } from '../hooks/useMedia'

/** Subtle 3D tilt + spotlight that follows the pointer. */
export function TiltCard({ children, className, max = 7 }: { children: ReactNode; className?: string; max?: number }) {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 180, damping: 18 })
  const sy = useSpring(py, { stiffness: 180, damping: 18 })
  const rotateX = useTransform(sy, [0, 1], [max, -max])
  const rotateY = useTransform(sx, [0, 1], [-max, max])
  const gx = useTransform(px, (v) => `${v * 100}%`)
  const gy = useTransform(py, (v) => `${v * 100}%`)
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${gx} ${gy}, rgba(157,92,255,0.16), transparent 60%)`
  const active = fine && !reduce

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!active) return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const reset = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.div
      className={className}
      onPointerMove={onMove}
      onPointerLeave={reset}
      style={active ? { rotateX, rotateY, transformPerspective: 900 } : undefined}
    >
      {active && <motion.span aria-hidden="true" className="tilt-spotlight" style={{ background: spotlight }} />}
      {children}
    </motion.div>
  )
}
