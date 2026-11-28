import { useEffect } from 'react'

/**
 * Pauses looping CSS animations inside any [data-anim] region while it is
 * off-screen (see the [data-offscreen] rule in base.css). One shared observer.
 */
export function usePauseOffscreen() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.target.setAttribute('data-offscreen', String(!e.isIntersecting))),
      { rootMargin: '120px 0px' },
    )
    document.querySelectorAll('[data-anim]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
