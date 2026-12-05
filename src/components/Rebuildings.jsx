import { useLayoutEffect, useRef } from 'react'
import { rebuilds } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import useTilt from '../hooks/useTilt.js'
import { Chapter, Split } from './ui.jsx'

// Chapter 03, sized to sit on one screen: the statement and its answer side
// by side, then three slabs that swing in once and tilt toward the pointer.
export default function Rebuildings() {
  const root = useRef(null)
  useTilt(root, { selector: '.slab-in', max: 7 })

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.from('.slab', {
        rotationY: -55,
        z: -260,
        opacity: 0,
        transformOrigin: '0% 50%',
        duration: 1.1,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.slabs', start: 'top 82%', once: true },
      })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section rebuild" id="rebuild" ref={root} aria-label="I have rebuilt more than once">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <Chapter n="03">Rebuilt more than once</Chapter>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Chapter three</span>
        </div>

        <div className="rebuild-head">
          <Split className="mega rebuild-title" text="Life didn’t fall apart _once._" />
          <p className="rebuild-payoff" data-reveal>
            And each time, it kept asking me to <em>begin again.</em>
          </p>
        </div>

        <ol className="slabs">
          {rebuilds.map((r) => (
            <li className="slab" key={r.n}>
              <div className="slab-in">
                <span className="slab-n" aria-hidden="true">{r.n}</span>
                <h3>{r.label}</h3>
                <p>{r.line}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
