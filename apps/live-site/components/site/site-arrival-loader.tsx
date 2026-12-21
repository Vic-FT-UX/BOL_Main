'use client'

import { useEffect } from 'react'

const BOOT_ID = 'site-boot-loader'
/** At least two full logo loops (duration 2400ms each). */
const BOOT_MIN_MS = 4800
/** Five blur waves of one second, then the name, then the glow. */
const CLUB_BOOT_MIN_MS = 5000
const CLUB_REVEAL_MS = 1600
const CLUB_GLOW_MS = 800

/**
 * Removes the static `#site-boot-loader` after first paint.
 * Must `remove()` — hiding left it in the body and it was stacking above the shell menu.
 */
export function SiteArrivalLoader() {
  useEffect(() => {
    const el = document.getElementById(BOOT_ID)
    if (!el) return

    /* Pin on <body> with inline fixed styles (already on the node from layout). */
    if (el.parentElement !== document.body) {
      document.body.appendChild(el)
    }
    el.style.position = 'fixed'
    el.style.inset = '0'
    el.style.zIndex = '99999'
    el.style.display = 'flex'
    el.style.alignItems = 'center'
    el.style.justifyContent = 'center'
    el.style.background = '#1c1713'
    el.hidden = false

    const started = performance.now()
    let finished = false
    let dismissTimer = 0
    const minMs = document.documentElement.dataset.club === 'holt' ? CLUB_BOOT_MIN_MS : BOOT_MIN_MS

    const finish = () => {
      if (finished) return
      finished = true
      const wait = Math.max(0, minMs - (performance.now() - started))
      dismissTimer = window.setTimeout(() => {
        const club = document.documentElement.dataset.club === 'holt'
        const mark = el.querySelector('[data-holt-loader]')
        if (club && mark) mark.setAttribute('data-phase', 'revealing')
        const reveal = club ? CLUB_REVEAL_MS : 0
        window.setTimeout(() => {
          if (club && mark) mark.setAttribute('data-phase', 'finishing')
          window.setTimeout(() => {
            el.classList.add('is-exiting')
            el.style.opacity = '0'
            el.style.transition = 'opacity 0.28s ease-out'
            window.setTimeout(() => {
              el.remove()
            }, 280)
          }, club ? CLUB_GLOW_MS : 0)
        }, reveal)
      }, wait)
    }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
    }
    const safety = window.setTimeout(finish, minMs + 3000)

    return () => {
      window.removeEventListener('load', finish)
      window.clearTimeout(safety)
      window.clearTimeout(dismissTimer)
    }
  }, [])

  return null
}
