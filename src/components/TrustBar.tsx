import { Star, Hand, MapPin, Sparkles } from 'lucide-react'

const ITEMS = [
  { icon: Star, label: 'Loved on Google & Yelp' },
  { icon: Hand, label: 'Taste before you buy' },
  { icon: Sparkles, label: 'Wisconsin-made favorites' },
  { icon: MapPin, label: 'Downtown Waupaca' },
]

export default function TrustBar() {
  return (
    <section className="trustbar" aria-label="Why locals love us">
      <div className="container-page trustbar__row">
        {ITEMS.map(({ icon: Icon, label }) => (
          <div key={label} className="trustbar__item">
            <Icon size={18} strokeWidth={2.4} aria-hidden="true" />
            <span>{label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
