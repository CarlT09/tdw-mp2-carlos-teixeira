import { useEffect, useId, useRef } from 'react'

let orbitIo = null
function getOrbitObserver() {
  if (!orbitIo && typeof IntersectionObserver !== 'undefined') {
    orbitIo = new IntersectionObserver(
      (entries) => {
        const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
        entries.forEach((e) => {
          if (reduced || !e.isIntersecting) e.target.pauseAnimations?.()
          else e.target.unpauseAnimations?.()
        })
      },
      { threshold: 0 },
    )
  }
  return orbitIo
}

/**
 * Oblique orbit diagram: Earth, equator, tilted orbit ring and a moving satellite.
 * Orbit radius is on a log scale so LEO and GEO can share a frame.
 */
export default function OrbitDiagram({
  alt,
  incl,
  stroke = '#0F1B3D',
  accent = '#E8512B',
  earth = '#2A4BB5',
  className = '',
  speed = 1,
}) {
  const uid = useId().replace(/:/g, '')
  const svgRef = useRef(null)

  useEffect(() => {
    const el = svgRef.current
    const io = getOrbitObserver()
    if (!el || !io) return
    el.pauseAnimations?.()
    io.observe(el)
    return () => io.unobserve(el)
  }, [])

  const R = 30
  const r = R * (1.22 + (1.0 * Math.log10(Math.max(alt, 200) / 200)) / Math.log10(200))
  const ry = r * 0.27
  const rot = incl > 90 ? 180 - incl : -incl
  const dur = (5 + 12 * Math.sqrt(alt / 36000)) / speed
  const full = `M ${-r} 0 A ${r} ${ry} 0 0 1 ${r} 0 A ${r} ${ry} 0 0 1 ${-r} 0`
  const back = `M ${-r} 0 A ${r} ${ry} 0 0 1 ${r} 0`
  const front = `M ${r} 0 A ${r} ${ry} 0 0 1 ${-r} 0`
  const Dot = () => (
    <g>
      <rect x="-5" y="-2" width="10" height="4" fill={accent} stroke={stroke} strokeWidth="1" />
      <rect x="-2" y="-3" width="4" height="6" fill="#F2B52E" stroke={stroke} strokeWidth="1" />
      <animateMotion dur={`${dur}s`} repeatCount="indefinite" path={full} />
    </g>
  )
  return (
    <svg viewBox="22 22 156 156" className={className} aria-hidden>
      <defs>
        <clipPath id={uid + 'f'}>
          <rect x={-r - 12} y={0} width={2 * r + 24} height={r + 12} />
        </clipPath>
        <clipPath id={uid + 'e'}>
          <circle r={R} />
        </clipPath>
      </defs>
      <g transform={`translate(100 100) rotate(${rot})`}>
        <path d={back} fill="none" stroke={stroke} strokeWidth="1.2" strokeDasharray="2 3" opacity=".7" />
        <Dot />
      </g>
      <g transform="translate(100 100)">
        <circle r={R} fill={earth} />
        <g clipPath={`url(#${uid}e)`}>
          <path d="M-16 -14 q9 -9 18 -2 q6 8 -3 14 q-8 6 -15 -2z" fill="#86B26F" />
          <path d="M8 4 q9 -5 15 3 q3 9 -6 12 q-9 0 -9 -15z" fill="#86B26F" />
          <path d="M-22 12 q6 -3 10 3 q-2 8 -9 7z" fill="#86B26F" />
          <path d="M-30 0 H30 M0 -30 V30" stroke="#FBF6EA" strokeOpacity=".2" strokeWidth=".8" />
          <path d="M-60 0 A 60 60 0 0 0 60 0" fill="#0F1B3D" opacity=".28" transform="translate(14 14) scale(1)" />
        </g>
        <ellipse rx={R} ry={R * 0.27} fill="none" stroke="#FBF6EA" strokeOpacity=".5" strokeWidth=".9" />
        <circle r={R} fill="none" stroke={stroke} strokeWidth="1.4" />
        <path d={`M0 ${-R - 8} V${-R}`} stroke={stroke} strokeWidth="1.2" />
      </g>
      <g transform={`translate(100 100) rotate(${rot})`}>
        <path d={front} fill="none" stroke={stroke} strokeWidth="1.6" />
        <g clipPath={`url(#${uid}f)`}>
          <Dot />
        </g>
      </g>
    </svg>
  )
}

const MIN = 160
const MAX = 40000
const pos = (v) => (Math.log(v / MIN) / Math.log(MAX / MIN)) * 100

/** Log-scale altitude ruler with LEO / MEO / GEO zones. */
export function AltitudeLadder({ bands, accent = '#E8512B', dark = false, label }) {
  const fg = dark ? 'text-paper' : 'text-ink'
  const zones = [
    { n: 'LEO', a: 160, b: 2000 },
    { n: 'MEO', a: 2000, b: 35786 },
    { n: 'GEO', a: 35786, b: 40000 },
  ]
  const ticks = [200, 1000, 10000, 36000]
  return (
    <div className={`relative h-[74px] select-none ${fg}`}>
      {zones.map((z, i) => (
        <div
          key={z.n}
          className="absolute top-5 h-3 border-l border-current/60"
          style={{
            left: pos(z.a) + '%',
            width: pos(z.b) - pos(z.a) + '%',
            background: i === 1 ? 'color-mix(in srgb, currentColor 14%, transparent)' : 'color-mix(in srgb, currentColor 7%, transparent)',
          }}
        >
          <span className="absolute -top-5 left-1 font-mono text-[10px] tracking-widest">{z.n}</span>
        </div>
      ))}
      {bands.map(([a, b], i) => {
        const left = pos(a)
        const w = Math.max(pos(b) - pos(a), 1.4)
        return (
          <div key={i} className="absolute top-[14px]" style={{ left: left + '%', width: w + '%' }}>
            <div className="h-6" style={{ background: accent, outline: '1.5px solid currentColor' }} />
          </div>
        )
      })}
      <div className="absolute inset-x-0 top-[44px] h-px bg-current opacity-50" />
      {ticks.map((t) => (
        <div key={t} className="absolute top-[44px]" style={{ left: pos(t) + '%' }}>
          <div className="h-1.5 w-px bg-current" />
          <div className="-translate-x-1/2 pt-1 font-mono text-[10px] opacity-70">{t.toLocaleString('en-US')}</div>
        </div>
      ))}
      {label && <div className="absolute right-0 top-[62px] font-mono text-[10px] uppercase tracking-widest opacity-60">{label}</div>}
    </div>
  )
}
