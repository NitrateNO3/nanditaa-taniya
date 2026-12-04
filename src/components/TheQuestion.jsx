import { useLayoutEffect, useRef } from 'react'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { Button, Chapter } from './ui.jsx'

const WORDS = ['What', 'do I', 'do']

// Chapter 02. The page stops and the question comes at you, one word at a
// time, out of the dark — then "now?" lands and stays.
export default function TheQuestion() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const fly = gsap.utils.toArray('.q-word')
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: root.current, start: 'top top', end: '+=260%', pin: '.q-stage', scrub: 0.6 },
      })
      gsap.set(fly, { z: -2600, opacity: 0 })
      gsap.set('.q-now', { z: -2600, opacity: 0 })
      gsap.set('.q-answer > *', { y: 40, autoAlpha: 0 })
      gsap.set('.q-glow', { scale: 0.3, opacity: 0 })

      fly.forEach((w, i) => {
        tl.to(w, { z: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, i * 1.1)
          .to(w, { z: 900, opacity: 0, duration: 0.42, ease: 'power2.in' }, i * 1.1 + 0.72)
      })
      const at = fly.length * 1.1
      tl.to('.q-glow', { scale: 1, opacity: 1, duration: 1.6 }, at - 0.2)
        .to('.q-now', { z: 0, opacity: 1, duration: 1.2, ease: 'power3.out' }, at)
        .to('.q-now', { yPercent: -38, scale: 0.72, duration: 1 }, at + 1.3)
        .to('.q-answer > *', { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.25 }, at + 1.5)
        .to({}, { duration: 0.6 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="question" id="turning" ref={root} aria-label="The turning point">
      <div className="q-stage">
        <span className="q-glow" aria-hidden="true" />
        <div className="q-chapter"><Chapter n="02">The turning point</Chapter></div>

        <h2 className="q-scene" aria-label="What do I do now?">
          {WORDS.map((w, i) => <span className="q-word" aria-hidden="true" key={i}>{w}</span>)}
          <span className="q-now" aria-hidden="true">
            <span className="q-now-pre">What do I do</span>
            <em>now?</em>
          </span>
        </h2>

        <div className="q-answer">
          <p>
            I know what it is to look at your life and ask that question.{' '}
            <em>That is why I speak.</em>
          </p>
          <Button href="#invite">Invite her to speak</Button>
        </div>
      </div>
    </section>
  )
}
