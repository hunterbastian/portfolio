/** Framing for the 4:3 glass tiles only. Keep the original project media intact. */
interface Preview {
  src?: string
  zoom?: number
  focus?: string
  fit?: 'contain' | 'cover'
  /** Source aspect ratio when wider than the frame, for responsive image selection. */
  aspect?: number
}

// Use the same anchor for object-fit and the additional zoom. A point at 25%
// in the source stays at 25% in the frame, including during the hover transition.
const previews: Record<string, Preview> = {
  'mentalhealth-minisite': {
    src: '/images/optimized/projects/mentalhealth-minisite.webp',
    zoom: 1.24, focus: '74% 0%', aspect: 1.5,
  },
  lumo: { zoom: 1.98, focus: '50% 8%', aspect: 1.5 },
  'middle-earth-journey': { zoom: 1.8, focus: '50% 30%', aspect: 1.5 },
  rain: {
    src: '/images/optimized/projects/rain/desktop-dusk.webp',
    zoom: 1.07, focus: '42% 12%', aspect: 16 / 9,
  },
  'wander-utah': {
    src: '/images/optimized/projects/wanderutah.webp',
    zoom: 1.33, focus: '50% 56%', aspect: 1.5,
  },
  'porsche-app': {
    src: '/images/optimized/projects/porscheapp.webp',
    zoom: 1.64, focus: '47% 21%', aspect: 1.5,
  },
  'aol-redesign': {
    src: '/images/optimized/projects/aol-app-case-study.webp',
    zoom: 1.36, focus: '33% 30%', aspect: 1.5,
  },
  nutricost: { zoom: 1.41, aspect: 1.5 },
  'little-lands': { zoom: 1.26, aspect: 1710 / 926 },
  alcove: { fit: 'contain', zoom: 1.26 },
  alder: { zoom: 1.26, focus: '3% 91%', aspect: 1000 / 687 },
  'alpine-01': { focus: '50% 42%' },
  camping: { zoom: 1.13, focus: '50% 49%' },
  constellation: { focus: '50% 0%', aspect: 1200 / 644 },
  form: { zoom: 1.26, focus: '3% 91%', aspect: 1000 / 687 },
  'obsidian-vault': { zoom: 1.08, fit: 'contain' },
  path: { zoom: 1.18, focus: '59% 76%', aspect: 1200 / 860 },
  skiing: { zoom: 1.06, focus: '50% 49%' },
  'sky-farm': { zoom: 2.23, focus: '46% 0%', aspect: 1539 / 826 },
  'studio-alpine': {
    src: '/images/optimized/endeavors/studio-alpine-camera-icon.png',
    fit: 'contain', zoom: 1.15,
  },
  'grand-teton-wallet': { zoom: 2.64, focus: '49% 84%' },
  iceland: { fit: 'contain', zoom: 1.47, focus: '45% 50%' },
  mountain: { zoom: 1.21, focus: '50% 99%', aspect: 1430 / 942 },
  'sunset-graphic': {
    src: '/images/projects/sunset-graphic.png',
    zoom: 1.44, focus: '12.3% 50%', aspect: 752 / 321,
  },
}

export type PreviewSlot = 'grid' | 'center' | 'side'

export function getCardPreview(card: { id: string; imageSrc: string }, slot: PreviewSlot) {
  const { src, zoom = 1, focus = '50% 50%', fit = 'cover', aspect = 4 / 3 } = previews[card.id] ?? {}
  // Next Image can't infer how many source pixels are outside the clipped frame.
  const factor = zoom * (fit === 'cover' ? Math.max(1, aspect * 0.75) : 1)
  const size = (width: number) => Math.ceil(width * factor)
  const sizes = slot === 'grid'
    ? `(min-width: 1100px) ${size(324)}px, ${size(46)}vw`
    : slot === 'center'
      ? `(min-width: 560px) ${size(233)}px, ${size(36)}vw`
      : `(min-width: 560px) ${size(159)}px, ${size(25)}vw`

  return {
    src: src ?? card.imageSrc,
    sizes,
    style: { objectFit: fit, objectPosition: focus, transformOrigin: focus, scale: String(zoom) } as const,
  }
}
