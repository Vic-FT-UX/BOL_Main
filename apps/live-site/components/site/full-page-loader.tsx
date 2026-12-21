'use client'

import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { BetOnlineLoader } from './betonline-loader'
import { HoltLoader } from './holt-loader'
import { cn } from '@/lib/utils'

const CLUB_REVEAL_MS = 640

/**
 * Full-viewport loader (centered, looping).
 *
 * Show when:
 * - First arrival / boot into the shell
 * - Deep-link redirects (UBC → account pages, poker → promotions?filter=poker, etc.)
 *
 * Do NOT show for top-menu / product-chip / sub-nav product switches
 * (Casino ↔ Sports ↔ Poker ↔ Promotions) — those use soft-nav skeletons only.
 */
export function FullPageLoader({ open }: { open: boolean }) {
  const [mounted, setMounted] = useState(false)
  const [visible, setVisible] = useState(open)
  const [revealing, setRevealing] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (open) {
      setVisible(true)
      setRevealing(false)
      return
    }
    if (!visible) return
    const club = document.documentElement.dataset.club === 'holt'
    if (!club) {
      setVisible(false)
      return
    }
    setRevealing(true)
    const timer = window.setTimeout(() => {
      setVisible(false)
      setRevealing(false)
    }, CLUB_REVEAL_MS)
    return () => window.clearTimeout(timer)
  }, [open, visible])

  if (!mounted || !visible) return null

  const club = document.documentElement.dataset.club === 'holt'

  return createPortal(
    <div
      data-name="full-page-loader"
      role="alertdialog"
      aria-busy
      aria-label="Loading"
      className={cn(
        'pointer-events-auto fixed inset-0 z-[99999] flex items-center justify-center',
        club ? 'bg-[#1a1410]' : 'bg-[var(--background,#1a1a1a)]',
      )}
    >
      {club ? <HoltLoader revealing={revealing} /> : <BetOnlineLoader width={320} duration={2400} className="px-6" />}
    </div>,
    document.body,
  )
}
