import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react'
import { useEffect } from 'react'
import { useFinePointer } from '../hooks/useMedia'

/** A soft light that trails the cursor on desktop. Purely decorative. */
export function CursorGlow() {
  const fine = useFinePointer()
  const reduce = useReducedMotion()
  const x = useMotionValue(-500)
  const y = useMotionValue(-500)
  const sx = useSpring(x, { stiffness: 120, damping: 22, mass: 0.6 })
  const sy = useSpring(y, { stiffness: 120, damping: 22, mass: 0.6 })

  useEffect(() => {
    if (!fine || reduce) return
    const move = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [fine, reduce, x, y])

  if (!fine || reduce) return null
  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: 0,
        top: 0,
        x: sx,
        y: sy,
        width: 520,
        height: 520,
        marginLeft: -260,
        marginTop: -260,
        borderRadius: '50%',
        pointerEvents: 'none',
        zIndex: 1,
        background: 'radial-gradient(circle, rgba(157,92,255,0.11) 0%, rgba(255,61,154,0.05) 35%, transparent 65%)',
      }}
    />
  )
}
