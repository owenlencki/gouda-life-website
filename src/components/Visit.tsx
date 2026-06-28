import { useState } from 'react'
import { Phone, MapPin, Clock, Mail, Navigation } from 'lucide-react'
import { business, hours, hoursNote, story } from '../content'

export default function Visit() {
  const [mapOn, setMapOn] = useState(false)
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long' })
  const directions = `https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`

  return (
    <section id="visit" className="section visit" aria-labelledby="visit-heading">
      <div className="container-page visit__grid">
        <div className="visit__info reveal">
          <p className="eyebrow section-head__eyebrow">Come say cheese</p>
          <h2 id="visit-heading" className="display-lg">
            Find us on Main Street
          </h2>

          <ul className="visit__lines">
            <li>
              <MapPin size={20} strokeWidth={2.2} aria-hidden="true" />
              <a href={directions} target="_blank" rel="noopener noreferrer">
                {business.address.street}, {business.address.city}, {business.address.state}{' '}
                {business.address.zip}
              </a>
            </li>
            <li>
              <Phone size={20} strokeWidth={2.2} aria-hidden="true" />
              <a href={business.phoneHref}>{business.phone}</a>
            </li>
            <li>
              <Mail size={20} strokeWidth={2.2} aria-hidden="true" />
              <a href={`mailto:${business.email}`}>{business.email}</a>
            </li>
          </ul>

          <div className="visit__hours">
            <h3 className="visit__hours-head">
              <Clock size={18} strokeWidth={2.4} aria-hidden="true" /> Hours
            </h3>
            <ul>
              {hours.map((h) => (
                <li
                  key={h.day}
                  className={`${h.day === today ? 'is-today' : ''}${
                    h.closed ? ' is-closed' : ''
                  }`}
                >
                  <span>{h.day}</span>
                  <span>{h.open}</span>
                </li>
              ))}
            </ul>
            <p className="visit__hours-note">{hoursNote}</p>
          </div>

          <a href={directions} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <Navigation size={18} strokeWidth={2.5} aria-hidden="true" />
            Get Directions
          </a>

          <p className="visit__areas">
            Proudly serving {business.areasServed.slice(0, -1).join(', ')} &amp;{' '}
            {business.areasServed[business.areasServed.length - 1]}.
          </p>
        </div>

        <div className="visit__map reveal">
          {mapOn ? (
            <iframe
              title={`Map to ${business.fullName}`}
              src={`https://www.google.com/maps?q=${business.mapsQuery}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="visit__map-frame"
            />
          ) : (
            <button
              type="button"
              className="visit__map-facade"
              onClick={() => setMapOn(true)}
              aria-label="Load the interactive map"
            >
              <img src={story.image} alt="" aria-hidden="true" loading="lazy" width={1300} height={866} />
              <span className="visit__map-pin">
                <MapPin size={26} strokeWidth={2.4} aria-hidden="true" />
                Tap to load map
              </span>
            </button>
          )}
        </div>
      </div>
    </section>
  )
}
