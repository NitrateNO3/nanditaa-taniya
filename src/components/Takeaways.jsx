import { useLayoutEffect, useRef } from 'react'
import { takeaways } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { Split } from './ui.jsx'

// What the audience leaves with: three cards that stack as you scroll,
// each one settling back in depth as the next arrives.
export default function Takeaways() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray('.stack-card')
      cards.slice(0, -1).forEach((card, i) => {
        gsap.to(card.querySelector('.stack-in'), {
          scale: 0.9 - (cards.length - 2 - i) * 0.03,
          rotationX: -8,
          filter: 'brightness(0.78)',
          transformOrigin: '50% 0%',
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top 85%', end: 'top 25%', scrub: true },
        })
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section takeaways on-paper" id="takeaways" ref={root} aria-label="What the audience leaves with">
      <div className="wrap takeaways-grid">
        <div className="takeaways-head">
          <p className="label" data-reveal>What the audience leaves with</p>
          <Split className="mega mega-sm" text="An honest story — and something _real_ to take away." />
        </div>

        <div className="stack">
          {takeaways.map((it, i) => (
            <article className="stack-card" key={it.k} style={{ '--i': i }}>
              <div className={`stack-in tone-${i}`}>
                <span className="stack-n" aria-hidden="true">{it.k}</span>
                <h3>{it.t}</h3>
                <p>{it.b}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
