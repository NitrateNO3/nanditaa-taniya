import { useEffect, useRef } from 'react'
import { gsap } from '../lib/motion.js'

// House lights down: a short count, then the curtain lifts on the stage.
export default function Preloader({ onDone }) {
  const root = useRef(null)
  const num = useRef(null)

  useEffect(() => {
    const count = { v: 0 }
    document.documentElement.classList.add('is-loading')
    const tl = gsap.timeline({
      onComplete: () => {
        document.documentElement.classList.remove('is-loading')
        onDone()
      },
    })
    tl.to(count, {
      v: 100,
      duration: 1.25,
      ease: 'power2.inOut',
      onUpdate: () => { if (num.current) num.current.textContent = String(Math.round(count.v)).padStart(3, '0') },
    })
      .to('.pre-name span', { yPercent: -110, duration: 0.55, ease: 'power3.in', stagger: 0.04 }, '-=0.1')
      .to(root.current, { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.25')
    return () => {
      tl.kill()
      document.documentElement.classList.remove('is-loading')
    }
  }, [onDone])

  return (
    <div className="preloader" ref={root} aria-hidden="true">
      <p className="pre-name"><span>Nandita</span> <span>Thakur</span></p>
      <p className="pre-num" ref={num}>000</p>
    </div>
  )
}
