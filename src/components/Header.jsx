import { useEffect, useState } from 'react'
import { navLinks } from '../content/home.js'
import { Button } from './ui.jsx'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the nav link for the section currently in view. "Her story"
  // covers chapters 01–04, so those sections map back to it.
  useEffect(() => {
    const map = { story: 'story', turning: 'story', rebuild: 'story', singing: 'story', themes: 'themes', rooms: 'themes', book: 'book', invite: 'invite' }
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
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    const onKey = (e) => { if (e.key === 'Escape') setMenuOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const close = () => setMenuOpen(false)

  return (
    <header className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' is-open' : ''}`}>
      <div className="wrap header-row">
        <a className="brand" href="#top" onClick={close} aria-label="Nandita Thakur — home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-word">Nandita Thakur</span>
        </a>

        <nav className="nav" aria-label="Primary">
          {navLinks.map((l) => (
            <a
              key={l.id}
              className="navlink"
              href={l.href}
              aria-current={active === l.id ? 'true' : undefined}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Button href="#invite" className="header-cta">Invite her to speak</Button>

        <button
          className="menu-toggle"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="menu-toggle-label">{menuOpen ? 'Close' : 'Menu'}</span>
          <span className="menu-toggle-icon" aria-hidden="true"><i /><i /></span>
        </button>
      </div>

      <div className="mobile-menu" id="mobile-menu" hidden={!menuOpen}>
        <nav className="wrap mobile-menu-in" aria-label="Mobile">
          {navLinks.map((l, i) => (
            <a key={l.id} className="m-link" href={l.href} onClick={close} style={{ '--i': i }}>
              <span className="m-link-n">{String(i + 1).padStart(2, '0')}</span>
              {l.label}
            </a>
          ))}
          <Button href="#invite" onClick={close} className="m-cta">Invite her to speak</Button>
        </nav>
      </div>
    </header>
  )
}
