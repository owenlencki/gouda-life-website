import { story } from '../content'

export default function Story() {
  return (
    <section id="story" className="section story" aria-labelledby="story-heading">
      <div className="container-page story__grid">
        <div className="story__media reveal">
          <img
            src={story.image}
            alt={story.imageAlt}
            loading="lazy"
            width={1300}
            height={866}
          />
          <span className="story__badge">Est. on Main St.</span>
        </div>

        <div className="story__copy reveal">
          <p className="eyebrow section-head__eyebrow">{story.eyebrow}</p>
          <h2 id="story-heading" className="display-lg">
            {story.heading}
          </h2>
          {story.body.map((p) => (
            <p key={p.slice(0, 24)} className="story__para">
              {p}
            </p>
          ))}

          <blockquote className="story__quote">
            <p>“{story.quote}”</p>
            <cite>{story.quoteAttribution}</cite>
          </blockquote>
        </div>
      </div>
    </section>
  )
}
