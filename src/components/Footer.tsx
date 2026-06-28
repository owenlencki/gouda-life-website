import { Phone, MapPin, Facebook, Instagram, Clock } from 'lucide-react'
import { business, hours } from '../content'

export default function Footer() {
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })

  return (
    <footer className="site-footer">
      <div className="container-page site-footer__grid">
        <div className="site-footer__brand">
          <span className="brand__name brand__name--lg">The Gouda Life</span>
          <p className="site-footer__blurb">
            Waupaca's only cheese shop. Hand-cut artisan cheese, wine &amp; spirits,
            grazing tables, and gifts on Main Street.
          </p>
          <div className="site-footer__social">
            <a href={business.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <Facebook size={20} aria-hidden="true" />
            </a>
            <a href={business.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <Instagram size={20} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__head">Visit Us</h3>
          <a
            className="site-footer__line"
            href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <MapPin size={16} aria-hidden="true" />
            <span>
              {business.address.street}
              <br />
              {business.address.city}, {business.address.state} {business.address.zip}
            </span>
          </a>
          <a className="site-footer__line" href={business.phoneHref}>
            <Phone size={16} aria-hidden="true" />
            {business.phone}
          </a>
        </div>

        <div className="site-footer__col">
          <h3 className="site-footer__head">
            <Clock size={16} aria-hidden="true" /> Hours
          </h3>
          <ul className="site-footer__hours">
            {hours.map((h) => (
              <li key={h.day} className={h.day === today ? 'is-today' : ''}>
                <span>{h.day}</span>
                <span>{h.open}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-page site-footer__base">
        <p>
          © {new Date().getFullYear()} {business.fullName}. All rights reserved.
        </p>
        <p className="site-footer__nap">
          {business.fullName} · {business.address.street}, {business.address.city},{' '}
          {business.address.state} {business.address.zip} · {business.phone}
        </p>
      </div>
    </footer>
  )
}
