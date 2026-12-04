import { useEffect, useRef } from 'react'

/**
 * Scroll reveal using the shared `pop` animation. Each element reveals once;
 * elements entering together cascade in reading order with a short stagger.
 */
let io = null

function observer() {
  if (!io) {
    io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => {
            const ka = Math.floor(a.boundingClientRect.top / 120) * 100000 + a.boundingClientRect.left
            const kb = Math.floor(b.boundingClientRect.top / 120) * 100000 + b.boundingClientRect.left
            return ka - kb
          })
        seen.forEach((e, i) => {
          const el = e.target
          el.style.animationDelay = Math.min(i * 55, 220) + 'ms'
          el.setAttribute('data-in', '')
          io.unobserve(el)
        })
      },
      { threshold: 0.06, rootMargin: '0px 0px -3% 0px' },
    )
  }
  return io
}

export default function Reveal({ children, className = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || el.hasAttribute('data-in')) return
    const o = observer()
    o.observe(el)
    return () => o.unobserve(el)
  }, [])
  return (
    <div ref={ref} className={`reveal flex flex-col ${className}`}>
      {children}
    </div>
  )
}
