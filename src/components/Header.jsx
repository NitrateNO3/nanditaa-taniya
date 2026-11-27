import { useEffect, useState } from 'react'

const LINKS = [
  { href: '#story', label: 'Her story', id: 'story' },
  { href: '#themes', label: 'Speaking', id: 'themes' },
  { href: '#book', label: 'The Book', id: 'book' },
  { href: '#invite', label: 'Contact', id: 'invite' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) }),
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="wrap">
        <a className="brand" href="#top" onClick={() => setMenuOpen(false)} aria-label="Nandita Speaks — home">
          <span className="brand-mark" aria-hidden="true" />
          <span className="brand-word">Nandita</span>
        </a>
        <nav className="nav" aria-label="Primary">
          {LINKS.map((l) => (
            <a key={l.id} className={`navlink ${active === l.id ? 'active' : ''}`} href={l.href}>{l.label}</a>
          ))}
          <a className="btn nav-cta" href="#invite">Invite her to speak</a>
          <button
            className={`menu-toggle ${menuOpen ? 'open' : ''}`}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          ><span /><span /><span /></button>
        </nav>
      </div>
      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <a key={l.id} className="m-link" href={l.href} onClick={() => setMenuOpen(false)}>{l.label}</a>
        ))}
        <a className="btn" href="#invite" onClick={() => setMenuOpen(false)}>Invite her to speak</a>
      </div>
    </header>
  )
}
