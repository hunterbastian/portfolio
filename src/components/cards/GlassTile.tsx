import Image from 'next/image'
import Link from 'next/link'

import { getCardPreview, type PreviewSlot } from '@/lib/card-previews'
import type { PortfolioProjectCard } from '@/lib/cards-portfolio'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL } from '@/lib/link-safety'

/**
 * Liquid-glass project card: sheen, bevel rim, a blurred glow of the cover
 * behind it, the cover inset with rounded corners, title with an arrow.
 */
export default function GlassTile({
  card,
  priority = false,
  showYear = false,
  slot,
}: {
  card: PortfolioProjectCard
  priority?: boolean
  showYear?: boolean
  slot: PreviewSlot
}) {
  const preview = getCardPreview(card, slot)
  const body = (
    <>
      <span className="cards-glass-tile-glow" aria-hidden="true">
        <Image alt="" className="cards-glass-tile-glow-image" fill sizes="48px" src={preview.src} />
      </span>
      <span className="cards-glass-tile-frame">
        <Image
          alt=""
          className="cards-glass-tile-image"
          fetchPriority={priority ? 'high' : 'auto'}
          fill
          priority={priority}
          quality={90}
          sizes={preview.sizes}
          src={preview.src}
          style={preview.style}
        />
      </span>
      <span className="cards-glass-tile-copy">
        <span className="cards-glass-tile-title-row">
          <span className="cards-glass-tile-title">{card.title}</span>
          {card.href ? (
            <svg
              aria-hidden="true"
              className="cards-glass-tile-arrow"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.6"
              viewBox="0 0 16 16"
            >
              <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
            </svg>
          ) : null}
        </span>
        <span className="cards-glass-tile-meta-row">
          <span className="cards-glass-tile-meta">{card.category}</span>
          {showYear ? <span className="cards-glass-tile-year">{card.year}</span> : null}
        </span>
      </span>
    </>
  )

  if (card.href && card.external) {
    return (
      <a className="cards-glass-tile" href={card.href} rel={SAFE_BLANK_LINK_REL} target={BLANK_LINK_TARGET}>
        {body}
      </a>
    )
  }

  if (card.href) {
    return (
      <Link className="cards-glass-tile" href={card.href}>
        {body}
      </Link>
    )
  }

  return <div className="cards-glass-tile">{body}</div>
}
