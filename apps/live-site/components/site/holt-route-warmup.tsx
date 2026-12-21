'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

const CLUB_ROUTES = [
  '/',
  '/sports/horse-racing',
  '/sports/horse-racing/york',
  '/sports/horse-racing/aintree',
  '/sports/horse-racing/ascot',
  '/sports/horse-racing/cheltenham',
  '/casino/table-games',
  '/poker',
  '/promotions',
] as const

/** Warm the club rooms so the first hop is not waiting on a cold compile. */
export function HoltRouteWarmup() {
  const router = useRouter()

  useEffect(() => {
    const timer = window.setTimeout(() => {
      for (const href of CLUB_ROUTES) router.prefetch(href)
    }, 350)
    return () => window.clearTimeout(timer)
  }, [router])

  return null
}
