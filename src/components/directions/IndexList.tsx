'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'

import type { PortfolioProjectCard } from '@/lib/cards-portfolio'

type IndexCard = PortfolioProjectCard & { href: string }

function placeThumb(clientX: number, clientY: number) {
  const width = 280
  const height = 188
  return {
    x: Math.max(12, Math.min(clientX + 18, window.innerWidth - width - 12)),
    y: Math.max(12, Math.min(clientY + 18, window.innerHeight - height - 12)),
  }
}

export default function IndexList({ cards }: { cards: readonly IndexCard[] }) {
  const [openId, setOpenId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [point, setPoint] = useState({ x: 0, y: 0 })
  const hovered = cards.find((card) => card.id === hoverId)

  return (
    <div className="dir-index">
      <ul className="dir-index-list">
        {cards.map((card) => {
          const open = openId === card.id
          return (
            <li key={card.id}>
              <div
                className="dir-index-row"
                onMouseEnter={(event) => {
                  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
                  setHoverId(card.id)
                  setPoint(placeThumb(event.clientX, event.clientY))
                }}
                onMouseMove={(event) => {
                  if (hoverId !== card.id) return
                  setPoint(placeThumb(event.clientX, event.clientY))
                }}
                onMouseLeave={() => setHoverId((current) => (current === card.id ? null : current))}
                onClick={(event) => {
                  const coarse = window.matchMedia('(pointer: coarse)').matches
                  const narrow = window.matchMedia('(max-width: 800px)').matches
                  if (!coarse && !narrow) return
                  if ((event.target as HTMLElement).closest('a')) return
                  setOpenId((current) => (current === card.id ? null : card.id))
                }}
              >
                <Link className="dir-index-name" href={card.href}>
                  {card.title}
                </Link>
                <span className="dir-index-type">{card.category}</span>
                <span className="dir-index-year">{card.year}</span>
              </div>
              {open ? (
                <div className="dir-index-inline">
                  <Image alt="" className="dir-tile-image" fill sizes="100vw" src={card.imageSrc} />
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
      {hovered ? (
        <div
          className="dir-index-float"
          style={{ left: point.x + 20, top: point.y + 20 }}
          aria-hidden="true"
        >
          <Image alt="" className="dir-tile-image" fill sizes="280px" src={hovered.imageSrc} />
        </div>
      ) : null}
    </div>
  )
}
