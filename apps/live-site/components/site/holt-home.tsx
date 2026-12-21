'use client'

import Link from 'next/link'
import { yorkPhoto } from './holt-photos'

const RACES = [
  { meeting: 'York', note: 'The afternoon card', href: '/sports/horse-racing', position: '42% 48%' },
  { meeting: 'Cheltenham', note: 'National Hunt', href: '/sports/horse-racing', position: '62% 40%' },
  { meeting: 'Ascot', note: 'Flat racing', href: '/sports/horse-racing', position: '28% 55%' },
] as const

const TABLES = [
  { name: 'Roulette', note: 'European wheel', href: '/casino/table-games', img: '/games/originals/roulette.png' },
  { name: 'Blackjack', note: 'Classic tables', href: '/casino/table-games', img: '/games/originals/blackjack.png' },
  { name: 'Baccarat', note: 'Punto banco', href: '/casino/live', img: '/games/originals/baccarat.png' },
  { name: 'Poker', note: 'The card room', href: '/poker', img: '/games/originals/video-poker.png' },
] as const

/** Club home: racing first, then the British tables. */
export function HoltHome() {
  return (
    <div className="holt-home">
      <section className="holt-home-lead">
        <p className="holt-kicker">Today at the club</p>
        <h1>Racing, then the tables.</h1>
        <p>
          The book opens with the afternoon card. Roulette, blackjack, baccarat and poker
          are kept in the rooms beyond.
        </p>
      </section>

      <section aria-labelledby="holt-racing-title">
        <div className="holt-section-head">
          <h2 id="holt-racing-title">Racing</h2>
          <Link href="/sports/horse-racing">Open the card</Link>
        </div>
        <div className="holt-race-grid">
          {RACES.map((race) => (
            <Link key={race.meeting} href={race.href} className="holt-race-card">
              <img src={yorkPhoto} alt="" style={{ objectPosition: race.position }} />
              <span>
                <strong>{race.meeting}</strong>
                <em>{race.note}</em>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="holt-tables-title">
        <div className="holt-section-head">
          <h2 id="holt-tables-title">British tables</h2>
          <Link href="/casino/table-games">Enter the tables</Link>
        </div>
        <div className="holt-table-grid">
          {TABLES.map((table) => (
            <Link key={table.name} href={table.href} className="holt-table-card">
              <img src={table.img} alt="" />
              <strong>{table.name}</strong>
              <em>{table.note}</em>
            </Link>
          ))}
        </div>
      </section>
    </div>
  )
}
