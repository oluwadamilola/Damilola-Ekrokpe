import { useEffect, useRef } from 'react'

/**
 * Lightweight canvas constellation: drifting nodes that link when close,
 * like a network of connectors. Pauses offscreen / in hidden tabs, and renders
 * a single static frame for reduced-motion users.
 */
export function ParticleField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let visible = true
    type P = { x: number; y: number; vx: number; vy: number; r: number; c: string }
    let pts: P[] = []
    const colors = ['157,92,255', '255,61,154', '61,139,255']

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(70, (w * h) / 16000))
      pts = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.22,
        vy: (Math.random() - 0.5) * 0.22,
        r: Math.random() * 1.4 + 0.4,
        c: colors[Math.floor(Math.random() * colors.length)],
      }))
    }

    const draw = () => {
      ctx.clearRect(0, 0, w, h)
      const link = 118
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i]
        for (let j = i + 1; j < pts.length; j++) {
          const b = pts[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d = dx * dx + dy * dy
          if (d < link * link) {
            ctx.strokeStyle = `rgba(${a.c},${0.13 * (1 - Math.sqrt(d) / link)})`
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
            ctx.stroke()
          }
        }
        ctx.fillStyle = `rgba(${a.c},0.75)`
        ctx.beginPath()
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    let odd = false
    const step = () => {
      odd = !odd
      if (odd) {
        // 30fps is plenty for slow drift and halves the canvas cost.
        if (visible) raf = requestAnimationFrame(step)
        return
      }
      for (const p of pts) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < -10) p.x = w + 10
        if (p.x > w + 10) p.x = -10
        if (p.y < -10) p.y = h + 10
        if (p.y > h + 10) p.y = -10
      }
      draw()
      if (visible) raf = requestAnimationFrame(step)
    }

    // Hidden via CSS (e.g. small screens): don't run at all.
    if (canvas.offsetParent === null && getComputedStyle(canvas).display === 'none') return
    resize()
    if (reduce) draw()
    else raf = requestAnimationFrame(step)

    const ro = new ResizeObserver(() => {
      resize()
      if (reduce) draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => {
      const was = visible
      visible = e.isIntersecting && !document.hidden
      if (!reduce && visible && !was) raf = requestAnimationFrame(step)
    })
    io.observe(canvas)
    const onVis = () => {
      const was = visible
      visible = !document.hidden
      if (!reduce && visible && !was) raf = requestAnimationFrame(step)
    }
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className={className} aria-hidden="true" />
}
