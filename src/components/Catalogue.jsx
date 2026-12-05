import { useCallback, useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Reveal from './Reveal'

const Arrow = ({ dir }) => (
  <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden className={dir === 'l' ? 'rotate-180' : ''}>
    <path d="M0 7H20M14 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)

const pad = (n) => String(n).padStart(2, '0')

/**
 * Shared catalogue engine.
 * Carousel: 4-up horizontal strip, arrows, drag with inertia, scrubbable progress bar.
 * Index: the same cards in a vertical grid (4 per row on desktop), loaded in batches while scrolling.
 */
export default function Catalogue({
  items,
  total,
  dark = false,
  card,
  noun = 'plates',
  batch = 8,
  hasMore = false,
  isLoadingMore = false,
  onLoadMore = null,
  resetKey = null,
  toolbarAction = null,
  toolbarDrawer = null,
  drawerOpen = false,
  loading = false,
  statusNode = null,
}) {
  const [searchParams, setSearchParams] = useSearchParams()
  const mode = searchParams.get('view') === 'index' ? 'v' : 'h'
  const setMode = (m) => {
    const next = new URLSearchParams(searchParams)
    if (m === 'v') next.set('view', 'index')
    else next.delete('view')
    setSearchParams(next, { replace: true })
  }

  const [visible, setVisible] = useState(batch)
  const [showTop, setShowTop] = useState(false)
  const [dragging, setDragging] = useState(false)
  const [edges, setEdges] = useState({ start: true, end: false })
  const root = useRef(null)
  const scroller = useRef(null)
  const grid = useRef(null)
  const sentinel = useRef(null)
  const track = useRef(null)
  const thumbEl = useRef(null)
  const counterEl = useRef(null)
  const scrubbing = useRef(false)
  const scrubTarget = useRef(null)

  const externalPaging = typeof onLoadMore === 'function'
  const totalCount = total ?? items.length
  const shown = externalPaging ? items : items.slice(0, visible)
  const canLoadMore = externalPaging ? hasMore : visible < items.length

  const getTrackMetrics = useCallback(
    (el) => {
      const first = el.firstElementChild
      const stepWidth = first ? first.getBoundingClientRect().width + 24 : el.clientWidth / 4
      const remaining = Math.max(0, totalCount - shown.length)
      const fullWidth = el.scrollWidth + remaining * stepWidth
      const fullMax = Math.max(0, fullWidth - el.clientWidth)
      return { fullWidth, fullMax }
    },
    [totalCount, shown.length],
  )

  /* ---------- carousel progress + horizontal batch load (zero React re-renders while dragging) ---------- */
  const update = useCallback(() => {
    const el = scroller.current
    if (!el) return
    const { fullWidth, fullMax } = getTrackMetrics(el)
    const max = el.scrollWidth - el.clientWidth
    const progress = fullMax > 0 ? Math.min(1, Math.max(0, el.scrollLeft / fullMax)) : 0
    const thumb = Math.max(0.06, Math.min(1, el.clientWidth / fullWidth))
    const index = Math.min(totalCount, Math.round(progress * Math.max(0, totalCount - 1)) + 1)

    if (thumbEl.current) {
      thumbEl.current.style.width = thumb * 100 + '%'
      thumbEl.current.style.left = progress * (1 - thumb) * 100 + '%'
    }
    if (counterEl.current) {
      counterEl.current.textContent = pad(index)
    }
    if (track.current) {
      track.current.setAttribute('aria-valuenow', String(index))
    }

    const start = progress < 0.01
    const end = progress > 0.99 && !canLoadMore
    setEdges((prev) => (prev.start === start && prev.end === end ? prev : { start, end }))

    if (mode === 'h' && max - el.scrollLeft < 450 && canLoadMore && !isLoadingMore) {
      if (externalPaging) onLoadMore()
      else setVisible((v) => Math.min(items.length, v + batch))
    }
  }, [getTrackMetrics, totalCount, mode, canLoadMore, isLoadingMore, externalPaging, onLoadMore, items.length, batch])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update, mode])

  /* ---------- reset the catalogue ---------- */
  const prevResetKey = useRef(resetKey)
  useEffect(() => {
    if (prevResetKey.current === resetKey) return
    prevResetKey.current = resetKey
    scrubTarget.current = null
    if (scroller.current) scroller.current.scrollLeft = 0
    if (mode === 'v' && root.current) {
      const top = root.current.getBoundingClientRect().top
      if (top < 64) {
        window.scrollTo({ top: Math.max(0, window.scrollY + top - 64), behavior: 'smooth' })
      }
    }
    update()
  }, [resetKey, update, mode])

  /* ---------- keep advancing if user scrubbed past currently loaded cards ---------- */
  useEffect(() => {
    const el = scroller.current
    if (mode !== 'h' || !el || scrubTarget.current === null) return
    const max = el.scrollWidth - el.clientWidth
    el.scrollLeft = Math.min(scrubTarget.current, max)
    if (max >= scrubTarget.current || !canLoadMore) {
      scrubTarget.current = null
    }
  }, [mode, shown.length, canLoadMore])

  const drag = useRef({ down: false, moved: false, suppress: false, x: 0, left: 0, lastX: 0, lastT: 0, v: 0, raf: 0 })

  const step = (dir) => {
    const el = scroller.current
    if (!el) return
    scrubTarget.current = null
    cancelAnimationFrame(drag.current.raf)
    const first = el.firstElementChild
    const w = first ? first.getBoundingClientRect().width + 24 : el.clientWidth * 0.6
    el.scrollBy({ left: dir * w, behavior: 'smooth' })
  }

  /* ---------- scrubbable progress bar ---------- */
  const scrubTo = useCallback(
    (clientX) => {
      const el = scroller.current
      const tr = track.current
      if (!el || !tr) return
      cancelAnimationFrame(drag.current.raf)
      const rect = tr.getBoundingClientRect()
      const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
      const { fullMax } = getTrackMetrics(el)
      const target = ratio * fullMax
      scrubTarget.current = target
      el.scrollLeft = Math.min(target, el.scrollWidth - el.clientWidth)
    },
    [getTrackMetrics],
  )

  /* ---------- click-and-drag with inertia (mouse only; touch scrolls natively) ---------- */
  const onDown = (e) => {
    const el = scroller.current
    if (!el || e.pointerType !== 'mouse' || e.button !== 0) return
    scrubTarget.current = null
    const d = drag.current
    cancelAnimationFrame(d.raf)
    Object.assign(d, { down: true, moved: false, x: e.clientX, left: el.scrollLeft, lastX: e.clientX, lastT: performance.now(), v: 0 })
  }
  const onMove = (e) => {
    const el = scroller.current
    const d = drag.current
    if (!el || !d.down) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 5) {
      d.moved = true
      el.setPointerCapture(e.pointerId)
      setDragging(true)
    }
    if (!d.moved) return
    el.scrollLeft = d.left - dx
    const now = performance.now()
    const dt = now - d.lastT
    if (dt > 0) d.v = 0.75 * d.v + 0.25 * ((d.lastX - e.clientX) / dt)
    d.lastX = e.clientX
    d.lastT = now
  }
  const onUp = (e) => {
    const el = scroller.current
    const d = drag.current
    if (!el || !d.down) return
    d.down = false
    if (!d.moved) return
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    setDragging(false)
    d.suppress = true
    setTimeout(() => (d.suppress = false), 60)
    let v = performance.now() - d.lastT > 90 ? 0 : d.v
    let last = performance.now()
    const tick = (t) => {
      const dt = Math.min(t - last, 40)
      last = t
      const before = el.scrollLeft
      el.scrollLeft += v * dt
      v *= Math.exp(-dt / 320)
      if (Math.abs(v) > 0.02 && el.scrollLeft !== before) d.raf = requestAnimationFrame(tick)
    }
    if (Math.abs(v) > 0.05) d.raf = requestAnimationFrame(tick)
  }

  /* ---------- index mode: load more as the end approaches ---------- */
  useEffect(() => {
    if (mode !== 'v' || !canLoadMore || isLoadingMore) return
    const check = () => {
      const el = sentinel.current
      if (el && el.getBoundingClientRect().top < window.innerHeight + 700) {
        if (externalPaging) onLoadMore()
        else setVisible((v) => Math.min(items.length, v + batch))
      }
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [mode, canLoadMore, isLoadingMore, externalPaging, onLoadMore, items.length, batch, shown.length])

  /* ---------- index mode: back-to-top once the first row has left the screen ---------- */
  useEffect(() => {
    if (mode !== 'v') {
      setShowTop(false)
      return
    }
    const check = () => {
      const g = grid.current
      if (!g || !g.children.length) return
      const first = g.children[0].getBoundingClientRect()
      let bottom = first.bottom
      for (let i = 1; i < Math.min(g.children.length, 4); i++) {
        const r = g.children[i].getBoundingClientRect()
        if (r.top < first.top + 80) bottom = Math.max(bottom, r.bottom)
      }
      setShowTop(bottom < 64 + window.innerHeight * 0.15)
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
    }
  }, [mode, shown.length])

  const fg = dark ? 'text-paper' : 'text-ink'
  const btn = dark ? 'bg-paper text-ink hover:bg-vermilion hover:text-cream' : 'bg-ink text-paper hover:bg-vermilion'
  const atStart = edges.start
  const atEnd = edges.end
  const line = 'color-mix(in srgb, currentColor 30%, transparent)'

  const toggle = (m, label, text, icon) => (
    <button
      type="button"
      onClick={() => setMode(m)}
      aria-pressed={mode === m}
      aria-label={label}
      className={`flex h-10 items-center gap-2 px-4 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
        mode === m ? (dark ? 'bg-paper text-ink' : 'bg-ink text-paper') : 'opacity-70 hover:opacity-100'
      }`}
    >
      {icon}
      <span className="hidden sm:inline">{text}</span>
    </button>
  )

  return (
    <div ref={root} className={fg}>
      {/* Toolbar: sits at the top of the listing; sticks in Index mode so the toggle is always reachable */}
      <div
        className={`z-30 border-y backdrop-blur-md ${
          mode === 'v' ? (drawerOpen ? 'relative md:sticky md:top-16' : 'sticky top-16') : 'relative'
        }`}
        style={{ borderColor: line, background: dark ? 'rgba(15,27,61,.9)' : 'rgba(241,232,212,.9)' }}
      >
        <div className="flex h-[60px] items-center justify-between gap-4 px-[var(--gutter)]">
          <div className="flex items-center gap-4 font-mono text-[11px] uppercase tracking-[0.16em]">
            <span>{loading ? `Loading ${noun}…` : `${pad(totalCount)} ${noun}`}</span>
            <span className="hidden opacity-50 sm:inline">{mode === 'h' ? 'Drag or use the arrows' : 'Scroll to browse'}</span>
          </div>
          <div className="flex items-center gap-3">
            {toolbarAction}
            <div className="flex border" style={{ borderColor: 'color-mix(in srgb, currentColor 55%, transparent)' }}>
              {toggle(
                'h',
                'Horizontal carousel',
                'Carousel',
                <svg width="18" height="12" viewBox="0 0 18 12" aria-hidden>
                  <rect x=".75" y=".75" width="4.5" height="10.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="7.25" y=".75" width="4.5" height="10.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="13.75" y=".75" width="3.5" height="10.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>,
              )}
              {toggle(
                'v',
                'Vertical grid',
                'Index',
                <svg width="16" height="14" viewBox="0 0 16 14" aria-hidden>
                  <rect x=".75" y=".75" width="6" height="5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="9.25" y=".75" width="6" height="5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <rect x=".75" y="8.25" width="6" height="5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="9.25" y="8.25" width="6" height="5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>,
              )}
            </div>
          </div>
        </div>
        {toolbarDrawer}
      </div>

      {statusNode ? (
        statusNode
      ) : mode === 'h' ? (
        <div className="relative pt-8" key="h">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => step(-1)}
            disabled={atStart}
            className={`absolute left-[calc(var(--gutter)/2-26px)] top-[42%] z-20 flex h-[52px] w-[52px] items-center justify-center shadow-[4px_4px_0_0_rgba(15,27,61,0.25)] transition-all disabled:pointer-events-none disabled:opacity-0 max-md:left-2 ${btn}`}
          >
            <Arrow dir="l" />
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => step(1)}
            disabled={atEnd}
            className={`absolute right-[calc(var(--gutter)/2-26px)] top-[42%] z-20 flex h-[52px] w-[52px] items-center justify-center shadow-[4px_4px_0_0_rgba(15,27,61,0.25)] transition-all disabled:pointer-events-none disabled:opacity-0 max-md:right-2 ${btn}`}
          >
            <Arrow dir="r" />
          </button>
          <div
            ref={scroller}
            onScroll={update}
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onClickCapture={(e) => {
              if (drag.current.suppress) {
                e.stopPropagation()
                e.preventDefault()
              }
            }}
            className={`no-scrollbar flex select-none gap-6 overflow-x-auto px-[var(--gutter)] pb-8 pt-2 ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
          >
            {shown.map((it, i) => (
              <Reveal key={it.id} className="w-[78%] shrink-0 sm:w-[calc((100%-24px)/2.3)] lg:w-[calc((100%-72px)/4)]">
                {card(it, i)}
              </Reveal>
            ))}
            <div className="w-px shrink-0" aria-hidden />
          </div>
          <div className="flex items-center gap-5 px-[var(--gutter)] pb-2 pt-2">
            <div className="font-mono text-[12px] tabular-nums tracking-[0.12em]">
              <span ref={counterEl}>01</span>
              <span className="opacity-50"> / {pad(totalCount)}</span>
            </div>
            <div
              ref={track}
              role="slider"
              tabIndex={0}
              aria-label="Catalogue scroll position"
              aria-valuemin={1}
              aria-valuemax={totalCount}
              aria-valuenow={1}
              onPointerDown={(e) => {
                if (e.button !== 0) return
                scrubbing.current = true
                e.currentTarget.setPointerCapture(e.pointerId)
                scrubTo(e.clientX)
              }}
              onPointerMove={(e) => {
                if (scrubbing.current) scrubTo(e.clientX)
              }}
              onPointerUp={(e) => {
                if (!scrubbing.current) return
                scrubbing.current = false
                if (e.currentTarget.hasPointerCapture(e.pointerId)) e.currentTarget.releasePointerCapture(e.pointerId)
              }}
              onPointerCancel={() => {
                scrubbing.current = false
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowRight') step(1)
                if (e.key === 'ArrowLeft') step(-1)
              }}
              className="group relative flex-1 cursor-pointer select-none py-3"
            >
              <div
                className="relative h-[3px] w-full transition-[height] group-hover:h-[5px]"
                style={{ background: 'color-mix(in srgb, currentColor 18%, transparent)' }}
              >
                <div ref={thumbEl} className="absolute top-0 h-full bg-vermilion" style={{ width: '25%', left: '0%' }} />
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="px-[var(--gutter)] pb-6 pt-8" key="v">
          <div ref={grid} className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((it, i) => (
              <Reveal key={it.id}>{card(it, i)}</Reveal>
            ))}
          </div>
          <div
            ref={sentinel}
            className="mt-12 flex h-10 items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] opacity-60"
          >
            {canLoadMore || isLoadingMore
              ? `Loading more ${noun} (${pad(shown.length)} / ${pad(totalCount)})…`
              : `End of the catalogue · ${pad(totalCount)} ${noun}`}
          </div>
        </div>
      )}

      {showTop && (
        <button
          type="button"
          aria-label="Back to top"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className={`pop fixed bottom-6 right-6 z-40 flex h-[60px] w-[60px] flex-col items-center justify-center gap-1 border font-mono text-[9px] uppercase tracking-[0.18em] shadow-[5px_5px_0_0_#E8512B] transition-colors hover:bg-vermilion hover:text-cream md:bottom-8 md:right-8 ${
            dark ? 'border-paper bg-paper text-ink' : 'border-ink bg-ink text-paper'
          }`}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden>
            <path d="M8 15V2M2 8l6-6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
          </svg>
          Top
        </button>
      )}
    </div>
  )
}
