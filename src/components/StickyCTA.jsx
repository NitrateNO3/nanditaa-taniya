import { useEffect, useState } from 'react'
import { Arrow } from './ui.jsx'

// Small screens only (the desktop header already carries the CTA):
// a bottom bar that appears after the hero and steps aside at the form.
export default function StickyCTA() {
  const [past, setPast] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const hero = document.getElementById('top')
    const invite = document.getElementById('invite')
    const o1 = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { threshold: 0 })
    const o2 = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting || e.boundingClientRect.top < 0), { threshold: 0 })
    if (hero) o1.observe(hero)
    if (invite) o2.observe(invite)
    return () => { o1.disconnect(); o2.disconnect() }
  }, [])

  const show = past && !atEnd

  return (
    <a
      className={`sticky-cta${show ? ' is-in' : ''}`}
      href="#invite"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
    >
      <span>Invite her to speak</span>
      <Arrow />
    </a>
  )
}
