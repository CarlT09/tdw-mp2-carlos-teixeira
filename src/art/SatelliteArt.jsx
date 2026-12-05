export const INK = '#0F1B3D'
export const FOIL = '#F2B52E'
export const PANEL = '#2A4BB5'
export const PAPER = '#FBF6EA'
export const RED = '#E8512B'

const SW = 2.5

function Panel({ x, y, w, h, cols = 4, rows = 2 }) {
  const vs = Array.from({ length: cols - 1 }, (_, i) => x + ((i + 1) * w) / cols)
  const hs = Array.from({ length: rows - 1 }, (_, i) => y + ((i + 1) * h) / rows)
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={PANEL} stroke={INK} strokeWidth={SW} />
      {vs.map((vx) => (
        <line key={'v' + vx} x1={vx} y1={y} x2={vx} y2={y + h} stroke={PAPER} strokeOpacity={0.55} strokeWidth={1.3} />
      ))}
      {hs.map((hy) => (
        <line key={'h' + hy} x1={x} y1={hy} x2={x + w} y2={hy} stroke={PAPER} strokeOpacity={0.55} strokeWidth={1.3} />
      ))}
    </g>
  )
}

const L = (x1, y1, x2, y2, w = SW) => <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth={w} strokeLinecap="round" />

function Comms() {
  return (
    <g>
      {L(96, 122, 92, 122)}
      <Panel x={8} y={104} w={84} h={36} cols={4} rows={2} />
      <Panel x={148} y={104} w={84} h={36} cols={4} rows={2} />
      {L(120, 92, 120, 74)}
      <path d="M82 48 Q120 96 158 48 Z" fill={PAPER} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <ellipse cx={120} cy={48} rx={38} ry={11} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <circle cx={120} cy={40} r={3.5} fill={RED} stroke={INK} strokeWidth={1.8} />
      <rect x={92} y={92} width={56} height={62} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <rect x={92} y={128} width={56} height={9} fill={RED} stroke={INK} strokeWidth={SW} />
      <path d="M100 100 l10 8 M116 100 l12 9 M104 112 l8 6" stroke={INK} strokeOpacity={0.35} strokeWidth={1.4} />
      <rect x={111} y={154} width={18} height={10} fill={INK} />
    </g>
  )
}

function Observation() {
  return (
    <g>
      <path d="M110 190 L56 238 M110 190 L170 238" stroke={PAPER} strokeWidth={1.6} strokeDasharray="4 5" />
      {L(136, 100, 150, 100)}
      <Panel x={150} y={62} w={82} h={76} cols={4} rows={4} />
      {L(100, 60, 100, 46)}
      <ellipse cx={100} cy={44} rx={15} ry={6} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={84} y={60} width={52} height={96} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <rect x={84} y={94} width={52} height={9} fill={RED} stroke={INK} strokeWidth={SW} />
      <rect x={122} y={50} width={10} height={10} fill={INK} />
      <rect x={96} y={156} width={28} height={30} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <ellipse cx={110} cy={188} rx={16} ry={6} fill={RED} stroke={INK} strokeWidth={SW} />
    </g>
  )
}

function Navigation() {
  const dots = [0, 60, 120, 180, 240, 300].map((a) => {
    const r = (a * Math.PI) / 180
    return [120 + 19 * Math.cos(r), 170 + 10 * Math.sin(r)]
  })
  return (
    <g>
      <path d="M78 206 Q120 232 162 206" fill="none" stroke={PAPER} strokeWidth={2} strokeDasharray="3 5" />
      <path d="M64 196 Q120 238 176 196" fill="none" stroke={PAPER} strokeWidth={2} strokeDasharray="3 5" />
      {L(84, 105, 96, 105)}
      {L(144, 105, 156, 105)}
      <Panel x={8} y={88} w={76} h={34} cols={3} rows={2} />
      <Panel x={156} y={88} w={76} h={34} cols={3} rows={2} />
      {L(120, 74, 120, 60)}
      <ellipse cx={120} cy={56} rx={13} ry={5} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={96} y={74} width={48} height={64} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <rect x={96} y={108} width={48} height={9} fill={RED} stroke={INK} strokeWidth={SW} />
      <rect x={110} y={138} width={20} height={14} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <ellipse cx={120} cy={170} rx={36} ry={20} fill={PAPER} stroke={INK} strokeWidth={SW} />
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r={4.2} fill={FOIL} stroke={INK} strokeWidth={1.6} />
      ))}
      <circle cx={120} cy={170} r={4.2} fill={RED} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

function Weather() {
  return (
    <g>
      {L(82, 122, 18, 122, 3)}
      <rect x={6} y={114} width={12} height={16} fill={PAPER} stroke={INK} strokeWidth={SW} />
      {L(142, 120, 156, 120)}
      <Panel x={156} y={98} w={78} h={44} cols={5} rows={2} />
      <rect x={82} y={88} width={60} height={64} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <rect x={82} y={124} width={60} height={9} fill={RED} stroke={INK} strokeWidth={SW} />
      <rect x={96} y={54} width={32} height={34} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <circle cx={112} cy={70} r={10} fill={INK} />
      <circle cx={112} cy={70} r={4.5} fill={RED} />
      {L(112, 152, 112, 166)}
      <ellipse cx={112} cy={170} rx={17} ry={6} fill={PAPER} stroke={INK} strokeWidth={SW} />
    </g>
  )
}

function Science() {
  // This plate is dark, so the linework swaps to paper where it sits on the ground.
  return (
    <g>
      <path d="M238 98 L186 110 M238 142 L186 130" stroke={PAPER} strokeWidth={1.6} strokeDasharray="4 5" />
      {L(137, 90, 137, 96)}
      {L(137, 144, 137, 150)}
      <Panel x={116} y={8} w={42} h={82} cols={2} rows={5} />
      <Panel x={116} y={150} w={42} h={82} cols={2} rows={5} />
      {L(74, 96, 66, 78)}
      <ellipse cx={66} cy={74} rx={12} ry={4.5} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={24} y={90} width={34} height={60} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <rect x={56} y={96} width={118} height={48} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={106} y={96} width={10} height={48} fill={RED} stroke={INK} strokeWidth={SW} />
      <ellipse cx={174} cy={120} rx={9} ry={24} fill={INK} stroke={PAPER} strokeWidth={1.5} />
      <ellipse cx={173} cy={120} rx={3.5} ry={13} fill={PANEL} />
    </g>
  )
}

function Station() {
  const xs = [20, 58, 154, 192]
  return (
    <g>
      {xs.map((x) => (
        <g key={x}>
          <Panel x={x} y={36} w={28} h={74} cols={2} rows={4} />
          <Panel x={x} y={130} w={28} h={74} cols={2} rows={4} />
        </g>
      ))}
      <rect x={14} y={116} width={212} height={8} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={152} y={82} width={12} height={24} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={76} y={134} width={12} height={24} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <rect x={90} y={106} width={60} height={28} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <path d="M104 106v28 M120 106v28 M136 106v28" stroke={INK} strokeOpacity={0.4} strokeWidth={1.4} />
      <rect x={108} y={80} width={24} height={76} fill={FOIL} stroke={INK} strokeWidth={SW} />
      <circle cx={120} cy={80} r={9} fill={RED} stroke={INK} strokeWidth={SW} />
      <rect x={108} y={116} width={24} height={8} fill={PAPER} stroke={INK} strokeWidth={SW} />
    </g>
  )
}

function Broadband() {
  const slab = (dy, fill, op = 1, sw = SW) => (
    <polygon
      points={`40,${140 + dy} 130,${100 + dy} 190,${126 + dy} 100,${166 + dy}`}
      fill={fill}
      fillOpacity={op}
      stroke={INK}
      strokeWidth={sw}
      strokeLinejoin="round"
    />
  )
  return (
    <g>
      <g opacity={0.5}>{slab(-36, 'none', 1, 1.6)}</g>
      <g opacity={0.75}>{slab(-18, 'none', 1, 1.8)}</g>
      {/* wing */}
      <polygon points="130,100 190,126 214,64 154,38" fill={PANEL} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path
        d="M137.9 79.5 L197.9 105.5 M145.8 59 L205.8 85 M149.8 108.6 L173.8 46.6 M169.6 117.2 L193.6 55.2"
        stroke={PAPER}
        strokeOpacity={0.55}
        strokeWidth={1.3}
      />
      {/* slab thickness */}
      <polygon points="40,140 100,166 100,176 40,150" fill="#AEB8CF" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <polygon points="100,166 190,126 190,136 100,176" fill="#8794B3" stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      {slab(0, PAPER)}
      <polygon
        points="58,140 130,110 168,127 96,157"
        fill="none"
        stroke={INK}
        strokeOpacity={0.35}
        strokeWidth={1.4}
        strokeDasharray="3 3"
      />
      <circle cx={113} cy={134} r={4.5} fill={FOIL} stroke={INK} strokeWidth={1.6} />
      <circle cx={100} cy={166} r={4} fill={RED} stroke={INK} strokeWidth={1.6} />
    </g>
  )
}

function CubeSat() {
  return (
    <g>
      <polygon points="60,95 180,95 214,50 94,50" fill={PANEL} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M100 95 L134 50 M140 95 L174 50 M77 72.5 H197" stroke={PAPER} strokeOpacity={0.55} strokeWidth={1.3} />
      <polygon points="60,145 180,145 214,190 94,190" fill={PANEL} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
      <path d="M100 145 L134 190 M140 145 L174 190 M77 167.5 H197" stroke={PAPER} strokeOpacity={0.55} strokeWidth={1.3} />
      {L(180, 120, 230, 120, 2)}
      <path d="M196 114v12 M212 114v12 M228 114v12" stroke={INK} strokeWidth={1.6} />
      <circle cx={230} cy={120} r={3.2} fill={RED} stroke={INK} strokeWidth={1.4} />
      <rect x={60} y={95} width={120} height={50} fill={PAPER} stroke={INK} strokeWidth={SW} />
      <path d="M100 95v50 M140 95v50" stroke={INK} strokeWidth={SW} />
      {['1U', '1U', '1U'].map((t, i) => (
        <text key={i} x={80 + i * 40} y={124} textAnchor="middle" fontSize={10} fontFamily="DM Mono, monospace" fill={INK}>
          {t}
        </text>
      ))}
      <circle cx={70} cy={105} r={2.5} fill={RED} />
      {/* dimensions */}
      <path d="M60 212 H180 M60 206 V218 M180 206 V218" stroke={INK} strokeWidth={1.5} />
      <text x={120} y={230} textAnchor="middle" fontSize={9.5} fontFamily="DM Mono, monospace" fill={INK}>
        30 cm
      </text>
      <path d="M44 95 V145 M38 95 H50 M38 145 H50" stroke={INK} strokeWidth={1.5} />
      <text x={34} y={123} textAnchor="end" fontSize={9.5} fontFamily="DM Mono, monospace" fill={INK}>
        10 cm
      </text>
    </g>
  )
}

const ART = {
  comms: Comms,
  observation: Observation,
  navigation: Navigation,
  weather: Weather,
  science: Science,
  station: Station,
  broadband: Broadband,
  cubesat: CubeSat,
}

export default function SatelliteArt({ kind, className = '' }) {
  const Art = ART[kind]
  return (
    <svg viewBox="0 0 240 240" className={className} role="img" aria-label={kind + ' satellite illustration'}>
      <Art />
    </svg>
  )
}

export const PARTS = {
  comms: [
    { x: 120, y: 52, label: 'Reflector', text: 'Shapes the beam so one satellite can blanket a whole continent.' },
    { x: 50, y: 122, label: 'Solar wings', text: 'Around 15 kW of power for the transponders.' },
    { x: 120, y: 112, label: 'Transponders', text: 'Receive a signal, shift its frequency and send it back down.' },
    { x: 120, y: 166, label: 'Thrusters', text: 'Small burns keep it parked over one spot on the equator.' },
  ],
  observation: [
    { x: 110, y: 178, label: 'Imager', text: 'Splits light into colour bands to read vegetation, water and soil.' },
    { x: 192, y: 100, label: 'Solar wing', text: 'A single wing stays turned to the Sun while the body faces Earth.' },
    { x: 100, y: 38, label: 'X-band dish', text: 'Dumps the day\u2019s images when passing over a ground station.' },
    { x: 62, y: 222, label: 'Swath', text: 'Sweeps a strip of ground as the satellite flies along its track.' },
  ],
  navigation: [
    { x: 120, y: 170, label: 'L-band array', text: 'Broadcasts the timing signal your phone listens for.' },
    { x: 120, y: 90, label: 'Atomic clocks', text: 'Keep time to a few billionths of a second.' },
    { x: 46, y: 105, label: 'Solar panels', text: 'Several kilowatts of power; they track the Sun.' },
    { x: 120, y: 48, label: 'Crosslink', text: 'Lets satellites talk to each other to stay in sync.' },
  ],
  weather: [
    { x: 112, y: 70, label: 'Imager', text: 'Photographs a whole hemisphere every few minutes in many colours of light.' },
    { x: 196, y: 120, label: 'Solar array', text: 'One wing that turns once a day to follow the Sun.' },
    { x: 40, y: 122, label: 'Magnetometer boom', text: 'Held far from the electronics to sense space weather cleanly.' },
    { x: 112, y: 170, label: 'Downlink', text: 'Streams raw data to a ground station for processing.' },
  ],
  science: [
    { x: 174, y: 120, label: 'Primary mirror', text: 'Collects faint light from galaxies billions of years old.' },
    { x: 137, y: 52, label: 'Solar arrays', text: 'Two wings that charge batteries for the dark half of every orbit.' },
    { x: 40, y: 120, label: 'Instrument bay', text: 'Cameras and spectrographs sit behind the mirror.' },
    { x: 66, y: 72, label: 'High-gain antenna', text: 'Relays data to the ground through higher relay satellites.' },
  ],
  station: [
    { x: 34, y: 70, label: 'Solar arrays', text: 'Eight wings that power the whole outpost in sunlight.' },
    { x: 70, y: 120, label: 'Truss', text: 'A backbone carrying power, cooling and data lines.' },
    { x: 120, y: 120, label: 'Modules', text: 'Pressurised living and working space for the crew.' },
    { x: 158, y: 94, label: 'Radiators', text: "Shed waste heat into space; there's no air to carry it away." },
  ],
  broadband: [
    { x: 90, y: 138, label: 'Phased array', text: 'Steers beams electronically, with no moving parts.' },
    { x: 182, y: 82, label: 'Solar wing', text: 'Unfolds after launch to power the whole craft.' },
    { x: 100, y: 166, label: 'Laser links', text: 'Pass data between neighbours at the speed of light.' },
    { x: 62, y: 106, label: 'Flat-pack', text: 'Dozens launch stacked together on a single rocket.' },
  ],
  cubesat: [
    { x: 120, y: 120, label: 'Cube units', text: 'Standard 10 cm cubes stack into 1U, 2U, 3U and beyond.' },
    { x: 150, y: 72, label: 'Panels', text: 'Fold flat for launch, spring open in orbit.' },
    { x: 214, y: 120, label: 'Tape antenna', text: 'A flexible metal ribbon uncoils for radio contact.' },
    { x: 120, y: 212, label: 'Standard size', text: 'A 3U unit measures 10 × 10 × 30 cm.' },
  ],
}
