import { useCallback, useEffect, useRef, useState } from 'react'

/* ------------------------------------------------------------------
   The Gouda Toy - a clickable cheese character that chomps, spins,
   squashes, and showers crumbs. The hero's fun, interactive moment.
------------------------------------------------------------------ */

const PUNS = [
  'Gouda vibes!',
  "You're so Gouda!",
  'Cheesy! 🧀',
  'Chomp chomp!',
  'Brie-lliant!',
  'Feelin’ grate!',
  'Nom nom nom',
  'Extra sharp!',
  'That’s the Gouda Life',
  'Wheel-y tasty!',
  'Say cheese!',
  'Curds & whey-hey!',
]

const MILESTONES: Record<number, string> = {
  5: 'Five bites, you big cheese!',
  10: 'Ten! You’re on a roll. A cheese roll.',
  25: '25 chomps. Officially a connoisseur.',
  50: '50?! Save some for the shop. 😄',
}

type Crumb = { id: number; dx: number; dy: number; rot: number; scale: number }

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

export default function InteractiveCheese() {
  const [bites, setBites] = useState(0)
  const [rotation, setRotation] = useState(-6)
  const [chomping, setChomping] = useState(false)
  const [squish, setSquish] = useState(false)
  const [reaction, setReaction] = useState<string | null>(null)
  const [reactionKey, setReactionKey] = useState(0)
  const [crumbs, setCrumbs] = useState<Crumb[]>([])

  const crumbId = useRef(0)
  const punIndex = useRef(0)
  const bitesRef = useRef(0)
  const timers = useRef<number[]>([])

  useEffect(() => {
    const t = timers.current
    return () => t.forEach(clearTimeout)
  }, [])

  const after = (fn: () => void, ms: number) => {
    const id = window.setTimeout(fn, ms)
    timers.current.push(id)
  }

  const chomp = useCallback(() => {
    const reduced = prefersReducedMotion()
    bitesRef.current += 1
    const next = bitesRef.current
    setBites(next)

    // mouth chomp
    setChomping(true)
    after(() => setChomping(false), 230)

    // reaction text
    const msg = MILESTONES[next] ?? PUNS[punIndex.current % PUNS.length]
    punIndex.current += 1
    setReaction(msg)
    setReactionKey((k) => k + 1)

    if (reduced) return

    // squash + stretch
    setSquish(true)
    after(() => setSquish(false), 220)

    // spin a random amount, alternating direction for variety
    const dir = next % 2 === 0 ? 1 : -1
    const spin = dir * (200 + Math.floor(Math.random() * 360))
    setRotation((r) => r + spin)

    // crumb burst
    const burst: Crumb[] = Array.from({ length: 9 }, () => {
      const angle = Math.random() * Math.PI * 2
      const dist = 60 + Math.random() * 70
      return {
        id: crumbId.current++,
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 20,
        rot: (Math.random() - 0.5) * 240,
        scale: 0.6 + Math.random() * 0.8,
      }
    })
    setCrumbs((c) => [...c, ...burst])
    const ids = new Set(burst.map((b) => b.id))
    after(() => setCrumbs((c) => c.filter((b) => !ids.has(b.id))), 750)
  }, [])

  return (
    <div className="cheese-toy">
      <div className="cheese-toy__stage">
        {/* floating reaction */}
        {reaction && (
          <span key={reactionKey} className="cheese-toy__reaction" aria-hidden="true">
            {reaction}
          </span>
        )}

        {/* crumbs */}
        {crumbs.map((c) => (
          <span
            key={c.id}
            className="cheese-toy__crumb"
            aria-hidden="true"
            style={
              {
                '--dx': `${c.dx}px`,
                '--dy': `${c.dy}px`,
                '--cr': `${c.rot}deg`,
                '--cs': c.scale,
              } as React.CSSProperties
            }
          />
        ))}

        <button
          type="button"
          className="cheese-toy__button"
          onClick={chomp}
          aria-label={`Chomp the cheese. Bites taken so far: ${bites}`}
        >
          <span
            className="cheese-toy__cheese"
            style={{ transform: `rotate(${rotation}deg)` }}
          >
            <span className={`cheese-toy__squish${squish ? ' is-squish' : ''}`}>
              <CheeseSVG chomping={chomping} />
            </span>
          </span>
        </button>
      </div>

      <p className="cheese-toy__hint" aria-live="polite">
        {bites === 0 ? (
          <>Go on, give the Gouda a click 👆</>
        ) : (
          <>
            <strong>{bites}</strong> {bites === 1 ? 'bite' : 'bites'} and counting
          </>
        )}
      </p>
    </div>
  )
}

function CheeseSVG({ chomping }: { chomping: boolean }) {
  return (
    <svg
      viewBox="0 0 240 240"
      width="100%"
      height="100%"
      role="img"
      aria-label="A smiling wedge of Gouda cheese"
    >
      <defs>
        <linearGradient id="cheeseFill" x1="0" y1="0" x2="0.4" y2="1">
          <stop offset="0%" stopColor="#f6d271" />
          <stop offset="45%" stopColor="#e9b23c" />
          <stop offset="100%" stopColor="#d4951b" />
        </linearGradient>
        <linearGradient id="rindFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7a4f15" />
          <stop offset="100%" stopColor="#5d3a15" />
        </linearGradient>
        <radialGradient id="cheeseShine" cx="0.35" cy="0.28" r="0.5">
          <stop offset="0%" stopColor="#fff3cf" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#fff3cf" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* wedge body - rounded triangle */}
      <path
        d="M120 26
           C128 26 134 30 138 38
           L206 188
           C212 200 205 212 192 212
           L48 212
           C35 212 28 200 34 188
           L102 38
           C106 30 112 26 120 26 Z"
        fill="url(#cheeseFill)"
        stroke="#c07f12"
        strokeWidth="3"
      />

      {/* crust / rind along the bottom */}
      <path
        d="M44 198
           C40 205 44 212 52 212
           L188 212
           C196 212 200 205 196 198
           C150 210 90 210 44 198 Z"
        fill="url(#rindFill)"
      />

      {/* shine */}
      <path
        d="M120 26 C128 26 134 30 138 38 L206 188 C212 200 205 212 192 212 L48 212 C35 212 28 200 34 188 L102 38 C106 30 112 26 120 26 Z"
        fill="url(#cheeseShine)"
      />

      {/* holes (the cheese eyes) */}
      <circle cx="86" cy="168" r="11" fill="#c98a1c" opacity="0.55" />
      <circle cx="150" cy="150" r="14" fill="#c98a1c" opacity="0.5" />
      <circle cx="120" cy="186" r="8" fill="#c98a1c" opacity="0.5" />
      <circle cx="165" cy="185" r="7" fill="#c98a1c" opacity="0.45" />

      {/* face */}
      <g className={`cheese-face${chomping ? ' is-chomp' : ''}`}>
        {/* eyes */}
        <g>
          <ellipse cx="98" cy="104" rx="13" ry="15" fill="#fffdf8" stroke="#3c2e1c" strokeWidth="2.5" />
          <ellipse cx="142" cy="104" rx="13" ry="15" fill="#fffdf8" stroke="#3c2e1c" strokeWidth="2.5" />
          <circle className="cheese-pupil" cx="101" cy="108" r="5.5" fill="#2a2012" />
          <circle className="cheese-pupil" cx="145" cy="108" r="5.5" fill="#2a2012" />
          <circle cx="99" cy="105" r="1.8" fill="#fff" />
          <circle cx="143" cy="105" r="1.8" fill="#fff" />
        </g>

        {/* rosy cheeks */}
        <circle cx="80" cy="128" r="7" fill="#e8895a" opacity="0.4" />
        <circle cx="160" cy="128" r="7" fill="#e8895a" opacity="0.4" />

        {/* mouth: closed smile vs open chomp */}
        {chomping ? (
          <g>
            <ellipse cx="120" cy="142" rx="20" ry="17" fill="#7a3b22" />
            <path d="M104 138 q16 -12 32 0 z" fill="#fff6e6" />
            <ellipse cx="120" cy="151" rx="9" ry="6" fill="#d65a4a" />
          </g>
        ) : (
          <path
            d="M101 134 q19 22 38 0"
            fill="none"
            stroke="#3c2e1c"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        )}
      </g>
    </svg>
  )
}
