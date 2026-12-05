import { INK, FOIL, PANEL, PAPER, RED } from './SatelliteArt'

const SW = 2.5
const SKY = '#BCD5EA'
const GREEN = '#86B26F'

/**
 * Specimen 404: a flying saucer drawn like the satellite plates (240x240, uniform 2.5 ink strokes, flat fills, no gradients).
 * It carries one stolen satellite in its beam.
 */
export function AlienArt() {
  return (
    <g transform="translate(0 -8)">
      {/* beam, with a satellite caught in it */}
      <path
        d="M100 142 H140 L186 230 H54Z"
        fill={FOIL}
        fillOpacity={0.3}
        stroke={INK}
        strokeWidth={1.6}
        strokeDasharray="5 4"
        strokeLinejoin="round"
      />
      <g transform="translate(120 192) rotate(-24) scale(0.62)">
        <rect x={-58} y={-10} width={32} height={20} fill={PANEL} stroke={INK} strokeWidth={SW} />
        <rect x={26} y={-10} width={32} height={20} fill={PANEL} stroke={INK} strokeWidth={SW} />
        <path d="M-42 -10v20M42 -10v20" stroke={PAPER} strokeOpacity={0.55} strokeWidth={1.5} />
        <line x1={-26} y1={0} x2={-18} y2={0} stroke={INK} strokeWidth={SW} />
        <line x1={18} y1={0} x2={26} y2={0} stroke={INK} strokeWidth={SW} />
        <rect x={-18} y={-18} width={36} height={36} fill={FOIL} stroke={INK} strokeWidth={SW} />
        <rect x={-18} y={4} width={36} height={7} fill={RED} stroke={INK} strokeWidth={SW} />
        <path d="M0 -18v-12" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
        <circle cx={0} cy={-33} r={5} fill={PAPER} stroke={INK} strokeWidth={2} />
      </g>

      {/* underside */}
      <path d="M36 112 C 58 146, 182 146, 204 112Z" fill={FOIL} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx={120} cy={138} rx={24} ry={6} fill={INK} />

      {/* rim */}
      <ellipse cx={120} cy={110} rx={100} ry={24} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <path d="M44 100 Q 120 82 196 100" fill="none" stroke={INK} strokeOpacity={0.3} strokeWidth={1.4} />
      {[-68, -34, 0, 34, 68].map((d, i) => (
        <circle
          key={d}
          cx={120 + d}
          cy={110 + 24 * Math.sqrt(1 - (d / 100) ** 2) * 0.62}
          r={5.5}
          fill={i % 2 ? FOIL : RED}
          stroke={INK}
          strokeWidth={1.8}
        />
      ))}

      {/* dome with its pilot */}
      <path d="M80 104 C 80 50, 160 50, 160 104 A 40 10 0 0 1 80 104Z" fill={SKY} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx={120} cy={86} rx={14} ry={16} fill={GREEN} stroke={INK} strokeWidth={2} />
      <ellipse cx={113} cy={84} rx={4.6} ry={2.6} fill={INK} transform="rotate(22 113 84)" />
      <ellipse cx={127} cy={84} rx={4.6} ry={2.6} fill={INK} transform="rotate(-22 127 84)" />
      <path d="M116 93 Q120 95.5 124 93" fill="none" stroke={INK} strokeWidth={1.6} strokeLinecap="round" />
      <path d="M92 90 C 92 76, 102 66, 112 62" fill="none" stroke={PAPER} strokeWidth={3} strokeLinecap="round" />

      {/* antenna, as on the real ones */}
      <path d="M120 60 V44" stroke={INK} strokeWidth={SW} strokeLinecap="round" />
      <circle cx={120} cy={39} r={4.5} fill={RED} stroke={INK} strokeWidth={1.8} />
    </g>
  )
}

export default function AlienCraft({ className = '' }) {
  return (
    <svg
      viewBox="0 0 240 240"
      className={className}
      role="img"
      aria-label="Illustration of an alien flying saucer holding a small satellite in its beam"
    >
      <AlienArt />
    </svg>
  )
}
