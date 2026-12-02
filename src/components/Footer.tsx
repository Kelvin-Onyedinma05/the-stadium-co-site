import { useState, type FormEvent, type MouseEvent } from 'react'
import { NAV_FILTERS } from '../data/products'
import { navigate } from '../lib/router'
import { IconInstagram, IconPin, IconTikTok } from './Icons'

interface Props {
  onToast: (text: string) => void
}

const shopHref = (id: string) => (id === 'all' ? '/shop' : `/shop?c=${id}`)

export default function Footer({ onToast }: Props) {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setDone(true)
    onToast('Drop alerts on — you’re on the list')
  }

  const go = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(to)
  }

  return (
    <footer className="footer">
      <div className="shell">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="/" className="brand" onClick={(e) => go(e, '/')}>
              <span className="brand__word">The Stadium Co.</span>
              <span className="brand__badge">
                <span>S2E</span>
              </span>
            </a>
            <p>
              Street 2 Elite. Culture, fashion, music and sports — cut heavyweight in Snellville,
              Georgia.
            </p>
            <div className="socials">
              <a
                className="social"
                href="https://instagram.com/thestadiumco._"
                target="_blank"
                rel="noreferrer"
              >
                <IconInstagram size={13} /> @thestadiumco._
              </a>
              <a
                className="social"
                href="https://www.tiktok.com/"
                target="_blank"
                rel="noreferrer"
              >
                <IconTikTok size={12} /> TikTok
              </a>
            </div>
          </div>

          <div>
            <h4>Quick shop</h4>
            <div className="footer__links">
              {NAV_FILTERS.map((f) => (
                <a key={f.id} href={shopHref(f.id)} onClick={(e) => go(e, shopHref(f.id))}>
                  {f.label}
                </a>
              ))}
              <a href="/#store" onClick={(e) => go(e, '/#store')}>
                Flagship store
              </a>
            </div>
          </div>

          <div>
            <h4>Visit us</h4>
            <div className="footer__links">
              <a
                href="https://www.google.com/maps/search/?api=1&query=2320-A+Henry+Clower+Blvd,+Snellville,+GA+30078"
                target="_blank"
                rel="noreferrer"
              >
                <IconPin size={12} /> 2320-A Henry Clower Blvd.
              </a>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>Snellville, GA 30078</span>
              <span style={{ fontSize: 12.5, color: 'var(--muted)' }}>Mon–Sat · 12PM–8PM</span>
              <a href="mailto:hello@thestadiumco.com">hello@thestadiumco.com</a>
            </div>
          </div>

          <div className="newsletter">
            <h4>Get SMS / Email drop alerts</h4>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.55 }}>
              First access to limited runs, restock-free drops, and in-store events.
            </p>

            {done ? (
              <div className="newsletter__ok">You&apos;re on the list. Watch your inbox.</div>
            ) : (
              <form onSubmit={submit}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@email.com"
                  aria-label="Email address"
                />
                <button type="submit">Alert me</button>
              </form>
            )}
            <p className="newsletter__note">No spam. Unsubscribe any time.</p>
          </div>
        </div>

        <div className="footer__bar">
          <span>
            © {new Date().getFullYear()} <strong>The Stadium Co.</strong> / Street 2 Elite. All
            rights reserved.
          </span>
          <div className="footer__bar-links">
            <span>Snellville, Georgia</span>
            <span>US shipping &amp; in-store pickup</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
