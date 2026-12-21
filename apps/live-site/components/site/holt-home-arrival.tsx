'use client'

import { useEffect, useRef, useState } from 'react'
import { usePathname } from 'next/navigation'
import { FullPageLoader } from './full-page-loader'

const CLUB_WAVES_MS = 5000

/** Returning to the club home replays the five waves, then the name. */
export function HoltHomeArrival() {
  const pathname = usePathname()
  const previous = useRef<string | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const was = previous.current
    previous.current = pathname
    if (!was || was === pathname || pathname !== '/') return
    setOpen(true)
    const timer = window.setTimeout(() => setOpen(false), CLUB_WAVES_MS)
    return () => window.clearTimeout(timer)
  }, [pathname])

  return <FullPageLoader open={open} />
}
