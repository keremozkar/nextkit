// Premium Login · Sculpted Porcelain (Code & Craft)
// Kaynak: https://github.com/code-and-craft-dev/Login-Page-7
// React/Next uyarlama iskeleti (örnek):
'use client'

import { useMemo, useState, type CSSProperties, type FormEvent } from 'react'

type Mode = 'signin' | 'signup'

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function SculptedPorcelainLogin() {
  const [mode, setMode] = useState<Mode>('signin')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [msg, setMsg] = useState<{ text: string; err?: boolean } | null>(null)

  const dialOn = useMemo(() => {
    const emOk = emailRe.test(email.trim())
    const pwOk = password.length >= 6
    const nameOk = name.trim().length >= 2
    const cfOk = confirm === password && pwOk
    if (mode === 'signin') return (emOk ? 4 : 0) + (pwOk ? 4 : 0)
    return (nameOk ? 2 : 0) + (emOk ? 2 : 0) + (pwOk ? 2 : 0) + (cfOk ? 2 : 0)
  }, [mode, name, email, password, confirm])

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (mode === 'signup' && name.trim().length < 2) {
      setMsg({ text: 'Please enter your full name.', err: true })
      return
    }
    if (!emailRe.test(email.trim())) {
      setMsg({ text: 'Please enter a valid email address.', err: true })
      return
    }
    if (password.length < 6) {
      setMsg({ text: 'Password must be at least 6 characters.', err: true })
      return
    }
    if (mode === 'signup' && confirm !== password) {
      setMsg({ text: 'Passwords do not match.', err: true })
      return
    }
    setMsg({
      text: `Demo preview: ${mode === 'signup' ? 'account validated' : 'unlocked'} (no backend connected).`,
    })
  }

  const isUp = mode === 'signup'
  const dialStyle = { transform: `rotate(${dialOn * 11}deg)` } satisfies CSSProperties

  return (
    <section className="slab">
      <div className="slab-top">
        <div className="wordmark">
          <span className="pip" />
          PORCELAIN
        </div>
        <div className="groove" data-mode={mode}>
          <span className="groove-thumb" />
          <button
            type="button"
            aria-pressed={!isUp}
            onClick={() => {
              setMode('signin')
              setMsg(null)
            }}
          >
            Sign In
          </button>
          <button
            type="button"
            aria-pressed={isUp}
            onClick={() => {
              setMode('signup')
              setMsg(null)
            }}
          >
            Sign Up
          </button>
        </div>
      </div>

      <div className="dial-wrap">
        <div className="dial">
          <div className="detents" style={dialStyle}>
            {Array.from({ length: 8 }, (_, i) => (
              <span key={i} className={`detent${i < dialOn ? ' is-on' : ''}`} style={{ ['--i' as string]: i }} />
            ))}
          </div>
          <div className="dial-cap">●</div>
        </div>
      </div>

      <h1>{isUp ? 'Create your key.' : 'Welcome back.'}</h1>
      <p className="sub">
        {isUp ? 'Carve a private account in seconds.' : 'Enter your credentials to unlock your space.'}
      </p>

      <form onSubmit={onSubmit} noValidate>
        {isUp ? (
          <>
            <label htmlFor="name">Full name</label>
            <div className="well">
              <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Clara Vance" />
            </div>
          </>
        ) : null}

        <label htmlFor="email">Email address</label>
        <div className="well">
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="clara@porcelain.co"
            required
          />
        </div>

        <label htmlFor="pw">Password</label>
        <div className="well">
          <input
            id="pw"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="At least 6 characters"
            required
          />
        </div>

        {isUp ? (
          <>
            <label htmlFor="confirm">Confirm password</label>
            <div className="well">
              <input
                id="confirm"
                type="password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Re-enter password"
              />
            </div>
          </>
        ) : null}

        <p className={`msg${msg?.err ? ' is-err' : ''}`} role="status" aria-live="polite">
          {msg?.text ?? ''}
        </p>
        <button type="submit" className="submit-btn">
          {isUp ? 'Create Account' : 'Sign In'}
        </button>
      </form>
    </section>
  )
}
