import Link from 'next/link'

import CardsHeader from '@/components/cards/CardsHeader'
import EmailCopyLink from '@/components/showcase/EmailCopyLink'
import { getCardsHomeBio, getCardsHomeLinks } from '@/lib/cards-portfolio'
import { cardsFont } from '@/lib/cards-font'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL, isExternalHttpHref } from '@/lib/link-safety'

export default function CardsHome() {
  const bio = getCardsHomeBio()
  const links = getCardsHomeLinks()
  const [lead, rest] = splitLeadSentence(bio.body)

  return (
    <div className={`cards-root ${cardsFont.className}`}>
      <div className="cards-frame-page cards-home">
        <CardsHeader heading />
        <div className="cards-header-rule" aria-hidden="true" />
        <div className="cards-home-hero">
          <div className="cards-home-copy">
            <div className="cards-bio">
              <p>
                <span className="cards-bio-lead">{lead}</span>
                {rest ? ` ${rest}` : null} {bio.hire}
              </p>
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
            <div className="cards-signoff">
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
