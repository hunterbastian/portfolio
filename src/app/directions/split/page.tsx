import CardsHeader from '@/components/cards/CardsHeader'
import DarkSplit from '@/components/directions/DarkSplit'
import DirectionLinks from '@/components/directions/DirectionLinks'
import { getCardsHomeBio, getDirectionStage } from '@/lib/cards-portfolio'
import { cardsFont } from '@/lib/cards-font'
import { getAllProjects, getArchivedProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'
import { getStaticPageMetadata } from '@/lib/site-metadata'

const bio = getCardsHomeBio()

export const metadata = getStaticPageMetadata({
  description: `${bio.body} ${bio.hire}`,
  path: '/directions/split',
  robots: { index: false, follow: false },
  siteName: siteConfig.personName,
  title: 'Dark split',
})

export default function DarkSplitPage() {
  const projects = [...getAllProjects(), ...getArchivedProjects()]

  return (
    <div className={`cards-root dir-split ${cardsFont.className}`}>
      <aside className="dir-split-side">
        <CardsHeader heading />
        <div className="cards-bio">
          <p>{bio.body}</p>
          <p>{bio.hire}</p>
        </div>
        <DirectionLinks />
      </aside>
      <DarkSplit cards={getDirectionStage(projects)} />
    </div>
  )
}
