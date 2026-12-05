import { useCallback, useEffect, useRef, useState } from 'react'

export default function AtlasAlert({ title, message, onClose, duration = 2000 }) {
  const [leaving, setLeaving] = useState(false)
  const closeRef = useRef(onClose)
  const exitTimer = useRef(null)

  useEffect(() => {
    closeRef.current = onClose
  }, [onClose])

  const dismiss = useCallback(() => {
    if (exitTimer.current) return
    setLeaving(true)
    exitTimer.current = setTimeout(() => closeRef.current(), 220)
  }, [])

  useEffect(() => {
    const stayTimer = setTimeout(dismiss, duration)
    const onKey = (e) => {
      if (e.key === 'Escape') dismiss()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(stayTimer)
      clearTimeout(exitTimer.current)
      window.removeEventListener('keydown', onKey)
    }
  }, [duration, dismiss])

  return (
    <div className="pointer-events-none fixed inset-x-0 top-20 z-50 flex justify-center px-4">
       <div
            role="alert"
            className={`pointer-events-auto flex w-full max-w-[480px] items-start justify-between gap-4 border border-ink border-l-4 border-l-vermilion bg-cream p-5 text-ink shadow-[6px_6px_0_0_#E8512B] ${
            leaving ? 'drop-out' : 'drop'
            }`}
            >
        <div>
          <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">Notice · Missing item</div>
          <h2 className="mt-1 font-display text-[26px] leading-tight">{title}</h2>
          <p className="mt-1.5 text-[14px] leading-snug text-ink/80">{message}</p>
        </div>
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close alert"
          className="shrink-0 border border-ink bg-ink px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-vermilion hover:text-cream"
        >
          Close
        </button>
      </div>
    </div>
  )
}