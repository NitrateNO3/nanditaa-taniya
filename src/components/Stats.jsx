import { useEffect, useRef } from 'react'

function CountUp({ to, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = to + suffix; return }
      let start = null
      const dur = 1100
      const step = (t) => {
        if (!start) start = t
        const p = Math.min((t - start) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.round(eased * to) + (p === 1 ? suffix : '')
        if (p < 1) requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
    }, { threshold: 0.6 })
    io.observe(el)
    return () => io.disconnect()
  }, [to, suffix])
  return <span ref={ref} className="stat-n">0</span>
}

const STATS = [
  { n: 5, label: 'Signature talk themes' },
  { n: 2, label: 'Businesses built from scratch' },
  { n: 1, label: 'Memoir — Silent Screams' },
]

export default function Stats() {
  return (
    <section className="section stats-sec" aria-label="By the numbers">
      <div className="wrap stats">
        {STATS.map((s) => (
          <div className="stat reveal" key={s.label}>
            <CountUp to={s.n} />
            <span className="stat-l">{s.label}</span>
          </div>
        ))}
        <div className="stat reveal">
          <span className="stat-n stat-inf">&infin;</span>
          <span className="stat-l">Reasons to begin again</span>
        </div>
      </div>
    </section>
  )
}
