import { Star, Quote, MapPin } from 'lucide-react'
import { reviews, reviewMeta, business } from '../content'

export default function Reviews() {
  return (
    <section id="reviews" className="section reviews" aria-labelledby="reviews-heading">
      <div className="container-page">
        <header className="section-head section-head--center reveal">
          <p className="eyebrow section-head__eyebrow">Kind words</p>
          <h2 id="reviews-heading" className="display-lg">
            Waupaca keeps coming back
          </h2>
          <p className="section-head__sub">
            Real reviews from {reviewMeta.platforms}. Here are a few of our favorites.
          </p>
        </header>

        <div className="reviews__grid">
          {reviews.map((r) => (
            <figure key={r.author} className="review-card reveal">
              <Quote className="review-card__mark" size={28} aria-hidden="true" />
              <div
                className="review-card__stars"
                aria-label={`${r.rating} out of 5 stars`}
              >
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star
                    key={i}
                    size={16}
                    aria-hidden="true"
                    fill={i < r.rating ? 'currentColor' : 'none'}
                    strokeWidth={i < r.rating ? 0 : 1.5}
                  />
                ))}
              </div>
              <blockquote className="review-card__text">{r.text}</blockquote>
              <figcaption className="review-card__by">
                <span className="review-card__author">{r.author}</span>
                <span className="review-card__platform">{r.platform}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="reviews__cta reveal">
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${business.mapsQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            <MapPin size={18} strokeWidth={2.5} aria-hidden="true" />
            Come see for yourself
          </a>
        </div>
      </div>
    </section>
  )
}
