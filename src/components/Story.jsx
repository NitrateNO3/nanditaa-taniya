import { useEffect, useLayoutEffect, useRef } from 'react'
import { earlyLife } from '../content/home.js'
import { gsap, prefersReducedMotion } from '../lib/motion.js'
import { Chapter, Split } from './ui.jsx'

const BODY =
  'I married young, became a mother early, and never finished college. For years, my whole world was my family and my home — a handful of roles that held my days.'

// Chapter 01, on paper. Her words light up as you read down the page, while
// the four "edges" of her early life orbit the home they revolved around.
export default function Story() {
  const root = useRef(null)
  const orbit = useRef(null)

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

  // pseudo-3D orbit: labels travel an inclined ring, scaling with depth
  useEffect(() => {
    const el = orbit.current
    const items = [...el.querySelectorAll('.orbit-item')]
    const place = (t) => {
      const rx = el.clientWidth * 0.46
      const ry = el.clientHeight * 0.2
      items.forEach((it, i) => {
        const a = t * 0.28 + (i / items.length) * Math.PI * 2
        const depth = Math.sin(a) // -1 back … 1 front
        const x = Math.cos(a) * rx
        const y = depth * ry
        it.style.transform = `translate(-50%, -50%) translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${(0.78 + depth * 0.22).toFixed(3)})`
        it.style.opacity = (0.5 + (depth + 1) * 0.25).toFixed(2)
        it.style.zIndex = depth > 0 ? 3 : 1
      })
    }
    place(0.9)
    if (prefersReducedMotion()) return
    let raf = 0
    let on = false
    const start = performance.now()
    const loop = (now) => { place((now - start) / 1000 + 0.9); raf = requestAnimationFrame(loop) }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop) }
      else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf) }
    })
    io.observe(el)
    return () => { cancelAnimationFrame(raf); io.disconnect() }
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

        <div className="orbit" ref={orbit} role="img" aria-label="Her early life: married young, a mother early, never finished college — home was the whole world.">
          <span className="orbit-ring" aria-hidden="true" />
          <span className="orbit-ring r2" aria-hidden="true" />
          <span className="orbit-core" aria-hidden="true"><em>my family<br />&amp; my home</em></span>
          {earlyLife.map((e) => <span className="orbit-item" aria-hidden="true" key={e}>{e}</span>)}
        </div>
      </div>

      <p className="story-turn" aria-label="Until, quietly, something in me began to ask —">
        <span aria-hidden="true">Until, quietly, something in me began to ask &mdash;</span>
      </p>
    </section>
  )
}
