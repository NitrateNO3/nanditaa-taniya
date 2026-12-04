import { useEffect, useRef } from 'react'
import { Button, Chapter, Split } from './ui.jsx'

// Chapter 02. One plain question on a warm block of colour — the line she
// asked herself, underlined by hand.
export default function TheQuestion() {
  const root = useRef(null)

  useEffect(() => {
    const el = root.current
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { el.classList.add('is-in'); io.disconnect() }
    }, { threshold: 0.45 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className="question" id="turning" ref={root} aria-label="The turning point">
      <div className="wrap q-in">
        <Chapter n="02" data-reveal>The turning point</Chapter>

        <div className="q-title-wrap">
          <Split className="mega q-title" text="What do I do _now?_" />
          <svg className="q-underline" viewBox="0 0 600 40" preserveAspectRatio="none" aria-hidden="true">
            <path pathLength="1" d="M6 26 C 110 6, 210 36, 320 18 S 520 8, 594 22" />
          </svg>
        </div>

        <div className="q-answer" data-reveal>
          <p>
            I know what it is to look at your life and ask that question.{' '}
            <em>That is why I speak.</em>
          </p>
          <Button href="#invite" variant="ivory">Invite her to speak</Button>
        </div>
      </div>
    </section>
  )
}
