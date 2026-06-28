import { MapPin, Phone, Star, MousePointerClick } from 'lucide-react'
import { business, reviewMeta, heroPhoto } from '../content'
import InteractiveCheese from './InteractiveCheese'

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-heading">
      <div className="container-page hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">
            Waupaca's only cheese shop · Main Street
          </p>
          <h1 id="hero-heading" className="display-xl hero__title">
            Live the <span className="hero__title-accent">Gouda</span> Life
          </h1>
          <p className="hero__sub">
            Hand-cut artisan cheese, fine wine &amp; craft spirits, and showstopping
            grazing tables, all from a little shop on Main Street in Waupaca. Walk in for
            a sample, leave with a board worth bragging about.
          </p>

          <div className="hero__actions">
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <MapPin size={18} strokeWidth={2.5} aria-hidden="true" />
              Get Directions
            </a>
            <a href={business.phoneHref} className="btn btn-on-ink-ghost">
              <Phone size={18} strokeWidth={2.5} aria-hidden="true" />
              {business.phone}
            </a>
          </div>

          <figure className="hero__trust">
            <span className="hero__stars" aria-label="Five star review">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={18} fill="currentColor" strokeWidth={0} aria-hidden="true" />
              ))}
            </span>
            <blockquote className="hero__quote">“{reviewMeta.heroQuote}”</blockquote>
            <figcaption className="hero__quote-by">
              {reviewMeta.heroQuoteAuthor} · {reviewMeta.platforms.split(' ')[0]} review
            </figcaption>
          </figure>
        </div>

        <div className="hero__stage">
          <img
            className="hero__stage-photo"
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            width={1100}
            height={1100}
          />
          <div className="hero__stage-veil" aria-hidden="true" />
          <div className="hero__toy">
            <InteractiveCheese />
          </div>
          <span className="hero__nudge">
            <MousePointerClick size={16} aria-hidden="true" />
            Click the cheese!
          </span>
        </div>
      </div>
    </section>
  )
}
