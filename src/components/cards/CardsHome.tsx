import type { CSSProperties } from 'react'
import Image from 'next/image'
import Link from 'next/link'

import CardsHeader from '@/components/cards/CardsHeader'
import EmailCopyLink from '@/components/showcase/EmailCopyLink'
import {
  getCardsHomeBio,
  getCardsHomeLinks,
  getCardsHomeRecentProjects,
  type PortfolioProjectSource,
} from '@/lib/cards-portfolio'
import { cardsFont, cardsMonoFont } from '@/lib/cards-font'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL, isExternalHttpHref } from '@/lib/link-safety'

/** Stagger index for the entrance fade. */
function rise(index: number): CSSProperties {
  return { '--rise': index } as CSSProperties
}

export default function CardsHome({ projects }: { projects: readonly PortfolioProjectSource[] }) {
  const bio = getCardsHomeBio()
  const links = getCardsHomeLinks()
  const recent = getCardsHomeRecentProjects(projects)
  const [lead, rest] = splitLeadSentence(bio.body)

  return (
    <div className={`cards-root ${cardsFont.className} ${cardsMonoFont.variable}`}>
      <div className="cards-frame-page cards-home">
        <div className="cards-rise" style={rise(0)}>
          <CardsHeader heading />
          <div className="cards-header-rule" aria-hidden="true" />
        </div>
        <div className="cards-home-hero">
          <div className="cards-home-copy">
            <div className="cards-bio">
              <p className="cards-bio-lead cards-rise" style={rise(1)}>
                {lead}
              </p>
              <p className="cards-rise" style={rise(2)}>
                {rest ? `${rest} ` : null}
                {bio.hire}
              </p>
            </div>

            {recent.length > 0 ? (
              <section className="cards-home-work cards-rise" style={rise(3)} aria-labelledby="cards-home-work-title">
                <Link className="cards-home-work-title" href="/projects" id="cards-home-work-title">
                  Projects
                  <span className="cards-home-work-arrow" aria-hidden="true">
                    →
                  </span>
                </Link>
                <ul className="cards-home-work-grid">
                  {recent.map((card, index) => (
                    <li key={card.id} className="cards-rise" style={rise(4 + index)}>
                      <Link className="cards-home-tile" href={card.href!}>
                        <span className="cards-home-tile-glow" aria-hidden="true">
                          <Image alt="" className="cards-home-tile-glow-image" fill sizes="48px" src={card.imageSrc} />
                        </span>
                        <span className="cards-home-tile-frame">
                          <Image
                            alt=""
                            className="cards-home-tile-image"
                            fill
                            priority={index === 0}
                            sizes="(min-width: 560px) 220px, 34vw"
                            src={card.imageSrc}
                          />
                        </span>
                        <span className="cards-home-tile-copy">
                          <span className="cards-home-tile-title-row">
                            <span className="cards-home-tile-title">{card.title}</span>
                            <svg
                              aria-hidden="true"
                              className="cards-home-tile-arrow"
                              fill="none"
                              stroke="currentColor"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="1.6"
                              viewBox="0 0 16 16"
                            >
                              <path d="M4.5 11.5l7-7M5.5 4.5h6v6" />
                            </svg>
                          </span>
                          <span className="cards-home-tile-meta">{card.category}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <nav className="cards-nav cards-rise" style={rise(7)} aria-label="Links">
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

            <div className="cards-signoff cards-rise" style={rise(8)}>
              <p className="cards-signature" aria-hidden="true">
                Hunter Bastian
              </p>
              <p className="cards-coords">40.39° N · 111.85° W</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/** First sentence leads in full ink; the rest of the bio follows in muted grey. */
function splitLeadSentence(text: string): [string, string] {
  const match = text.match(/^(.+?[.!?])\s+([\s\S]+)$/)
  return match ? [match[1], match[2]] : [text, '']
}
