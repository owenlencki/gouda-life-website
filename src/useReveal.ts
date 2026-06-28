import { useEffect } from 'react'

/* Reveals `.reveal` elements as they enter the viewport. Uses a
   rAF-throttled scroll check (rather than IntersectionObserver) so
   that anchor-link jumps which skip past sections still reveal the
   content that was scrolled over. One-shot per element; skipped
   entirely under reduced motion. */
export function useReveal() {
  useEffect(() => {
    const els = new Set(document.querySelectorAll<HTMLElement>('.reveal'))
    if (els.size === 0) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      els.forEach((el) => el.classList.add('is-visible'))
      return
    }

    let ticking = false
    const reveal = () => {
      ticking = false
      const trigger = window.innerHeight * 0.9
      els.forEach((el) => {
        if (el.getBoundingClientRect().top < trigger) {
          el.classList.add('is-visible')
          els.delete(el)
        }
      })
    }
    const onScroll = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(reveal)
      }
    }

    reveal() // initial paint
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
