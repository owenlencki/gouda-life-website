import { gallery } from '../content'

export default function Gallery() {
  return (
    <section className="section gallery" aria-labelledby="gallery-heading">
      <div className="container-page">
        <header className="section-head section-head--center reveal">
          <p className="eyebrow section-head__eyebrow">Inside the shop</p>
          <h2 id="gallery-heading" className="display-lg">
            A few good-looking reasons to visit
          </h2>
        </header>
      </div>

      <div className="gallery__strip" role="list">
        {gallery.map((p, i) => (
          <figure
            key={p.src}
            role="listitem"
            className={`gallery__item reveal gallery__item--${(i % 5) + 1}`}
          >
            <img src={p.src} alt={p.alt} loading="lazy" width={1000} height={750} />
          </figure>
        ))}
      </div>
    </section>
  )
}
