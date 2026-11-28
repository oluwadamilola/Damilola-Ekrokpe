import { useEffect, useState } from 'react'

/** SSR-safe matchMedia hook. */
export function useMedia(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState(() =>
    typeof window === 'undefined' ? fallback : window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mql = window.matchMedia(query)
    const onChange = () => setMatches(mql.matches)
    onChange()
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [query])
  return matches
}

/** True on devices with a precise hover-capable pointer (mouse / trackpad). */
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)')
