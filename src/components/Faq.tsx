import { useState } from 'react'
import { Plus } from 'lucide-react'
import { faqs } from '../content'

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="section faq" aria-labelledby="faq-heading">
      <div className="container-page faq__inner">
        <header className="section-head section-head--center reveal">
          <p className="eyebrow section-head__eyebrow">Good to know</p>
          <h2 id="faq-heading" className="display-lg">
            Questions, answered
          </h2>
        </header>

        <ul className="faq__list reveal">
          {faqs.map((f, i) => {
            const isOpen = open === i
            return (
              <li key={f.q} className={`faq__item${isOpen ? ' is-open' : ''}`}>
                <h3>
                  <button
                    type="button"
                    className="faq__q"
                    aria-expanded={isOpen}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    <span>{f.q}</span>
                    <Plus className="faq__icon" size={22} aria-hidden="true" />
                  </button>
                </h3>
                <div className="faq__a" hidden={!isOpen}>
                  <p>{f.a}</p>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
