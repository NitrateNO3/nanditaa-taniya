import { useEffect } from 'react'

// Writes overall scroll progress (0..1) to the --p CSS variable on :root,
// driving the night → dawn background. rAF-throttled, passive.
export default function useScrollProgress() {
  useEffect(() => {
    let ticking = false
    const root = document.documentElement
    const update = () => {
      const max = root.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      // ease slightly so dawn blooms later in the journey
      const eased = p * p * (3 - 2 * p)
      root.style.setProperty('--p', eased.toFixed(4))
      ticking = false
    }
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update) }
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])
}
