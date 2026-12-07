import CardsHeader from '@/components/cards/CardsHeader'
import DirectionLinks from '@/components/directions/DirectionLinks'
import IndexList from '@/components/directions/IndexList'
import { getCardsHomeBio, getDirectionProjects } from '@/lib/cards-portfolio'
import { cardsFont } from '@/lib/cards-font'
import { getAllProjects, getArchivedProjects } from '@/lib/projects'
import { siteConfig } from '@/lib/site'
import { getStaticPageMetadata } from '@/lib/site-metadata'

const bio = getCardsHomeBio()

export const metadata = getStaticPageMetadata({
  description: `${bio.body} ${bio.hire}`,
  path: '/directions/index',
  robots: { index: false, follow: false },
  siteName: siteConfig.personName,
  title: 'Index list',
})

export default function IndexDirectionPage() {
  const projects = [...getAllProjects(), ...getArchivedProjects()]
  const cards = getDirectionProjects(projects)

  return (
    <div className={`cards-root dir-index-page ${cardsFont.className}`}>
      <div className="cards-frame-page">
        <CardsHeader heading />
        <div className="dir-index-intro">
          <div className="cards-bio">
            <p>{bio.body}</p>
            <p>{bio.hire}</p>
          </div>
          <DirectionLinks />
        </div>
        <IndexList cards={cards} />
      </div>
    </div>
  )
}
