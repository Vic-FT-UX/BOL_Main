'use client'

import Link from 'next/link'
import { leagueHref } from '@/lib/lumen/v5-sportsbook'

const MEETINGS = [
  {
    meeting: 'York',
    note: 'The afternoon card',
    going: 'Good to firm',
    photo: '/shell/auth/club/york-winning-post.jpg',
    position: '48% 42%',
  },
  {
    meeting: 'Aintree',
    note: 'The National course',
    going: 'Good',
    photo: '/shell/auth/club/grand-national.jpg',
    position: '50% 62%',
  },
  {
    meeting: 'Ascot',
    note: 'Ladies and the flat',
    going: 'Good',
    photo: '/shell/auth/club/ladies-day.jpg',
    position: '50% 40%',
  },
  {
    meeting: 'Cheltenham',
    note: 'National Hunt',
    going: 'Soft',
    photo: '/shell/auth/club/cheltenham.jpg',
    position: '55% 48%',
  },
] as const

const CARD = [
  { time: '12:45', meeting: 'York', race: 'The afternoon handicap', going: 'Good to firm' },
  { time: '1:20', meeting: 'Ascot', race: 'The ladies’ mile', going: 'Good' },
  { time: '1:55', meeting: 'Aintree', race: 'The National trial', going: 'Good' },
  { time: '2:30', meeting: 'Cheltenham', race: 'The novice chase', going: 'Soft' },
  { time: '3:05', meeting: 'York', race: 'The sprint', going: 'Good to firm' },
] as const

function scrollToCard() {
  const card = document.getElementById('holt-race-card')
  const scroller = document.getElementById('shell-scroll')
  if (!card || !scroller) return
  const top = card.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop - 12
  scroller.scrollTo({ top, behavior: 'smooth' })
}

/** Club front for the racing card: meetings first, then the book below. */
export function HoltRacing() {
  return (
    <div className="holt-racing">
      <section className="holt-racing-hero">
        <img src="/shell/auth/club/ballybach.jpg" alt="" />
        <div>
          <p className="holt-kicker">The racing card</p>
          <h1>The afternoon meetings.</h1>
          <p>
            York, Aintree, Ascot and Cheltenham are kept on the book. Each meeting
            opens its own card, with the going and the prices.
          </p>
          <button type="button" className="holt-racing-jump" onClick={scrollToCard}>
            See today’s card
          </button>
        </div>
      </section>

      <section aria-labelledby="holt-meetings-title">
        <div className="holt-section-head">
          <h2 id="holt-meetings-title">Meetings</h2>
        </div>
        <div className="holt-meeting-grid">
          {MEETINGS.map((item) => (
            <Link
              key={item.meeting}
              href={leagueHref('horse-racing', item.meeting)}
              className="holt-meeting-card"
            >
              <img src={item.photo} alt="" style={{ objectPosition: item.position }} />
              <span>
                <strong>{item.meeting}</strong>
                <em>{item.note}</em>
                <small>Going: {item.going}</small>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="holt-going" aria-labelledby="holt-going-title">
        <div className="holt-section-head">
          <h2 id="holt-going-title">Today’s card</h2>
        </div>
        <ol className="holt-going-list">
          {CARD.map((race) => (
            <li key={`${race.time}-${race.meeting}`}>
              <Link href={leagueHref('horse-racing', race.meeting)}>
                <time>{race.time}</time>
                <span>
                  <strong>{race.meeting}</strong>
                  <em>{race.race}</em>
                </span>
                <small>{race.going}</small>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <p className="holt-racing-note" id="holt-race-card">
        The book is open below.{' '}
        <Link href="/casino/table-games">The tables follow the last race.</Link>
      </p>
    </div>
  )
}
