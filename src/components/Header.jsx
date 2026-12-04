import { useEffect, useState } from 'react'
import { navLinks } from '../content/home.js'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')
  const [hidden, setHidden] = useState(false)

  // hide on scroll down, return on scroll up
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setHidden(y > 400 && y > last)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const map = { story: 'story', turning: 'story', rebuild: 'story', singing: 'story', themes: 'themes', takeaways: 'themes', rooms: 'themes', book: 'book', invite: 'invite' }
    const sections = Object.keys(map).map((id) => document.getElementById(id)).filter(Boolean)
    if (!sections.length || !('IntersectionObserver' in window)) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(map[e.target.id]) }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', menuOpen)
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.classList.remove('menu-open')
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className={`site-header${hidden && !menuOpen ? ' is-hidden' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="pill">
        <a className="brand" href="#top" onClick={close} aria-label="Nandita Thakur — home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-word">Nandita Thakur</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navLinks.map((l) => (
            <a key={l.id} className="navlink" href={l.href} aria-current={active === l.id ? 'true' : undefined}>
              {l.label}
            </a>
          ))}
        </nav>

        <a className="pill-cta" href="#invite" onClick={close}>Invite her <span>to speak</span></a>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <i /><i />
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!menuOpen}>
        <nav className="mobile-menu-in" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <a key={l.id} className="m-link" href={l.href} onClick={close} style={{ '--i': i }}>
              <span className="m-link-n">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
