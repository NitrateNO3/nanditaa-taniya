import { useEffect } from 'react'

// Simple custom cursor: a small copper dot that trails the pointer and grows
// into a clean ring over interactive elements. No labels. Fine-pointer only.
export default function CursorFX() {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const dot = document.createElement('div')
    dot.className = 'cursorfx'
    document.body.appendChild(dot)

    const interactive = 'a, button, input, select, textarea, label, [data-cursor], .th-opt, .faq-q'
    let tx = innerWidth / 2, ty = innerHeight / 2, x = tx, y = ty, raf

    const loop = () => {
      x += (tx - x) * 0.22; y += (ty - y) * 0.22
      dot.style.transform = `translate(${x}px, ${y}px)`
      raf = requestAnimationFrame(loop)
    }
    const onMove = (e) => { tx = e.clientX; ty = e.clientY; dot.classList.add('on') }
    const onOver = (e) => { dot.classList.toggle('hover', !!e.target.closest(interactive)) }
    const onLeave = () => dot.classList.remove('on')

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseleave', onLeave)
      dot.remove()
    }
  }, [])
  return null
}
