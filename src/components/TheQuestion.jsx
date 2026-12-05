import { useEffect, useRef } from 'react'
import { Button, Chapter, Split } from './ui.jsx'

// Chapter 02. The question she asked herself, set as a single dark plate on
// the paper: the question large, then her answer and the invitation beneath.
export default function TheQuestion() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="question" id="turning" ref={root} aria-label="The turning point">
      <div className="wrap">
        <div className="q-plate">
          <span className="q-mark" aria-hidden="true">?</span>

          <div className="story-top" data-reveal>
            <Chapter n="02">The turning point</Chapter>
            <span className="story-rule" aria-hidden="true" />
            <span className="story-count" aria-hidden="true">Chapter two</span>
          </div>

          <p className="q-lead" data-reveal>
            <span aria-hidden="true" />
            Until, quietly, something in me began to ask &mdash;
          </p>

          <div className="q-body">
            <span className="q-quote" aria-hidden="true">&ldquo;</span>
            <div className="q-title-wrap">
              <Split className="mega q-title" text="What do I do _now?_" />
              <svg className="q-underline" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
                <path pathLength="1" d="M6 26 C 110 6, 210 36, 320 18 S 520 8, 594 22" />
              </svg>
            </div>
          </div>

          <div className="q-foot">
            <p className="q-know" data-reveal>
              I know what it is to look at your life and ask that question.
            </p>
            <div className="q-why" data-reveal>
              <p>That is why I speak.</p>
              <Button href="#invite">Invite her to speak</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
