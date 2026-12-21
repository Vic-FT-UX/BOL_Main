'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { useTheme } from 'next-themes'
import { HoltMark } from './holt-mark'
import { useShell } from './shell-context'
import { setProjectAuthed } from '@/lib/access'

const MEMBER_NAME = 'Holt Member'
const MEMBER_PASS = '1966'

type SplashView = 'login' | 'introduction' | 'received'

/**
 * Full-screen club entrance. Shown until a member is signed in.
 * The name is kept by the club and is not edited here.
 */
export function HoltSplash() {
  const { loggedIn, completeLogin } = useShell()
  const { resolvedTheme, setTheme } = useTheme()
  const dark = resolvedTheme !== 'light'
  const [mounted, setMounted] = useState(false)
  const [view, setView] = useState<SplashView>('login')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [introError, setIntroError] = useState('')
  const [intro, setIntro] = useState({ name: '', email: '', telephone: '' })

  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (loggedIn) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [loggedIn])

  if (loggedIn || !mounted) return null

  const enter = (event: FormEvent) => {
    event.preventDefault()
    if (password !== MEMBER_PASS) {
      setError('That password is not recognised by the club.')
      return
    }
    setProjectAuthed(true)
    completeLogin({ username: MEMBER_NAME })
  }

  const requestIntroduction = (event: FormEvent) => {
    event.preventDefault()
    if (!intro.name.trim() || !intro.email.trim() || !intro.telephone.trim()) {
      setIntroError('The committee asks for a name, an address, and a telephone number.')
      return
    }
    setIntroError('')
    setView('received')
  }

  return createPortal(
    <div className="holt-splash" data-holt-splash="">
      <img
        src="/shell/auth/club/club-library.jpg"
        alt=""
        className="holt-splash-photo"
      />
      <div className="holt-splash-wash" />

      <button
        type="button"
        className="holt-theme"
        onClick={() => setTheme(dark ? 'light' : 'dark')}
        aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
      >
        {dark ? 'Light' : 'Dark'}
      </button>

      <div className="holt-splash-stage">
        <div className="holt-splash-brand">
          <HoltMark size="lg" />
          <p className="holt-kicker">Private betting</p>
          <p className="holt-brand-line">
            A book for racing, and for the classic tables.
          </p>
        </div>

        <section className="holt-card" aria-labelledby="holt-card-title">
          {view === 'login' ? (
            <form onSubmit={enter}>
              <p className="holt-kicker">The members’ book</p>
              <h1 id="holt-card-title">Enter the account kept by the club</h1>
              <label>
                Name
                <input value={MEMBER_NAME} readOnly aria-readonly="true" />
              </label>
              <label>
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value)
                    setError('')
                  }}
                  autoComplete="current-password"
                  autoFocus
                />
              </label>
              {error ? <p className="holt-error" role="alert">{error}</p> : null}
              <button type="submit" className="holt-primary">
                Enter
              </button>
              <p className="holt-aside">
                Not yet a member?{' '}
                <button type="button" onClick={() => setView('introduction')}>
                  Request an introduction
                </button>
              </p>
            </form>
          ) : null}

          {view === 'introduction' ? (
            <form onSubmit={requestIntroduction}>
              <p className="holt-kicker">By introduction only</p>
              <h1 id="holt-card-title">Request an introduction</h1>
              <p className="holt-disclaimer">
                Holt &amp; Co. is a private club. The committee must satisfy itself as to
                identity, means, and the propriety of any account, including liquidity.
                A member of the house will telephone within five days.
              </p>
              <label>
                Name
                <input
                  value={intro.name}
                  onChange={(event) => {
                    setIntro((prev) => ({ ...prev, name: event.target.value }))
                    setIntroError('')
                  }}
                  autoComplete="name"
                />
              </label>
              <label>
                Email
                <input
                  type="email"
                  value={intro.email}
                  onChange={(event) => {
                    setIntro((prev) => ({ ...prev, email: event.target.value }))
                    setIntroError('')
                  }}
                  autoComplete="email"
                />
              </label>
              <label>
                Telephone
                <input
                  type="tel"
                  value={intro.telephone}
                  onChange={(event) => {
                    setIntro((prev) => ({ ...prev, telephone: event.target.value }))
                    setIntroError('')
                  }}
                  autoComplete="tel"
                />
              </label>
              {introError ? <p className="holt-error" role="alert">{introError}</p> : null}
              <button type="submit" className="holt-primary">
                Submit the request
              </button>
              <p className="holt-aside">
                Already kept on the book?{' '}
                <button type="button" onClick={() => setView('login')}>
                  Enter the account
                </button>
              </p>
            </form>
          ) : null}

          {view === 'received' ? (
            <div>
              <p className="holt-kicker holt-ok">Request received</p>
              <h1 id="holt-card-title">The house will be in touch</h1>
              <p className="holt-disclaimer">
                Thank you, {intro.name.trim()}. The committee will consider the introduction
                and telephone within five days. No account is opened until that conversation
                is complete.
              </p>
              <button type="button" className="holt-primary" onClick={() => setView('login')}>
                Return to the book
              </button>
            </div>
          ) : null}
        </section>
      </div>
    </div>,
    document.body,
  )
}
