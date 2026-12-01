import Link from 'next/link'

import DenverClock from '@/components/cards/DenverClock'
import EmailCopyLink from '@/components/showcase/EmailCopyLink'
import { getCardsHomeBio, getMinimalHomeColumns, type MinimalHomeColumn } from '@/lib/cards-portfolio'
import { cardsDisplayFont, cardsFont } from '@/lib/cards-font'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL, isExternalHttpHref } from '@/lib/link-safety'
import type { ShowcaseLink } from '@/lib/home-showcase'

function HomeLink({ item }: { item: ShowcaseLink }) {
  if (item.copyOnClick) {
    return (
      <EmailCopyLink className="minimal-link" href={item.href}>
        {item.label}
      </EmailCopyLink>
    )
  }

  if (item.external) {
    const newTab = isExternalHttpHref(item.href)
    return (
      <a
        className="minimal-link"
        href={item.href}
        rel={newTab ? SAFE_BLANK_LINK_REL : undefined}
        target={newTab ? BLANK_LINK_TARGET : undefined}
      >
        {item.label}
      </a>
    )
  }

  return (
    <Link className="minimal-link" href={item.href}>
      {item.label}
    </Link>
  )
}

function HomeColumn({ column }: { column: MinimalHomeColumn }) {
  return (
    <div className={column.align === 'end' ? 'minimal-col minimal-col-end' : 'minimal-col'}>
      <h2 className="minimal-kicker">{column.heading}</h2>
      <ul className="minimal-links">
        {column.links.map((item) => (
          <li key={item.label}>
            <HomeLink item={item} />
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function CardsHome() {
  const bio = getCardsHomeBio()
  const columns = getMinimalHomeColumns()

  return (
    <div className={`cards-root minimal-home ${cardsFont.className}`}>
      <div className="minimal-frame">
        <nav className="minimal-nav" aria-label="Home">
          {columns.map((column) => (
            <HomeColumn key={column.heading} column={column} />
          ))}
        </nav>
        <div className="minimal-caption-row">
          <p className="minimal-caption">Lehi, Utah / Product design & code / 2026</p>
          <DenverClock />
        </div>
        <div className="minimal-bio">
          <p>{bio.body}</p>
          <p>{bio.hire}</p>
        </div>
        <div className={`minimal-mark ${cardsDisplayFont.className}`}>
          <div className="minimal-word">
            <h1 className="minimal-name">Hunter</h1>
            <div className="minimal-rule" aria-hidden="true" />
          </div>
        </div>
      </div>
    </div>
  )
}
