import { useEffect } from 'react'

// Adds `.in` to any `.reveal` or `.lines` element when it scrolls into view,
// triggering fade-ups and the masked line-rise animations.
export default function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .lines')
    if (!('IntersectionObserver' in window) || !els.length) {
      els.forEach((el) => el.classList.add('in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.16, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
