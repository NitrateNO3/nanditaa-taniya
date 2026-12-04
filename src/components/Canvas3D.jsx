import { useEffect, useRef } from 'react'
import { prefersReducedMotion } from '../lib/motion.js'

// Mounts a WebGL scene ({ render(t), resize(), dispose() }) into a div.
// Renders only while on screen; one still frame under reduced motion;
// silently yields to the CSS fallback if WebGL is unavailable.
// `load` is a dynamic import of a scene module, so three.js stays out of the
// first paint's bundle.
export default function Canvas3D({ load, className = '' }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    let cleanup = () => {}
    let cancelled = false

    load().then(({ default: create }) => {
      if (cancelled) return
      let scene
      try {
        scene = create(el)
      } catch {
        el.classList.add('no-webgl')
        return
      }

      const reduce = prefersReducedMotion()
      const start = performance.now()
      let raf = 0
      let running = false
      const loop = (now) => {
        scene.render((now - start) / 1000)
        raf = requestAnimationFrame(loop)
      }
      const io = new IntersectionObserver(([e]) => {
        if (e.isIntersecting && !running && !reduce) {
          running = true
          raf = requestAnimationFrame(loop)
        } else if (!e.isIntersecting && running) {
          running = false
          cancelAnimationFrame(raf)
        }
      })
      io.observe(el)
      const ro = new ResizeObserver(() => { scene.resize(); if (!running) scene.render(3) })
      ro.observe(el)
      scene.render(3)

      cleanup = () => {
        cancelAnimationFrame(raf)
        io.disconnect()
        ro.disconnect()
        scene.dispose()
      }
    }).catch(() => el.classList.add('no-webgl'))

    return () => { cancelled = true; cleanup() }
  }, [load])

  return <div ref={ref} className={`canvas3d ${className}`} aria-hidden="true" />
}
