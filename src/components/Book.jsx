import { useLayoutEffect, useRef } from 'react'
import { AMAZON_URL } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { Button, Chapter, Split } from './ui.jsx'

// Chapter 06. A true 3D book (cover, spine, page block) that turns to face
// you as you scroll past it.
export default function Book() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.fromTo('.book3d', { rotationY: -58, rotationX: 8 }, {
        rotationY: 22,
        rotationX: 2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'bottom 30%', scrub: 0.8 },
      })
      gsap.to('.book-float', { y: -14, duration: 3, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="section book on-paper" id="book" ref={root}>
      <span className="book-word" aria-hidden="true">Silent Screams</span>
      <div className="wrap book-grid">
        <div className="book-stage">
          <div className="book-float">
            {/* Typographic stand-in: swap .book-front's contents for the real jacket image when available. */}
            <div className="book3d" role="img" aria-label="Silent Screams, a memoir by Nandita Thakur">
              <div className="book-face book-front">
                <span className="book-mark" aria-hidden="true" />
                <span className="book-title">Silent<br />Screams</span>
                <span className="book-rule" aria-hidden="true" />
                <span className="book-sub">A memoir</span>
                <span className="book-author">Nandita Thakur</span>
              </div>
              <div className="book-face book-back" aria-hidden="true" />
              <div className="book-face book-spine" aria-hidden="true"><span>Silent Screams &nbsp;·&nbsp; Nandita Thakur</span></div>
              <div className="book-face book-pages" aria-hidden="true" />
              <div className="book-face book-top" aria-hidden="true" />
            </div>
          </div>
          <span className="book-shadow" aria-hidden="true" />
        </div>

        <div className="book-copy">
          <Chapter n="06" data-reveal>Silent Screams</Chapter>
          <Split className="mega" text="I gave the silence _words._" />
          <p className="lead" data-reveal>
            I wrote <i>Silent Screams</i> to put difficult experiences into words, and to
            find some closure. Writing it is part of why I can speak openly about hard
            things today.
          </p>
          <ul className="chips" data-reveal>
            <li>Memoir</li>
            <li>Written by Nandita</li>
            <li>On Amazon</li>
          </ul>
          <div data-reveal>
            <Button href={AMAZON_URL} target="_blank" rel="noopener noreferrer" variant="ink">Read it on Amazon</Button>
          </div>
        </div>
      </div>
    </section>
  )
}
