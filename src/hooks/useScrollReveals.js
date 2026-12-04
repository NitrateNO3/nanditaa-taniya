import { useLayoutEffect } from 'react'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'

// Site-wide entrance rules (everything outside the hero):
//   .split        headline words flip up in 3D, one after another
//   [data-reveal] rise and fade
// Sections with their own scroll scenes animate themselves.
export default function useScrollReveals() {
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.split:not([data-manual])').forEach((el) => {
        const words = el.querySelectorAll('.w > span')
        gsap.set(words, { transformPerspective: 700, yPercent: 115, rotationX: -75, opacity: 0, transformOrigin: '50% 100%' })
        ScrollTrigger.create({
          trigger: el,
          start: 'top 86%',
          once: true,
          onEnter: () => gsap.to(words, { yPercent: 0, rotationX: 0, opacity: 1, duration: 1.1, ease: 'power4.out', stagger: 0.055 }),
        })
      })

      gsap.set('[data-reveal]', { y: 44, autoAlpha: 0 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 90%',
        once: true,
        onEnter: (batch) => gsap.to(batch, { y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', stagger: 0.09 }),
      })
    })
    return () => ctx.revert()
  }, [])
}
