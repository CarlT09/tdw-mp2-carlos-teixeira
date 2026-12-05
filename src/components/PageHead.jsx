/** Shared opening composition for Types and Active: centred title + short paragraph, cards follow low in the viewport. */
export default function PageHead({ no, eyebrow, title, text, dark = false }) {
  return (
    <header className="relative flex min-h-[max(440px,50vh)] flex-col items-center justify-center overflow-hidden px-6 pb-10 pt-28 text-center">
      <svg
        aria-hidden
        className={`pointer-events-none absolute inset-0 h-full w-full ${dark ? 'opacity-[0.12]' : 'opacity-[0.1]'}`}
        preserveAspectRatio="xMidYMax slice"
        viewBox="0 0 1000 400"
      >
        {[180, 280, 380, 480].map((r) => (
          <circle
            key={r}
            cx="500"
            cy="520"
            r={r}
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray={r === 280 ? '2 8' : '0'}
          />
        ))}
      </svg>
      <div className="pop relative flex items-center gap-4 font-mono text-[12px] uppercase tracking-[0.26em] opacity-80">
        <span className="h-px w-8 bg-current opacity-60" />
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-current text-[10px] tracking-normal">
          {no}
        </span>
        {eyebrow}
        <span className="h-px w-8 bg-current opacity-60" />
      </div>
      <h1
        className="pop relative mt-5 font-display text-[clamp(44px,min(7.6vw,14vh),132px)] leading-[0.92] tracking-[-0.03em]"
        style={{ animationDelay: '.08s' }}
      >
        {title}
      </h1>
      <p
        className="pop relative mt-6 max-w-[580px] text-[clamp(16px,1.3vw,19px)] leading-[1.55] opacity-80"
        style={{ animationDelay: '.18s' }}
      >
        {text}
      </p>
    </header>
  )
}
