import { Hand, Slice, ShoppingBag } from 'lucide-react'

const STEPS = [
  {
    icon: Hand,
    title: 'Point at anything',
    body: 'See a wedge you don’t recognize? Perfect. That’s usually the good stuff.',
  },
  {
    icon: Slice,
    title: 'We cut you a taste',
    body: 'No commitment, no pressure. Try it right there at the counter, wine glass optional.',
  },
  {
    icon: ShoppingBag,
    title: 'Take home a winner',
    body: 'Found your new favorite? We’ll wrap it up and build the board to go with it.',
  },
]

export default function PlaySection() {
  return (
    <section id="play" className="section play" aria-labelledby="play-heading">
      <div className="container-page">
        <div className="play__head reveal">
          <p className="eyebrow play__eyebrow">The Sample Bar</p>
          <h2 id="play-heading" className="display-lg play__title">
            Taste before you buy. <span className="play__title-accent">Always.</span>
          </h2>
          <p className="play__sub">
            “People may be apt to try something new if they can actually taste it.” It’s
            the whole idea behind the shop, and the most fun way to find your next
            favorite cheese.
          </p>
        </div>

        <ol className="play__steps">
          {STEPS.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="play__step reveal">
              <span className="play__step-num" aria-hidden="true">
                {i + 1}
              </span>
              <span className="play__step-icon" aria-hidden="true">
                <Icon size={26} strokeWidth={2.2} />
              </span>
              <h3 className="play__step-title">{title}</h3>
              <p className="play__step-body">{body}</p>
            </li>
          ))}
        </ol>

        <p className="play__nudge">
          Psst… the cheese up top bites back. Go ahead, give it a click. 🧀
        </p>
      </div>
    </section>
  )
}
