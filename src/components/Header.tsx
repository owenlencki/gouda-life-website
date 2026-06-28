import { useEffect, useState } from 'react'
import { Phone, Menu, X, MapPin } from 'lucide-react'
import { business } from '../content'

const NAV = [
  { label: 'What We Offer', href: '#offer' },
  { label: 'Sample Bar', href: '#play' },
  { label: 'Our Story', href: '#story' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Visit', href: '#visit' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="container-page site-header__bar">
        <a href="#top" className="brand" aria-label={`${business.fullName} home`}>
          <BrandMark />
          <span className="brand__text">
            <span className="brand__name">The Gouda Life</span>
            <span className="brand__sub">Cheese &amp; Market</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="site-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a href={business.phoneHref} className="header-call" aria-label={`Call ${business.phone}`}>
            <Phone size={17} strokeWidth={2.5} aria-hidden="true" />
            <span className="header-call__num">{business.phone}</span>
          </a>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary header-cta"
          >
            <MapPin size={17} strokeWidth={2.5} aria-hidden="true" />
            Get Directions
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* mobile drawer */}
      <div className={`mobile-drawer${open ? ' is-open' : ''}`} hidden={!open}>
        <nav className="mobile-drawer__nav" aria-label="Mobile">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="mobile-drawer__link"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mobile-drawer__cta"
            onClick={() => setOpen(false)}
          >
            <MapPin size={18} aria-hidden="true" />
            Get Directions
          </a>
        </nav>
      </div>
    </header>
  )
}

function BrandMark() {
  return (
    <svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" className="brand__mark">
      <circle cx="24" cy="24" r="22" fill="#1c1409" />
      <path
        d="M24 9 L36 33 C37.6 36 35.6 39 32 39 L16 39 C12.4 39 10.4 36 12 33 Z"
        fill="#e4a826"
        stroke="#f6d271"
        strokeWidth="1.5"
      />
      <circle cx="20" cy="29" r="2.6" fill="#b8780f" opacity="0.7" />
      <circle cx="28" cy="26" r="3.2" fill="#b8780f" opacity="0.6" />
      <circle cx="25" cy="33" r="2" fill="#b8780f" opacity="0.6" />
    </svg>
  )
}
