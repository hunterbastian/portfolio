import Link from 'next/link'

import EmailCopyLink from '@/components/showcase/EmailCopyLink'
import { getCardsHomeLinks } from '@/lib/cards-portfolio'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL, isExternalHttpHref } from '@/lib/link-safety'

export default function DirectionLinks({ label = 'Links' }: { label?: string }) {
  const links = getCardsHomeLinks()

  return (
    <nav className="cards-nav" aria-label={label}>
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
  )
}
