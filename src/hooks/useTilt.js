import { useEffect } from 'react'
import { gsap, prefersReducedMotion, finePointer } from '../lib/motion.js'

// 3D tilt toward the pointer, with a light that follows it (--mx / --my).
// Pass a ref to one element, or a ref to a container plus a child selector.
export default function useTilt(ref, { max = 10, selector } = {}) {
  useEffect(() => {
    if (prefersReducedMotion() || !finePointer() || !ref.current) return
    const els = selector ? [...ref.current.querySelectorAll(selector)] : [ref.current]
    const cleanups = els.map((el) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' })
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' })
      gsap.set(el, { transformPerspective: 1100, transformStyle: 'preserve-3d' })
      const move = (e) => {
        const r = el.getBoundingClientRect()
        const x = (e.clientX - r.left) / r.width
        const y = (e.clientY - r.top) / r.height
        ry((x - 0.5) * max * 2)
        rx((0.5 - y) * max * 2)
        el.style.setProperty('--mx', `${x * 100}%`)
        el.style.setProperty('--my', `${y * 100}%`)
      }
      const leave = () => { rx(0); ry(0) }
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', leave)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', leave)
      }
    })
    return () => cleanups.forEach((c) => c())
  }, [ref, max, selector])
}
