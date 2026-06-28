import { Phone, Navigation } from 'lucide-react'
import { business } from '../content'

/* Persistent thumb-zone action bar - mobile only. */
export default function MobileCallBar() {
  return (
    <div className="mobile-callbar" role="region" aria-label="Quick contact">
      <a href={business.phoneHref} className="mobile-callbar__btn mobile-callbar__btn--ghost">
        <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
        Call
      </a>
      <a
        href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mobile-callbar__btn mobile-callbar__btn--primary"
      >
        <Navigation size={18} strokeWidth={2.5} aria-hidden="true" />
        Directions
      </a>
    </div>
  )
}
