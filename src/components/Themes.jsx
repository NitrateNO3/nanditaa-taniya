import { useEffect, useRef, useState } from 'react'
import { topics } from '../content/home.js'
import { prefersReducedMotion } from '../lib/motion.js'
import { Arrow, Button, Chapter, Split } from './ui.jsx'

const N = topics.length
const STEP = 360 / N
const pad = (n) => String(n).padStart(2, '0')

// Chapter 05. The five themes stand on a turning 3D carousel: drag it,
// use the arrows or the arrow keys, or pick a theme from the list.
export default function Themes() {
  const [idx, setIdx] = useState(0) // unbounded, so the ring never rewinds
  const [auto, setAuto] = useState(true)
  const stage = useRef(null)
  const drag = useRef(null)
  const active = ((idx % N) + N) % N

  const go = (d) => { setAuto(false); setIdx((i) => i + d) }
  const goTo = (target) => {
    setAuto(false)
    setIdx((i) => {
      const cur = ((i % N) + N) % N
      let d = target - cur
      if (d > N / 2) d -= N
      if (d < -N / 2) d += N
      return i + d
    })
  }

  // slow auto-turn until the visitor takes over; only while on screen
  useEffect(() => {
    if (!auto || prefersReducedMotion()) return
    let timer
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = setInterval(() => setIdx((i) => i + 1), 3800)
    }, { threshold: 0.4 })
    io.observe(stage.current)
    return () => { clearInterval(timer); io.disconnect() }
  }, [auto])

  const onDown = (e) => { drag.current = e.clientX }
  const onUp = (e) => {
    if (drag.current == null) return
    const dx = e.clientX - drag.current
    drag.current = null
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1) }
  }

  return (
    <section className="section themes" id="themes">
      <div className="wrap">
        <div className="story-top" data-reveal>
          <Chapter n="05">What I carry into the room</Chapter>
          <span className="story-rule" aria-hidden="true" />
          <span className="story-count" aria-hidden="true">Chapter five</span>
        </div>
      </div>
      <div className="wrap themes-grid">
        <div className="themes-head">
          <Split className="mega" text="Five things I speak _about._" />

          <ol className="themes-list" data-reveal>
            {topics.map((t, i) => (
              <li key={t.title}>
                <button className={i === active ? 'is-active' : ''} onClick={() => goTo(i)} aria-pressed={i === active}>
                  <span>{pad(i + 1)}</span>{t.title}
                </button>
              </li>
            ))}
          </ol>

          <div data-reveal><Button href="#invite" variant="ghost">Invite her to speak</Button></div>
        </div>

        <div
          className="ring-stage"
          ref={stage}
          tabIndex={0}
          role="group"
          aria-roledescription="carousel"
          aria-label="Speaking themes"
          onKeyDown={onKey}
          onPointerDown={onDown}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          data-reveal
        >
          <div className="ring" style={{ '--turn': `${-idx * STEP}deg` }}>
            {topics.map((t, i) => (
              <article
                className={`theme-card${i === active ? ' is-active' : ''}`}
                key={t.title}
                style={{ '--a': `${i * STEP}deg` }}
                aria-hidden={i !== active}
              >
                <span className="theme-n" aria-hidden="true">{pad(i + 1)}</span>
                <p className="label">Theme {pad(i + 1)} / {pad(N)}</p>
                <h3>{t.title}</h3>
                <p className="theme-body">{t.body}</p>
              </article>
            ))}
          </div>
          <span className="ring-floor" aria-hidden="true" />

          <div className="ring-ctrl">
            <button className="round" onClick={() => go(-1)} aria-label="Previous theme"><Arrow /></button>
            <p aria-live="polite"><strong>{pad(active + 1)}</strong> / {pad(N)}</p>
            <button className="round" onClick={() => go(1)} aria-label="Next theme"><Arrow /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
