import CardsHeader from '@/components/cards/CardsHeader'
import GlassTile from '@/components/cards/GlassTile'
import { cardsFont } from '@/lib/cards-font'
import { getPortfolioProjectCards, type PortfolioProjectSource } from '@/lib/cards-portfolio'

export default function CardsProjects({ projects }: { projects: readonly PortfolioProjectSource[] }) {
  const cards = getPortfolioProjectCards(projects)

  return (
    <div className={`cards-root ${cardsFont.className}`}>
      <div className="cards-frame-page">
        <CardsHeader />
        <div className="cards-header-rule" aria-hidden="true" />
        <h1 className="cards-page-title">Projects</h1>
        <ul className="cards-project-grid">
          {cards.map((card, index) => (
            <li key={card.id}>
              <GlassTile
                card={card}
                priority={index < 4}
                showYear
                sizes="(min-width: 1100px) 340px, 46vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
