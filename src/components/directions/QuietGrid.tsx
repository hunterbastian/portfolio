import Image from 'next/image'
import Link from 'next/link'

import CardsHeader from '@/components/cards/CardsHeader'
import DirectionLinks from '@/components/directions/DirectionLinks'
import { getCardsHomeBio, getHomePreviewCards, type PortfolioProjectSource } from '@/lib/cards-portfolio'
import { cardsFont } from '@/lib/cards-font'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL } from '@/lib/link-safety'

export default function QuietGrid({ projects }: { projects: readonly PortfolioProjectSource[] }) {
  const bio = getCardsHomeBio()
  const preview = getHomePreviewCards(projects)

  return (
    <div className={`cards-root dir-grid ${cardsFont.className}`}>
      <div className="cards-frame-page dir-grid-page">
        <CardsHeader heading />
        <div className="dir-grid-copy">
          <div className="cards-bio">
            <p>{bio.body}</p>
            <p>{bio.hire}</p>
          </div>
          <DirectionLinks />
          <ul className="dir-grid-list">
            {preview.map((card, index) => {
              const body = (
                <>
                  <span className="dir-tile-frame">
                    <span className="dir-tile-pad">
                      <Image
                        alt=""
                        className="dir-tile-image"
                        fill
                        priority={index < 3}
                        sizes="(min-width: 800px) 300px, 46vw"
                        src={card.imageSrc}
                      />
                    </span>
                  </span>
                  <span className="cards-mini-label">
                    <span>{card.title}</span>
                    {card.year ? <span className="cards-mini-year">{card.year}</span> : null}
                  </span>
                </>
              )

              return (
                <li key={card.id}>
                  {card.external ? (
                    <a className="dir-tile" href={card.href ?? undefined} rel={SAFE_BLANK_LINK_REL} target={BLANK_LINK_TARGET}>
                      {body}
                    </a>
                  ) : (
                    <Link className="dir-tile" href={card.href ?? '/projects'}>
                      {body}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
          <Link className="cards-text-link cards-mini-all" href="/projects">
            All projects
          </Link>
        </div>
      </div>
    </div>
  )
}
