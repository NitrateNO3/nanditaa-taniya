import { useLayoutEffect, useRef } from 'react'
import { credentials } from '../content/home.js'
import { gsap, prefersReducedMotion, asset } from '../lib/motion.js'
import useTilt from '../hooks/useTilt.js'
import Canvas3D from './Canvas3D.jsx'
import { Button, Seal, Split } from './ui.jsx'

const loadScene = () => import('../lib/ribbonScene.js')
const TITLE = ['Life after', 'a setback can', 'still be _your own._']

export default function Hero({ ready }) {
  const root = useRef(null)
  const plate = useRef(null)
  useTilt(plate, { max: 7 })

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.hero-title .w > span')
      const soft = gsap.utils.toArray('[data-hero]')
      gsap.set(words, { transformPerspective: 700, yPercent: 120, rotationX: -80, opacity: 0, transformOrigin: '50% 100%' })
      gsap.set(soft, { y: 30, autoAlpha: 0 })
      gsap.set('.hero-frame', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 0 0)' })
      gsap.set('.hero-frame img', { scale: 1.35 })
      gsap.set('.hero-canvas', { autoAlpha: 0 })
      if (!ready) return

      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .to('.hero-canvas', { autoAlpha: 1, duration: 2 }, 0)
        .to(words, { yPercent: 0, rotationX: 0, opacity: 1, duration: 1.3, stagger: 0.06 }, 0.05)
        .to('.hero-frame', { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 0 0)', duration: 1.5, ease: 'power3.inOut' }, 0.15)
        .to('.hero-frame img', { scale: 1, duration: 2.1, ease: 'power3.out' }, 0.15)
        .to(soft, { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, 0.7)

      // leaving the stage: type and portrait drift apart in depth
      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero-title', { yPercent: -18, ease: 'none' }, 0)
        .to('.hero-plate', { yPercent: 10, ease: 'none' }, 0)
        .to('.hero-frame img', { yPercent: -8, ease: 'none' }, 0)
    }, root)
    return () => ctx.revert()
  }, [ready])

  return (
    <section className="hero" id="top" ref={root}>
      <Canvas3D load={loadScene} className="hero-canvas" />
      <span className="hero-spot" aria-hidden="true" />

      <div className="wrap hero-grid">
        <p className="hero-kicker" data-hero>
          <span className="dot" aria-hidden="true" />
          Motivational speaker for women <i aria-hidden="true">&mdash;</i> Author of <em>Silent Screams</em>
        </p>

        <h1 className="hero-title" aria-label="Life after a setback can still be your own.">
          {TITLE.map((line) => [
            <Split as="span" className="hl" decorative data-manual text={line} key={line} />,
            ' ',
          ])}
        </h1>

        <figure className="hero-plate">
          <div className="hero-tilt" ref={plate}>
            <span className="hero-halo" aria-hidden="true" />
            <div className="hero-frame">
              <img
                src={asset('img/nandita-stage-1100.webp')}
                srcSet={`${asset('img/nandita-stage-640.webp')} 640w, ${asset('img/nandita-stage-1100.webp')} 1100w`}
                sizes="(max-width: 900px) 72vw, 30vw"
                width="1100"
                height="1511"
                alt="Portrait of Nandita Thakur"
                fetchpriority="high"
              />
            </div>
            <figcaption className="hero-caption" data-hero>
              <strong>Nandita Thakur</strong>
              <span>Speaker &middot; Entrepreneur &middot; Author</span>
            </figcaption>
            <Seal href="#invite" className="hero-seal" />
          </div>
        </figure>

        <div className="hero-foot">
          <p className="hero-sub" data-hero>
            Honest keynotes that help women rebuild self-belief, independence and a life
            of their own — after life hasn&rsquo;t gone to plan.
          </p>
          <div className="hero-cta" data-hero>
            <Button href="#invite">Invite her to speak</Button>
            <a className="ghostlink" href="#story">Hear her story</a>
          </div>
        </div>
      </div>

      <div className="wrap">
        <dl className="credits" data-hero>
          {credentials.map((c) => (
            <div className="credit" key={c.role}>
              <dt>{c.role}</dt>
              <dd>{c.fact}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
