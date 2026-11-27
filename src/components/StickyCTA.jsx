import { useEffect, useState } from 'react'
import { Arrow } from './icons.jsx'

export default function StickyCTA() {
  const [past, setPast] = useState(false)
  const [atEnd, setAtEnd] = useState(false)

  useEffect(() => {
    const hero = document.getElementById('top')
    const invite = document.getElementById('invite')
    const o1 = new IntersectionObserver(([e]) => setPast(!e.isIntersecting), { threshold: 0 })
    const o2 = new IntersectionObserver(([e]) => setAtEnd(e.isIntersecting), { threshold: 0.12 })
    if (hero) o1.observe(hero)
    if (invite) o2.observe(invite)
    return () => { o1.disconnect(); o2.disconnect() }
  }, [])

  const show = past && !atEnd

  return (
    <a
      className={`sticky-cta${show ? ' is-in' : ''}`}
      href="#invite"
      data-cursor="Invite"
      aria-hidden={!show}
      tabIndex={show ? 0 : -1}
    >
      Invite her to speak <Arrow />
    </a>
  )
}
