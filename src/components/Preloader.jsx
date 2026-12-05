import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion.js'

const letters = (word) => Array.from(word).map((c, i) => <i key={i}>{c}</i>)

// The introduction: her mark, her name written in letter by letter, a fine
// rule, and the line she stands for — then the page opens like a pair of doors.
export default function Preloader({ onDone }) {
  const root = useRef(null)

  useEffect(() => {
    document.documentElement.classList.add('is-loading')
    let cancelled = false
    const ctx = gsap.context(() => {
      gsap.set('.pre-mark', { autoAlpha: 0, y: 14, scale: 0.9 })
      gsap.set('.pre-word i', { yPercent: 115 })
      gsap.set('.pre-rule', { scaleX: 0 })
      gsap.set(['.pre-tag', '.pre-line'], { autoAlpha: 0, y: 12 })

      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: 'power3.out' },
        onComplete: () => {
          document.documentElement.classList.remove('is-loading')
          onDone()
        },
      })
        .to('.pre-mark', { autoAlpha: 1, y: 0, scale: 1, duration: 0.7 }, 0.15)
        .to('.pre-word i', { yPercent: 0, duration: 0.9, stagger: 0.045, ease: 'power4.out' }, 0.35)
        .to('.pre-rule', { scaleX: 1, duration: 0.9, ease: 'power2.inOut' }, 0.9)
        .to('.pre-tag', { autoAlpha: 1, y: 0, duration: 0.6 }, 1.25)
        .to('.pre-line', { autoAlpha: 1, y: 0, duration: 0.7 }, 1.5)
        .to('.pre-in', { autoAlpha: 0, y: -24, duration: 0.5, ease: 'power2.in' }, 2.85)
        .to('.pre-panel.top', { yPercent: -101, duration: 1, ease: 'power4.inOut' }, 3.15)
        .to('.pre-panel.bot', { yPercent: 101, duration: 1, ease: 'power4.inOut' }, 3.15)

      // Start only once her name can be drawn in its real typeface, so the
      // letters never appear in a fallback font and then switch.
      const start = () => { if (!cancelled) tl.play() }
      const fonts = document.fonts
      if (fonts?.load) {
        Promise.race([
          Promise.all([fonts.load('400 1em "Instrument Serif"'), fonts.load('italic 400 1em "Instrument Serif"')]),
          new Promise((r) => setTimeout(r, 2500)),
        ]).then(start, start)
      } else start()
    }, root)
    return () => {
      cancelled = true
      ctx.revert()
      document.documentElement.classList.remove('is-loading')
    }
  }, [onDone])

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <span className="pre-panel top" />
      <span className="pre-panel bot" />
      <div className="pre-in">
        <span className="pre-mark" />
        <p className="pre-name">
          <span className="pre-word">{letters('Nandita')}</span>
          <span className="pre-word">{letters('Thakur')}</span>
        </p>
        <span className="pre-rule" />
        <p className="pre-tag">Speaker &middot; Entrepreneur &middot; Author</p>
        <p className="pre-line">Life after a setback can still be your own.</p>
      </div>
    </div>
  )
}
