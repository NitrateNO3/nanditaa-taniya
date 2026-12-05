import { useLayoutEffect, useRef } from 'react'
import { takeaways } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import useTilt from '../hooks/useTilt.js'
import { Split } from './ui.jsx'

// What the audience leaves with: one statement, then three plates side by
// side that tip up into place once and lean toward the pointer.
export default function Takeaways() {
  const root = useRef(null)
  useTilt(root, { selector: '.take-in', max: 6 })

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.take', {
        rotationX: -38,
        y: 70,
        opacity: 0,
        transformOrigin: '50% 100%',
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.take-row', start: 'top 86%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section takeaways on-paper" id="takeaways" ref={root} aria-label="What the audience leaves with">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <p className="label">What the audience leaves with</p>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Three things</span>
        </div>

        <Split className="mega take-title" text="An honest story — and something _real_ to take away." />

        <ol className="take-row">
          {takeaways.map((it, i) => (
            <li className="take" key={it.k}>
              <div className={`take-in tone-${i}`}>
                <span className="take-n" aria-hidden="true">{it.k}</span>
                <h3>{it.t}</h3>
                <p>{it.b}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
