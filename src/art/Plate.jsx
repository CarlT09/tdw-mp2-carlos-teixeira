/** A coloured illustration plate: backdrop rings, crosshair, crop marks. */
export default function Plate({ tone, dark = false, children, className = '' }) {
  const corner = 'absolute h-3 w-3 border-current opacity-60'
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: tone, color: dark ? '#F1E8D4' : '#0F1B3D' }}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <circle cx="50" cy="52" r="40" fill="currentColor" opacity=".08" />
        <circle cx="50" cy="52" r="40" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".45" vectorEffect="non-scaling-stroke" />
        <circle
          cx="50"
          cy="52"
          r="30"
          fill="none"
          stroke="currentColor"
          strokeWidth=".6"
          strokeDasharray="1 4"
          opacity=".5"
          vectorEffect="non-scaling-stroke"
        />
        <circle cx="50" cy="52" r="49" fill="none" stroke="currentColor" strokeWidth=".6" opacity=".25" vectorEffect="non-scaling-stroke" />
        <path d="M50 0V100M0 52H100" stroke="currentColor" strokeWidth=".6" opacity=".18" vectorEffect="non-scaling-stroke" />
        {[
          [12, 18],
          [86, 12],
          [90, 74],
          [8, 84],
          [70, 90],
        ].map(([x, y]) => (
          <path
            key={x + '-' + y}
            d={`M${x - 1} ${y}H${x + 1}M${x} ${y - 1}V${y + 1}`}
            stroke="currentColor"
            strokeWidth=".7"
            opacity=".55"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className={`${corner} left-2 top-2 border-l border-t`} />
      <span className={`${corner} right-2 top-2 border-r border-t`} />
      <span className={`${corner} bottom-2 left-2 border-b border-l`} />
      <span className={`${corner} bottom-2 right-2 border-b border-r`} />
      {children}
    </div>
  )
}
