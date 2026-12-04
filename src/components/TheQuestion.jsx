import { useLayoutEffect, useRef } from 'react'
import { finePointer, gsap, prefersReducedMotion } from '../lib/motion.js'
import Canvas3D from './Canvas3D.jsx'
import { Button, Chapter } from './ui.jsx'

const loadScene = () => import('../lib/tunnelScene.js')

const WORDS = ['What', 'do I', 'do']
const RING = Array.from('WHAT DO I DO NOW? ✦ '.repeat(3))

// A band of type wrapped around a cylinder. `back` draws the far side, facing
// inward, so the band reads correctly as it passes behind the word.
function Ring({ back = false }) {
  return (
    <span className={`q-ring-face${back ? ' is-back' : ''}`}>
      {RING.map((c, i) => <i key={i} style={{ '--i': i }}>{c}</i>)}
    </span>
  )
}

// Chapter 02. As the section arrives the dark starts to move, and the question comes
// at you letter by letter — faster each time — until "now?" lands and the
// question keeps circling it.
export default function TheQuestion() {
  const root = useRef(null)

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const el = root.current
      const canvas = el.querySelector('.q-canvas')
      const words = gsap.utils.toArray('.q-word')
      const small = window.matchMedia('(max-width: 900px)').matches
      const warp = { v: 0.04 }
      const setWarp = () => { canvas.__warp = warp.v }
      setWarp()

      // plays once, on its own clock, when the section arrives — no pinning,
      // nothing tied to scroll position
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: 'top 40%', once: true },
      }).timeScale(1.7)

      gsap.set('.q-ch', { z: -2400, opacity: 0, rotationY: (i) => (i % 2 ? 70 : -70), rotationX: (i) => (i % 3 ? -40 : 50) })
      gsap.set('.q-now-pre', { autoAlpha: 0, y: 30 })
      gsap.set('.q-now em', { scale: 4.5, opacity: 0, rotationX: -35 })
      gsap.set('.q-ring', { opacity: 0, scale: 1.7 })
      gsap.set('.q-answer > *', { y: 40, autoAlpha: 0 })
      gsap.set('.q-glow', { scale: 0.2, opacity: 0 })
      gsap.set('.q-flash', { opacity: 0, scale: 0.2 })
      gsap.set('.q-count i', { scaleX: 0 })

      const STEP = 1.25
      words.forEach((w, i) => {
        const chars = w.querySelectorAll('.q-ch')
        const t = i * STEP
        tl.to(chars, { z: 0, opacity: 1, rotationX: 0, rotationY: 0, duration: 0.7, ease: 'power3.out', stagger: 0.05 }, t)
          .to(w, { z: 1000, opacity: 0, duration: 0.4, ease: 'power2.in' }, t + 0.85)
          .to('.q-count i', { scaleX: (i + 1) / (words.length + 1), duration: 0.5 }, t)
      })
      const at = words.length * STEP

      tl.to(warp, { v: 1, duration: at, ease: 'power2.in', onUpdate: setWarp }, 0)
        .to('.q-flash', { opacity: 1, scale: 1, duration: 0.3, ease: 'power2.in' }, at - 0.25)
        .to('.q-flash', { opacity: 0, scale: 2.4, duration: 0.9, ease: 'power2.out' }, at + 0.05)
        .to(warp, { v: 0.03, duration: 0.9, ease: 'power3.out', onUpdate: setWarp }, at)
        .to('.q-count i', { scaleX: 1, duration: 0.5 }, at)
        .to('.q-glow', { scale: 1, opacity: 1, duration: 1.2, ease: 'power2.out' }, at)
        .to('.q-now em', { scale: 1, opacity: 1, rotationX: 0, duration: 0.9, ease: 'expo.out' }, at)
        .to('.q-now-pre', { autoAlpha: 1, y: 0, duration: 0.5 }, at + 0.5)
        .to('.q-ring', { opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' }, at + 0.35)
        .to('.q-now', small ? { yPercent: -34, scale: 0.92, duration: 1 } : { yPercent: -23, scale: 0.72, duration: 1 }, at + 1.7)
        .to('.q-answer > *', { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.25 }, at + 1.9)
        .to({}, { duration: 0.7 })

      if (finePointer()) {
        const scene = el.querySelector('.q-scene')
        const rx = gsap.quickTo(scene, 'rotationX', { duration: 0.9, ease: 'power3.out' })
        const ry = gsap.quickTo(scene, 'rotationY', { duration: 0.9, ease: 'power3.out' })
        const move = (e) => {
          rx((0.5 - e.clientY / window.innerHeight) * 9)
          ry((e.clientX / window.innerWidth - 0.5) * 12)
        }
        el.addEventListener('pointermove', move)
        return () => el.removeEventListener('pointermove', move)
      }
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section className="question" id="turning" ref={root} aria-label="The turning point">
      <div className="q-stage">
        <Canvas3D load={loadScene} className="q-canvas" />
        <span className="q-glow" aria-hidden="true" />
        <span className="q-flash" aria-hidden="true" />
        <span className="q-vignette" aria-hidden="true" />
        <div className="q-chapter"><Chapter n="02">The turning point</Chapter></div>
        <span className="q-count" aria-hidden="true"><i /></span>

        <h2 className="q-scene" aria-label="What do I do now?">
          {WORDS.map((w, i) => (
            <span className="q-word" aria-hidden="true" key={i}>
              {Array.from(w).map((c, j) => (
                <span className={c === ' ' ? 'q-ch q-sp' : 'q-ch'} key={j}>{c}</span>
              ))}
            </span>
          ))}
          <span className="q-now" aria-hidden="true">
            <span className="q-now-pre">What do I do</span>
            <span className="q-now-word">
              <em>now?</em>
              <span className="q-ring">
                <span className="q-ring-spin"><Ring back /><Ring /></span>
              </span>
            </span>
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
