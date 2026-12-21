'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useShell } from './shell-context'
import type { ShellProduct } from './shell-nav'

type SeoSection = {
  id: string
  title: string
  body: readonly string[]
  list?: readonly string[]
  after?: string
}

type SeoDoc = {
  sections: readonly SeoSection[]
  toc: readonly { id: string; label: string }[]
}

const RESPONSIBLE: SeoSection = {
  id: 'responsible',
  title: 'A measured account',
  body: ['The club asks every member to keep play within means. The account holds the usual limits:'],
  list: ['Loss limits', 'Wager limits', 'Deposit limits', 'Cooling-off periods', 'A break in play', 'Exclusion'],
  after: 'A member of the house will assist with any of these from the account rooms.',
}

const CASINO_SEO: SeoDoc = {
  sections: [
    {
      id: 'tables',
      title: 'The classic tables',
      body: [
        'Holt & Co. keeps roulette, blackjack, baccarat and poker for members who prefer a quieter game after the racing.',
        'Live tables are held in the same rooms. The committee expects the play to be conducted as it would be in the club.',
      ],
    },
    {
      id: 'different',
      title: 'A private book',
      body: [
        'The house is kept by introduction. Racing comes first; the tables follow. Accounts are opened only after the committee is satisfied as to identity, means and liquidity.',
      ],
    },
    RESPONSIBLE,
    {
      id: 'banking',
      title: 'The account',
      body: [
        'Deposits and withdrawals are recorded on the member’s account. The house will confirm any movement before it is treated as complete.',
      ],
    },
  ],
  toc: [
    { id: 'tables', label: 'The classic tables' },
    { id: 'different', label: 'A private book' },
    { id: 'responsible', label: 'A measured account' },
    { id: 'banking', label: 'The account' },
  ],
}

const POKER_SEO: SeoDoc = {
  sections: [
    {
      id: 'card-room',
      title: 'The card room',
      body: [
        'Poker at Holt & Co. is kept as a club game. Cash tables and tournaments are open to members already on the book.',
      ],
    },
    {
      id: 'integrity',
      title: 'Fair play',
      body: [
        'The house watches for collusion, bots and any other discourtesy to the table. A member who sees irregular play should tell the rooms.',
      ],
    },
    RESPONSIBLE,
  ],
  toc: [
    { id: 'card-room', label: 'The card room' },
    { id: 'integrity', label: 'Fair play' },
    { id: 'responsible', label: 'A measured account' },
  ],
}

const SPORTS_SEO: SeoDoc = {
  sections: [
    {
      id: 'racing',
      title: 'The racing card',
      body: [
        'The book opens with British racing. York, Cheltenham and Ascot are kept on the afternoon card, with the wider meetings available to members.',
      ],
    },
    {
      id: 'different',
      title: 'A private book',
      body: [
        'Holt & Co. is a members’ house. The racing is the first room; the tables and the card room follow.',
      ],
    },
    RESPONSIBLE,
    {
      id: 'banking',
      title: 'The account',
      body: [
        'The member’s account records each wager and each settlement. The house will telephone if a matter needs a conversation.',
      ],
    },
  ],
  toc: [
    { id: 'racing', label: 'The racing card' },
    { id: 'different', label: 'A private book' },
    { id: 'responsible', label: 'A measured account' },
    { id: 'banking', label: 'The account' },
  ],
}

const PROMOTIONS_SEO: SeoDoc = {
  sections: [
    {
      id: 'notices',
      title: 'Notices of the house',
      body: [
        'Occasional notices are posted for members. Nothing is offered that the committee has not first considered proper for the club.',
      ],
    },
    RESPONSIBLE,
  ],
  toc: [
    { id: 'notices', label: 'Notices of the house' },
    { id: 'responsible', label: 'A measured account' },
  ],
}

function seoForProduct(product: ShellProduct): SeoDoc {
  if (product === 'poker') return POKER_SEO
  if (product === 'sports') return SPORTS_SEO
  if (product === 'promotions') return PROMOTIONS_SEO
  return CASINO_SEO
}

/** Club notes under the rooms. Copy follows the active product. */
export function ShellSeo() {
  const { product } = useShell()
  const { sections, toc } = seoForProduct(product)
  const [open, setOpen] = useState(false)

  return (
    <section data-name="SEO" className="bg-background px-6 py-8">
      <div className="flex w-full flex-col gap-3 rounded-[10px] border border-border bg-card p-6 shadow-[0_0_16px_rgba(0,0,0,0.06)]">
        <div className={cn('relative overflow-hidden', open ? 'h-auto' : 'h-[196px]')}>
          <div className="flex items-start justify-center gap-14">
            <div className="flex min-w-0 flex-1 flex-col gap-7">
              {sections.map((section) => (
                <article key={section.id} id={section.id} className="flex flex-col gap-3">
                  <h2 className="text-xl font-semibold leading-7 text-foreground">{section.title}</h2>
                  <div className="flex flex-col gap-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="text-sm font-normal leading-5 text-foreground">
                        {paragraph}
                      </p>
                    ))}
                    {section.list ? (
                      <ul className="list-disc space-y-1.5 pl-5 text-sm leading-5 text-foreground">
                        {section.list.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    ) : null}
                    {section.after ? (
                      <p className="text-sm leading-5 text-foreground">{section.after}</p>
                    ) : null}
                  </div>
                </article>
              ))}
            </div>
            <nav className="hidden w-[380px] shrink-0 pt-10 lg:block" aria-label="On this page">
              <p className="mb-3 text-sm font-bold leading-5 text-foreground">On this page</p>
              <ul className="flex flex-col gap-3">
                {toc.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="text-sm font-medium leading-5 text-foreground hover:underline">
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
        <div className="flex justify-center">
          <Button
            type="button"
            variant="outline"
            className="h-9 rounded-md border-border bg-card px-4 text-sm font-medium text-foreground"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? 'Show less' : 'Show more'}
            {open ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
          </Button>
        </div>
      </div>
    </section>
  )
}
