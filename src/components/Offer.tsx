import { offers } from '../content'

export default function Offer() {
  return (
    <section id="offer" className="section offer" aria-labelledby="offer-heading">
      <div className="container-page">
        <header className="section-head reveal">
          <p className="eyebrow section-head__eyebrow">What we do</p>
          <h2 id="offer-heading" className="display-lg">
            Four good reasons to stop in
          </h2>
          <p className="section-head__sub">
            Part cheese counter, part bottle shop, part gift boutique, all under one
            warm Main Street roof.
          </p>
        </header>

        <div className="offer__grid">
          {offers.map((o, i) => (
            <article
              key={o.title}
              className={`offer-card reveal offer-card--${i % 2 === 0 ? 'wide' : 'narrow'}`}
            >
              <div className="offer-card__media">
                <img src={o.image} alt={o.alt} loading="lazy" width={900} height={675} />
              </div>
              <div className="offer-card__body">
                <h3 className="offer-card__title">{o.title}</h3>
                <p className="offer-card__text">{o.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
