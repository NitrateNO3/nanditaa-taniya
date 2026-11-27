import { useEffect } from 'react'

/**
 * One motion system for the whole site. Everything moves by the same rules.
 * - reveal / lines / words: enter animations via IntersectionObserver
 * - [data-stagger]: auto-numbers children (--i) for cascading delays
 * - scroll engine (rAF): --p progress, [data-draw] line-draw, .question pin, [data-parallax]
 * - pointer: [data-tilt] portrait tilt, [data-magnetic] buttons
 * Fully disabled under prefers-reduced-motion (content shown immediately).
 */
export default function useMotion() {
  useEffect(() => {
    const root = document.documentElement
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(pointer: fine)').matches
    const clamp = (n, a, b) => Math.max(a, Math.min(b, n))

    // Lenis smooth/momentum scroll — the premium "weighted" feel (native scroll still drives --p etc.)
    let lenis, lenisRaf
    const LenisCls = window.Lenis && (window.Lenis.default || window.Lenis)
    if (!reduce && typeof LenisCls === 'function') {
      lenis = new LenisCls({ lerp: 0.1, smoothWheel: true, wheelMultiplier: 1 })
      const step = (t) => { lenis.raf(t); lenisRaf = requestAnimationFrame(step) }
      lenisRaf = requestAnimationFrame(step)
      // smooth the on-page anchor jumps (nav) too
      document.querySelectorAll('a[href^="#"]').forEach((a) => {
        a.addEventListener('click', (e) => {
          const id = a.getAttribute('href')
          if (id && id.length > 1) {
            const t = document.querySelector(id)
            if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -80 }) }
          }
        })
      })
    }

    // 1 — reveal observer
    const revealEls = document.querySelectorAll('.reveal, .lines, .words, .fade-in')
    let io
    if (reduce) {
      revealEls.forEach((el) => el.classList.add('in'))
    } else {
      io = new IntersectionObserver(
        (entries) => entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
        }),
        { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
      )
      revealEls.forEach((el) => io.observe(el))
    }

    // 2 — auto stagger
    document.querySelectorAll('[data-stagger]').forEach((group) => {
      group.querySelectorAll(':scope > .reveal, :scope .stagger-item').forEach((k, i) => {
        k.style.setProperty('--i', i)
      })
    })

    // 3 — scroll engine
    const drawEls = [...document.querySelectorAll('[data-draw]')]
    const parallaxEls = [...document.querySelectorAll('[data-parallax]')]
    const question = document.querySelector('.question')
    let ticking = false

    const update = () => {
      ticking = false
      const vh = window.innerHeight
      const docH = document.documentElement.scrollHeight - vh
      root.style.setProperty('--p', docH > 0 ? (window.scrollY / docH).toFixed(4) : '0')

      for (const el of drawEls) {
        const r = el.getBoundingClientRect()
        const prog = clamp((vh * 0.82 - r.top) / (r.height * 0.92), 0, 1)
        el.style.setProperty('--draw', prog.toFixed(3))
      }
      for (const el of parallaxEls) {
        const amt = parseFloat(el.dataset.parallax) || 0
        const r = el.getBoundingClientRect()
        const rel = (r.top + r.height / 2 - vh / 2) / vh
        el.style.setProperty('--py', (rel * amt).toFixed(1) + 'px')
      }
      if (question) {
        const r = question.getBoundingClientRect()
        const total = question.offsetHeight - vh
        question.style.setProperty('--qp', total > 0 ? clamp(-r.top / total, 0, 1).toFixed(3) : '0')
      }
    }

    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update) } }

    if (reduce) {
      drawEls.forEach((el) => el.style.setProperty('--draw', '1'))
    } else {
      update()
      window.addEventListener('scroll', onScroll, { passive: true })
      window.addEventListener('resize', onScroll, { passive: true })
    }

    // 4 — pointer tilt
    const tiltZones = [...document.querySelectorAll('[data-tilt]')]
    const onTilt = (e) => {
      const z = e.currentTarget, r = z.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width - 0.5
      const y = (e.clientY - r.top) / r.height - 0.5
      z.style.setProperty('--tx', (x * 9).toFixed(2) + 'deg')
      z.style.setProperty('--ty', (-y * 9).toFixed(2) + 'deg')
    }
    const onTiltLeave = (e) => {
      e.currentTarget.style.setProperty('--tx', '0deg')
      e.currentTarget.style.setProperty('--ty', '0deg')
    }

    // 5 — magnetic
    const magnets = [...document.querySelectorAll('[data-magnetic]')]
    const onMag = (e) => {
      const m = e.currentTarget, r = m.getBoundingClientRect()
      m.style.setProperty('--mx', ((e.clientX - r.left - r.width / 2) * 0.3).toFixed(1) + 'px')
      m.style.setProperty('--my', ((e.clientY - r.top - r.height / 2) * 0.4).toFixed(1) + 'px')
    }
    const onMagLeave = (e) => {
      e.currentTarget.style.setProperty('--mx', '0px')
      e.currentTarget.style.setProperty('--my', '0px')
    }

    if (!reduce && fine) {
      tiltZones.forEach((z) => { z.addEventListener('mousemove', onTilt); z.addEventListener('mouseleave', onTiltLeave) })
      magnets.forEach((m) => { m.addEventListener('mousemove', onMag); m.addEventListener('mouseleave', onMagLeave) })
    }

    return () => {
      lenis && lenis.destroy()
      lenisRaf && cancelAnimationFrame(lenisRaf)
      io && io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      tiltZones.forEach((z) => { z.removeEventListener('mousemove', onTilt); z.removeEventListener('mouseleave', onTiltLeave) })
      magnets.forEach((m) => { m.removeEventListener('mousemove', onMag); m.removeEventListener('mouseleave', onMagLeave) })
    }
  }, [])
}
