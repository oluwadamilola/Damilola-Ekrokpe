import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useState } from 'react'
import './Loader.css'

const KEY = 'dami-intro-played'

function shouldPlay() {
  try {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
    return sessionStorage.getItem(KEY) !== '1'
  } catch {
    return false
  }
}

/**
 * A brief (~1.3s) intro styled as a flow run: trigger → action → succeeded.
 * Plays once per session; skipped entirely for reduced motion. The page renders
 * underneath, so it never blocks content.
 */
export function Loader() {
  const [show, setShow] = useState(shouldPlay)
  const [phase, setPhase] = useState(0)

  useEffect(() => {
    if (!show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* storage unavailable: fine */
    }
    const t = [setTimeout(() => setPhase(1), 380), setTimeout(() => setPhase(2), 820), setTimeout(() => setShow(false), 1350)]
    return () => t.forEach(clearTimeout)
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="loader"
          aria-hidden="true"
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
        >
          <div className="loader__flow">
            {['Trigger', 'Action', 'Succeeded'].map((label, i) => (
              <div key={label} className="loader__step" data-on={phase >= i}>
                <span className="loader__node" />
                <span className="mono">{label}</span>
                {i < 2 && <span className="loader__wire" data-on={phase > i} />}
              </div>
            ))}
          </div>
          <p className="loader__caption mono">
            Running flow <span className="grad-text">introduce-damilola</span>
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
