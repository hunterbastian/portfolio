export const PAGE_TRANSITION_TIMING = {
  exit: 120,
  enter: 400,
} as const

export const PAGE_ENTRANCE_INITIAL_Y = 8

export function getPageTransitionYOffset(): number {
  return PAGE_ENTRANCE_INITIAL_Y
}

/** First-load HTML stays visible; navigation gets one gentle entrance. Home fades without moving. */
export function getPageTransitionInitial(
  isInitialLoad: boolean,
  prefersReducedMotion: boolean,
  pathname?: string,
) {
  if (isInitialLoad || prefersReducedMotion) return false
  if (pathname === '/') return { opacity: 0 }
  return { opacity: 0, y: PAGE_ENTRANCE_INITIAL_Y }
}
