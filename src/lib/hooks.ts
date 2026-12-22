import { useEffect, useState } from 'react'

const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹']

/** Converts latin digits to Persian digits for display. */
export const toFaDigits = (value: number | string): string =>
  String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)])

export const padFa = (value: number): string => toFaDigits(String(value).padStart(2, '0'))

/**
 * Jumps the window to a scroll position immediately, bypassing the global
 * `scroll-behavior: smooth` (which `behavior: 'auto'` would still honour).
 */
export function scrollToInstant(top: number) {
  // `behavior: 'auto'` would still honour the global `scroll-behavior: smooth`;
  // `'instant'` bypasses it so the new page is already at its position on paint.
  window.scrollTo({ top: Math.max(0, top), behavior: 'instant' as ScrollBehavior })
}

/** Tracks the user's reduced-motion preference and keeps it in sync. */
export function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)')
    const onChange = () => setReduced(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return reduced
}

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia(query).matches
  })

  useEffect(() => {
    const list = window.matchMedia(query)
    const onChange = () => setMatches(list.matches)
    list.addEventListener('change', onChange)
    setMatches(list.matches)
    return () => list.removeEventListener('change', onChange)
  }, [query])

  return matches
}

export function useHasWebGL(): boolean {
  const [supported, setSupported] = useState(true)

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas')
      const context =
        canvas.getContext('webgl2') ||
        canvas.getContext('webgl') ||
        canvas.getContext('experimental-webgl')
      setSupported(Boolean(context))
    } catch {
      setSupported(false)
    }
  }, [])

  return supported
}
