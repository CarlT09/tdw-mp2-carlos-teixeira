const CX = 800
const CY = 830
const R = 520
const INK = '#0F1B3D'
const FOIL = '#F2B52E'
const PANEL = '#2A4BB5'
const PAPER = '#FBF6EA'
const RED = '#E8512B'

const polar = (r, deg) => {
  const a = (deg * Math.PI) / 180
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)]
}

function MiniSat({ r, deg, s = 1 }) {
  return (
    <g transform={`translate(${CX} ${CY}) rotate(${deg}) translate(${r} 0) rotate(90) scale(${s})`}>
      <rect x={-30} y={-5} width={20} height={10} fill={PANEL} stroke={INK} strokeWidth={2} />
      <rect x={10} y={-5} width={20} height={10} fill={PANEL} stroke={INK} strokeWidth={2} />
      <path d="M-24 -5v10M-17 -5v10M17 -5v10M24 -5v10" stroke={PAPER} strokeOpacity={0.6} strokeWidth={1} />
      <rect x={-10} y={-8} width={20} height={16} fill={FOIL} stroke={INK} strokeWidth={2} />
      <rect x={-10} y={0} width={20} height={4} fill={RED} />
      <path d="M0 -8v-7" stroke={INK} strokeWidth={2} />
      <circle cx={0} cy={-16} r={2.5} fill={PAPER} stroke={INK} strokeWidth={1.5} />
    </g>
  )
}

export default function HeroEarth({ className = '', overlay = null, crewLabel = '51.6° · crewed orbit' }) {
  const ticks = Array.from({ length: 85 }, (_, i) => {
    const deg = 188 + i * 2
    const major = i % 5 === 0
    const [x1, y1] = polar(R + 34, deg)
    const [x2, y2] = polar(R + (major ? 54 : 44), deg)
    return { x1, y1, x2, y2, major, deg }
  })
  const parallels = [15, 30, 45, 60, 75].map((l) => CY - R * Math.sin((l * Math.PI) / 180))
  const train = Array.from({ length: 11 }, (_, i) => 312 + i * 2.6)

  return (
    <svg
      viewBox="0 0 1600 640"
      className={className}
      preserveAspectRatio="xMidYMax meet"
      aria-label="Flat illustration of Earth surrounded by orbiting satellites"
    >
      <defs>
        <clipPath id="earth-clip">
          <circle cx={CX} cy={CY} r={R} />
        </clipPath>
      </defs>

      {/* Orbit rings (rotate slowly) */}
      <g className="spin-c" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <circle cx={CX} cy={CY} r={750} fill="none" stroke={INK} strokeOpacity={0.35} strokeWidth={1.5} />
        <MiniSat r={750} deg={250} s={0.9} />
        <MiniSat r={750} deg={289} s={0.9} />
        <MiniSat r={750} deg={322} s={0.9} />
      </g>
      <g className="spin-b" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <circle
          cx={CX}
          cy={CY}
          r={665}
          fill="none"
          stroke={INK}
          strokeOpacity={0.5}
          strokeWidth={1.5}
          strokeDasharray="2 9"
          strokeLinecap="round"
        />
        <MiniSat r={665} deg={222} s={0.9} />
        <MiniSat r={665} deg={268} s={0.9} />
        <MiniSat r={665} deg={303} s={0.9} />
      </g>
      <g className="spin-a" style={{ transformOrigin: `${CX}px ${CY}px` }}>
        <circle cx={CX} cy={CY} r={595} fill="none" stroke={INK} strokeOpacity={0.85} strokeWidth={2} />
        <MiniSat r={595} deg={206} s={0.85} />
        <MiniSat r={595} deg={256} s={0.85} />
        {train.map((d) => {
          const [x, y] = polar(595, d)
          return (
            <rect
              key={d}
              x={x - 3.5}
              y={y - 3.5}
              width={7}
              height={7}
              fill={RED}
              stroke={INK}
              strokeWidth={1.3}
              transform={`rotate(${d + 90} ${x} ${y})`}
            />
          )
        })}
      </g>

      {/* Degree scale */}
      <g>
        {ticks.map((t) => (
          <line
            key={t.deg}
            x1={t.x1}
            y1={t.y1}
            x2={t.x2}
            y2={t.y2}
            stroke={INK}
            strokeWidth={t.major ? 2 : 1.2}
            strokeOpacity={t.major ? 0.9 : 0.55}
          />
        ))}
      </g>

      {/* Earth */}
      <circle cx={CX} cy={CY} r={R + 12} fill="none" stroke="#7FA3E8" strokeOpacity={0.55} strokeWidth={14} />
      <circle cx={CX} cy={CY} r={R} fill="#2447A8" />
      <g clipPath="url(#earth-clip)">
        {/* graticule */}
        {[130, 260, 390].map((rx) => (
          <ellipse key={rx} cx={CX} cy={CY} rx={rx} ry={R} fill="none" stroke={PAPER} strokeOpacity={0.16} strokeWidth={1.5} />
        ))}
        <line x1={CX} y1={0} x2={CX} y2={700} stroke={PAPER} strokeOpacity={0.16} strokeWidth={1.5} />
        {parallels.map((y) => (
          <line key={y} x1={0} y1={y} x2={1600} y2={y} stroke={PAPER} strokeOpacity={0.16} strokeWidth={1.5} />
        ))}
        {/* polar ice */}
        <path
          d="M0 0H1600V352 C1400 340 1300 372 1200 358 S1000 336 900 352 S700 372 600 356 S400 340 300 360 S100 350 0 352Z"
          fill={PAPER}
        />
        {/* land */}
        <path
          d="M720 380 C780 366 850 388 862 430 C880 470 826 500 846 540 C866 590 826 640 780 700 L640 700 C628 640 690 610 668 566 C646 520 596 500 616 460 C636 420 680 392 720 380Z"
          fill="#86B26F"
        />
        <path
          d="M730 450 C770 440 810 466 800 500 C790 540 760 570 740 600 C720 560 700 520 706 490 C708 470 716 456 730 450Z"
          fill="#E9D27A"
        />
        <path
          d="M420 480 C470 440 556 448 590 488 C612 528 574 570 544 612 C 520 650 470 664 440 640 C 410 590 404 520 420 480Z"
          fill="#86B26F"
        />
        <path
          d="M960 410 C1020 380 1110 398 1140 448 C1170 498 1120 548 1080 568 C1040 588 1000 548 960 528 C930 498 930 440 960 410Z"
          fill="#86B26F"
        />
        <path d="M1010 470 C1050 450 1090 470 1088 500 C1070 530 1030 520 1010 470Z" fill="#E9D27A" />
        <ellipse cx={920} cy={386} rx={26} ry={12} fill="#86B26F" />
        <ellipse cx={1180} cy={560} rx={34} ry={14} fill="#86B26F" />
        <ellipse cx={380} cy={600} rx={26} ry={12} fill="#86B26F" />
        {/* clouds */}
        <g stroke={PAPER} strokeLinecap="round" fill="none" strokeWidth={13} opacity={0.85}>
          <path d="M470 420 q50 -22 110 0" />
          <path d="M870 480 q60 -26 130 4" />
          <path d="M1130 600 q40 -20 90 -2" />
          <path d="M640 640 q50 -18 100 0" />
        </g>
        <g stroke={PAPER} strokeLinecap="round" fill="none" strokeWidth={8} opacity={0.6}>
          <path d="M500 450 q30 -12 70 0" />
          <path d="M900 510 q40 -14 90 2" />
          <path d="M300 520 q40 -16 90 0" />
        </g>
        {/* night side */}
        <path
          fillRule="evenodd"
          fill={INK}
          fillOpacity={0.3}
          d={`M0 0H1600V700H0Z M ${CX - 120 - R} ${CY - 100} a ${R} ${R} 0 1 0 ${2 * R} 0 a ${R} ${R} 0 1 0 ${-2 * R} 0Z`}
        />
      </g>
      <circle cx={CX} cy={CY} r={R} fill="none" stroke={INK} strokeWidth={3} />

      {/* Inclined orbit with a hero satellite */}
      <g transform={`rotate(-16 ${CX} ${CY})`}>
        <ellipse cx={CX} cy={CY} rx={690} ry={330} fill="none" stroke={RED} strokeWidth={3} strokeDasharray="14 9" />
        <g>
          <g transform="scale(1.7)">
            <rect x={-34} y={-6} width={24} height={12} fill={PANEL} stroke={INK} strokeWidth={2} />
            <rect x={10} y={-6} width={24} height={12} fill={PANEL} stroke={INK} strokeWidth={2} />
            <path d="M-27 -6v12M-19 -6v12M19 -6v12M27 -6v12" stroke={PAPER} strokeOpacity={0.6} strokeWidth={1} />
            <rect x={-10} y={-10} width={20} height={20} fill={FOIL} stroke={INK} strokeWidth={2} />
            <rect x={-10} y={2} width={20} height={5} fill={RED} />
            <circle cx={0} cy={-16} r={5} fill={PAPER} stroke={INK} strokeWidth={1.5} />
            <path d="M0 -10v-1" stroke={INK} strokeWidth={2} />
          </g>
          <animateMotion dur="48s" repeatCount="indefinite" path={`M ${CX - 690} ${CY} a 690 330 0 0 1 1380 0 a 690 330 0 0 1 -1380 0`} />
        </g>
      </g>

      {/* Scattered debris specks */}
      {[
        [210, 360],
        [330, 250],
        [1380, 300],
        [1260, 180],
        [1450, 440],
        [160, 520],
        [560, 120],
        [1060, 100],
        [700, 200],
      ].map(([x, y]) => (
        <circle key={x + '-' + y} cx={x} cy={y} r={2.5} fill={INK} opacity={0.55} />
      ))}

      {/* Ring labels */}
      {[
        { r: 595, t: 'LEO', d: '160 – 2,000 km' },
        { r: 665, t: 'MEO', d: '2,000 – 35,786 km' },
        { r: 750, t: 'GEO', d: '35,786 km' },
      ].map(({ r, t, d }) => {
        const [x, y] = polar(r, 233)
        return (
          <g
            key={t}
            fontFamily="DM Mono, monospace"
            fontSize={15}
            fill={INK}
            style={{ paintOrder: 'stroke' }}
            stroke="#F1E8D4"
            strokeWidth={8}
            strokeLinejoin="round"
          >
            <circle cx={x} cy={y} r={5} fill={INK} stroke="#F1E8D4" strokeWidth={3} />
            <text x={x - 16} y={y + 5} textAnchor="end" letterSpacing={1.5}>
              <tspan fontWeight={500}>{t}</tspan>
              <tspan dx={10} opacity={0.7}>
                {d}
              </tspan>
            </text>
          </g>
        )
      })}
      {crewLabel && (
        <g
          fontFamily="DM Mono, monospace"
          fontSize={15}
          fill={RED}
          style={{ paintOrder: 'stroke' }}
          stroke="#F1E8D4"
          strokeWidth={8}
          strokeLinejoin="round"
        >
          <text x={1525} y={430} textAnchor="end" letterSpacing={1.5}>
            {crewLabel}
          </text>
        </g>
      )}
      {overlay}
    </svg>
  )
}
