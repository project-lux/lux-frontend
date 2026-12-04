import { useCallback, useSyncExternalStore } from 'react'

import theme from '../../styles/theme'

/**
 * Returns whether the given CSS media query currently matches, and re-renders
 * the component only when that result changes (not on every resize event).
 * @param {string} query a CSS media query, e.g. '(width < 768px)'
 * @returns {boolean} true if the media query matches
 */
export const useMediaQuery = (query: string): boolean => {
  const subscribe = useCallback(
    (onChange: () => void) => {
      const mediaQueryList = window.matchMedia(query)
      mediaQueryList.addEventListener('change', onChange)
      return () => mediaQueryList.removeEventListener('change', onChange)
    },
    [query],
  )

  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches)
}

/**
 * Returns true when the viewport is narrower than the md breakpoint (768px).
 * This is the inverse of the CSS `@media (min-width: 768px)` rules, so JavaScript
 * and CSS switch to the desktop layout at exactly the same width.
 * @returns {boolean} true on mobile viewports
 */
export const useIsMobile = (): boolean =>
  !useMediaQuery(`(min-width: ${theme.breakpoints.md}px)`)
