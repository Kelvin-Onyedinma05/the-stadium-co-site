import { useEffect, useState, type MouseEvent } from 'react'
import { NAV_FILTERS, type CategoryId } from '../data/products'
import { navigate } from '../lib/router'
import { IconArrow, IconBag, IconClose } from './Icons'

interface Props {
  activeCategory: CategoryId | null
  cartCount: number
  onCart: () => void
}

const shopHref = (id: CategoryId) => (id === 'all' ? '/shop' : `/shop?c=${id}`)
const LINKS = NAV_FILTERS.map((f) => ({ ...f, href: shopHref(f.id) }))

export default function Header({ activeCategory, cartCount, onCart }: Props) {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    document.body.classList.add('is-locked')
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.classList.remove('is-locked')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const go = (e: MouseEvent<HTMLAnchorElement>, to: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    setMenuOpen(false)
    navigate(to)
  }

  return (
    <>
      <header className="header">
        <div className="shell">
          <div className="header__bar">
            <a href="/" className="brand" aria-label="The Stadium Co. home" onClick={(e) => go(e, '/')}>
              <span className="brand__word">
                The Stadium <em>Co.</em>
              </span>
              <span className="brand__badge">
                <span>S2E</span>
              </span>
            </a>

            <nav className="header__nav" aria-label="Shop categories">
              {LINKS.map((f) => (
                <a
                  key={f.id}
                  className="header__link"
                  href={f.href}
                  aria-current={activeCategory === f.id}
                  onClick={(e) => go(e, f.href)}
                >
                  {f.label}
                </a>
              ))}
            </nav>

            <div className="header__actions">
              <button className="cart-btn" onClick={onCart} aria-label={`Open bag, ${cartCount} items`}>
                <IconBag size={17} />
                <span className="cart-btn__label">Bag</span>
                <span className="cart-btn__count">{cartCount}</span>
              </button>

              <button
                className="header__menu"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
              >
                <span aria-hidden="true" />
                <span aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {menuOpen && (
        <div
          className="menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false)
          }}
        >
          <div className="menu__sheet">
            <div className="menu__bar">
              <span className="menu__label">Menu</span>
              <button className="menu__close" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                <IconClose size={16} />
              </button>
            </div>

            <p className="menu__note">
              <span className="menu__note-dot" aria-hidden="true" />
              <span>New season drop live</span>
              <span className="menu__note-sep" aria-hidden="true" />
              <span>US shipping &amp; Snellville, GA in-store pickup</span>
            </p>

            <nav className="menu__links" aria-label="Shop categories">
              {LINKS.map((f) => (
                <a
                  key={f.id}
                  className="menu__link"
                  href={f.href}
                  aria-current={activeCategory === f.id}
                  onClick={(e) => go(e, f.href)}
                >
                  {f.id === 'all' ? 'Shop all drops' : f.label}
                  <IconArrow size={16} />
                </a>
              ))}
            </nav>

            <a className="menu__cta" href="/shop" onClick={(e) => go(e, '/shop')}>
              Shop all pieces
            </a>

            <div className="menu__foot">
              <span>2320-A Henry Clower Blvd. · Snellville, GA</span>
              <span>Mon–Sat · 12PM–8PM · @thestadiumco._</span>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
