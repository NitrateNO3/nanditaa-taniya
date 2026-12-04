import { useEffect } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger, prefersReducedMotion } from '../lib/motion.js'

// Weighted momentum scrolling, kept in lockstep with ScrollTrigger, plus
// smooth in-page anchor jumps. Native scrolling under reduced motion.
export default function useSmoothScroll() {
  useEffect(() => {
    const reduce = prefersReducedMotion()
    let lenis
    let tick

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.1, smoothWheel: true })
      lenis.on('scroll', ScrollTrigger.update)
      tick = (t) => lenis.raf(t * 1000)
      gsap.ticker.add(tick)
      gsap.ticker.lagSmoothing(0)
    }

    const onClick = (e) => {
      const a = e.target.closest('a[href^="#"]')
      if (!a) return
      const id = a.getAttribute('href')
      const target = id.length > 1 && document.querySelector(id)
      if (!target) return
      e.preventDefault()
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 })
      else target.scrollIntoView()
      history.replaceState(null, '', id)
    }
    document.addEventListener('click', onClick)

    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)

    return () => {
      document.removeEventListener('click', onClick)
      window.removeEventListener('load', refresh)
      if (tick) gsap.ticker.remove(tick)
      lenis?.destroy()
    }
  }, [])
}
