import { useLayoutEffect, useRef } from 'react'
import { earlyLife } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { Chapter, Split } from './ui.jsx'

const BODY =
  'I married young, became a mother early, and never finished college. For years, my whole world was my family and my home — a handful of roles that held my days.'

// Chapter 01, on paper. Her words light up as you read down the page, beside
// the four "edges" of her early life.
export default function Story() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.story-body .rw', { opacity: 0.14 }, {
        opacity: 1,
        stagger: 0.1,
        ease: 'none',
        scrollTrigger: { trigger: '.story-body', start: 'top 78%', end: 'bottom 45%', scrub: true },
      })
      gsap.from('.story-turn', {
        xPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.story-turn', start: 'top bottom', end: 'bottom top', scrub: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section story on-paper" id="story" ref={root}>
      <div className="wrap story-grid">
        <div className="story-head">
          <Chapter n="01" data-reveal>Where it begins</Chapter>
          <Split className="mega" text="For years, my world had _edges._" />
        </div>

        <p className="story-body" aria-label={BODY}>
          {BODY.split(' ').map((w, i) => <span className="rw" aria-hidden="true" key={i}>{w} </span>)}
        </p>

        <ul className="edges" aria-label="Her early life">
          {earlyLife.map((e, i) => (
            <li key={e} data-reveal><span aria-hidden="true">0{i + 1}</span>{e}</li>
          ))}
        </ul>
      </div>

      <p className="story-turn" aria-label="Until, quietly, something in me began to ask —">
        <span aria-hidden="true">Until, quietly, something in me began to ask &mdash;</span>
      </p>
    </section>
  )
}
