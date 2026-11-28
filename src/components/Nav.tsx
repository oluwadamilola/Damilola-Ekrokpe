import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'
import { GitHubIcon, LinkedInIcon } from './BrandIcons'
import './Nav.css'

export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
] as const

const IDS = SECTIONS.map((s) => s.id)

export function Nav() {
  const active = useActiveSection(IDS)
  const reduce = useReducedMotion()
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 26, restDelta: 0.001 })
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)
  const burgerRef = useRef<HTMLButtonElement>(null)

  useMotionValueEvent(scrollY, 'change', (y) => {
    const prev = scrollY.getPrevious() ?? 0
    setScrolled(y > 24)
    setHidden(!open && y > 640 && y > prev + 4)
    if (y < prev - 4) setHidden(false)
  })

  // Mobile menu: lock scroll, close on Escape, restore focus.
  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
      burgerRef.current?.focus()
    }
  }, [open])

  return (
    <>
      <motion.header
        className="nav"
        data-scrolled={scrolled}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={{ duration: reduce ? 0 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span className="nav__progress" style={{ scaleX: progress }} aria-hidden="true" />
        <div className="nav__inner container">
          <a href="#home" className="nav__brand" aria-label={`${site.name}, back to top`}>
            <span className="nav__mark" aria-hidden="true">
              <svg viewBox="0 0 32 32" width="30" height="30">
                <path d="M9 8h6c5 0 8 3.3 8 8s-3 8-8 8H9z" fill="none" stroke="url(#navg)" strokeWidth="3" strokeLinejoin="round" />
                <circle cx="23" cy="9" r="2.6" fill="#ff3d9a" />
                <defs>
                  <linearGradient id="navg" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0" stopColor="#9d5cff" />
                    <stop offset="1" stopColor="#ff3d9a" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="nav__name">
              damilola<span className="nav__dot">.</span>
            </span>
          </a>

          <nav aria-label="Primary" className="nav__links">
            <ul>
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'true' : undefined} data-active={active === s.id}>
                    {active === s.id && (
                      <motion.span
                        layoutId="nav-pill"
                        className="nav__pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="nav__label">{s.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="nav__actions">
            <a className="nav__icon" href={site.links.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in a new tab)">
              <GitHubIcon size={18} />
            </a>
            <a className="nav__icon" href={site.links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in a new tab)">
              <LinkedInIcon size={17} />
            </a>
            <button
              ref={burgerRef}
              className="nav__burger"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((o) => !o)}
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={{ clipPath: 'circle(0% at calc(100% - 40px) 34px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 40px) 34px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 40px) 34px)' }}
            transition={{ duration: reduce ? 0 : 0.6, ease: [0.76, 0, 0.24, 1] }}
          >
            <button className="mobile-menu__close" aria-label="Close menu" onClick={() => setOpen(false)} autoFocus>
              <X size={22} />
            </button>
            <nav aria-label="Mobile">
              <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.2 } } }}>
                {SECTIONS.map((s, i) => (
                  <motion.li
                    key={s.id}
                    variants={{ hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0, transition: { ease: [0.16, 1, 0.3, 1], duration: 0.6 } } }}
                  >
                    <a href={`#${s.id}`} onClick={() => setOpen(false)} data-active={active === s.id}>
                      <span className="mono">0{i + 1}</span>
                      {s.label}
                    </a>
                  </motion.li>
                ))}
              </motion.ul>
            </nav>
            <div className="mobile-menu__social">
              <a href={site.links.github} target="_blank" rel="noreferrer">
                <GitHubIcon size={18} /> GitHub
              </a>
              <a href={site.links.linkedin} target="_blank" rel="noreferrer">
                <LinkedInIcon size={17} /> LinkedIn
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
