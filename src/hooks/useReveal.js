import { useEffect } from 'react'

// Adds `.in` to every `.reveal` element the first time it enters the viewport.
// The CSS only hides `.reveal` when <html> carries `.js-reveal`, so content is
// always visible without JavaScript or under prefers-reduced-motion.
export default function useReveal() {
  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce || !('IntersectionObserver' in window)) return

    const els = document.querySelectorAll('.reveal')
    document.documentElement.classList.add('js-reveal')
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    els.forEach((el) => io.observe(el))
    return () => {
      io.disconnect()
      document.documentElement.classList.remove('js-reveal')
    }
  }, [])
}
