import Image from 'next/image'
import Link from 'next/link'

import CardsHeader from '@/components/cards/CardsHeader'
import EmailCopyLink from '@/components/showcase/EmailCopyLink'
import {
  getCardsHomeBio,
  getCardsHomeLinks,
  getHomePreviewCards,
  type PortfolioProjectSource,
} from '@/lib/cards-portfolio'
import { cardsFont } from '@/lib/cards-font'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL, isExternalHttpHref } from '@/lib/link-safety'

export default function CardsHome({ projects }: { projects: readonly PortfolioProjectSource[] }) {
  const bio = getCardsHomeBio()
  const links = getCardsHomeLinks()
  const preview = getHomePreviewCards(projects)

  return (
    <div className={`cards-root ${cardsFont.className}`}>
      <div className="cards-frame-page cards-home">
        <CardsHeader heading />
        <div className="cards-home-hero">
          <div className="cards-home-copy">
            <div className="cards-bio">
              <p>{bio.body}</p>
              <p>{bio.hire}</p>
            </div>
            <nav className="cards-nav" aria-label="Links">
          {links.map((item) => {
            if (item.copyOnClick) {
              return (
                <EmailCopyLink key={item.label} className="cards-text-link" href={item.href}>
                  {item.label}
                </EmailCopyLink>
              )
            }

            if (item.external) {
              const newTab = isExternalHttpHref(item.href)
              return (
                <a
                  key={item.label}
                  className="cards-text-link"
                  href={item.href}
                  rel={newTab ? SAFE_BLANK_LINK_REL : undefined}
                  target={newTab ? BLANK_LINK_TARGET : undefined}
                >
                  {item.label}
                </a>
              )
            }

            return (
              <Link key={item.label} className="cards-text-link" href={item.href}>
                {item.label}
              </Link>
            )
            })}
            </nav>
            <ul className="cards-mini-grid">
              {preview.map((card, index) => {
                const label = (
                  <>
                    <span className="cards-mini-frame">
                      <Image
                        alt=""
                        className="cards-frame-image"
                        fill
                        priority={index < 3}
                        sizes="(min-width: 800px) 180px, 46vw"
                        src={card.imageSrc}
                      />
                    </span>
                    <span className="cards-mini-label">
                      <span>{card.title}</span>
                      {card.year ? <span className="cards-mini-year">{card.year}</span> : null}
                    </span>
                  </>
                )

                return (
                  <li key={card.id}>
                    {card.href && card.external ? (
                      <a className="cards-mini-tile" href={card.href} rel={SAFE_BLANK_LINK_REL} target={BLANK_LINK_TARGET}>
                        {label}
                      </a>
                    ) : card.href ? (
                      <Link className="cards-mini-tile" href={card.href}>
                        {label}
                      </Link>
                    ) : null}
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
    </div>
  )
}
