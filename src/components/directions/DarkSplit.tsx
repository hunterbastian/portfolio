'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'

import type { PortfolioProjectCard } from '@/lib/cards-portfolio'
import { BLANK_LINK_TARGET, SAFE_BLANK_LINK_REL } from '@/lib/link-safety'

type StageCard = PortfolioProjectCard & { href: string }

function step(index: number, delta: number, total: number) {
  return (index + delta + total) % total
}

export default function DarkSplit({ cards }: { cards: readonly StageCard[] }) {
  const [index, setIndex] = useState(0)
  const startX = useRef(0)
  const total = cards.length
  const card = cards[index]

  if (!card || total === 0) return null

  const caption = `${index + 1} OF ${total} — ${card.title}${card.year ? `, ${card.year}` : ''} · ${card.category}`

  return (
    <section className="dir-stage" aria-roledescription="carousel" aria-label="Projects">
      <div
        className="dir-stage-frame"
        onPointerDown={(event) => {
          startX.current = event.clientX
          event.currentTarget.setPointerCapture(event.pointerId)
        }}
        onPointerUp={(event) => {
          const distance = event.clientX - startX.current
          if (Math.abs(distance) < 48) return
          setIndex((current) => step(current, distance < 0 ? 1 : -1, total))
        }}
        onPointerCancel={() => {
          startX.current = 0
        }}
      >
        <Image
          key={card.id}
          alt=""
          className="dir-tile-image"
          fill
          priority
          sizes="(min-width: 900px) 70vw, 100vw"
          src={card.imageSrc}
        />
      </div>
      <div className="dir-stage-bar">
        <button className="dir-stage-step" type="button" onClick={() => setIndex((current) => step(current, -1, total))}>
          Prev
        </button>
        <p className="dir-stage-caption">{caption}</p>
        <button className="dir-stage-step" type="button" onClick={() => setIndex((current) => step(current, 1, total))}>
          Next
        </button>
      </div>
      <div className="dir-stage-dots" role="tablist" aria-label="Project">
        {cards.map((item, dot) => (
          <button
            key={item.id}
            aria-label={`${item.title}, ${dot + 1} of ${total}`}
            aria-selected={dot === index}
            className="dir-stage-dot"
            role="tab"
            type="button"
            onClick={() => setIndex(dot)}
          />
        ))}
      </div>
      <a
        className="cards-text-link dir-stage-open"
        href={card.href}
        rel={card.external ? SAFE_BLANK_LINK_REL : undefined}
        target={card.external ? BLANK_LINK_TARGET : undefined}
      >
        Open project
      </a>
    </section>
  )
}
