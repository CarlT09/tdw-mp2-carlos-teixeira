import HeroEarth from '../art/HeroEarth'

export default function Hero() {
  return (
    <section id="top" className="relative h-screen min-h-[760px] overflow-hidden">
      {/* faint atlas guides */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-16 h-[calc(100%-4rem)] w-px bg-ink/10" />
        <div className="absolute inset-x-0 top-[34%] h-px bg-ink/10" />
        {['left-6 top-24', 'right-6 top-24'].map((p) => (
          <svg key={p} className={`absolute ${p} text-ink/50`} width="14" height="14" viewBox="0 0 14 14">
            <path d="M7 0V14M0 7H14" stroke="currentColor" />
          </svg>
        ))}
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1500px] flex-col items-center px-6 pt-[clamp(96px,15vh,150px)] text-center">
        <p className="pop font-mono text-[12px] uppercase tracking-[0.28em] text-ink/70" style={{ animationDelay: '.05s' }}>
          <span className="mr-3 inline-block h-px w-8 translate-y-[-3px] bg-ink/60 align-middle" />
          Plate I · Earth and its machines
          <span className="ml-3 inline-block h-px w-8 translate-y-[-3px] bg-ink/60 align-middle" />
        </p>
        <h1
          className="pop mt-5 font-display text-[clamp(60px,12.4vw,210px)] leading-[0.86] tracking-[-0.035em]"
          style={{ animationDelay: '.15s' }}
        >
          What&rsquo;s{' '}
          <span className="relative inline-block italic text-vermilion">
            up
            <svg
              aria-hidden
              className="absolute -bottom-[0.02em] left-0 w-full"
              viewBox="0 0 100 12"
              preserveAspectRatio="none"
              height="12"
            >
              <path
                d="M2 8 Q 50 -2 98 8"
                fill="none"
                stroke="#0F1B3D"
                strokeWidth="1.5"
                strokeDasharray="3 4"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </span>{' '}
          there?
        </h1>
        <p className="pop mt-7 max-w-[640px] text-[clamp(16px,1.35vw,20px)] leading-[1.6] text-ink/80" style={{ animationDelay: '.3s' }}>
          <span className="bg-paper box-decoration-clone px-1.5">
            Thousands of machines are circling above your head right now.
            <br /> This is an atlas of what they are, and where they fly.
          </span>
        </p>
      </div>

      {/* side figures */}
      <div
        className="pop absolute left-[var(--gutter)] bottom-10 z-10 hidden w-[200px] bg-paper/90 lg:block"
        style={{ animationDelay: '.6s' }}
      >
        <div className="font-display text-[56px] leading-none">10,000+</div>
        <div className="mt-2 border-t border-ink pt-2 font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-ink/70">
          working satellites orbiting right now
        </div>
      </div>
      <div
        className="pop absolute right-[var(--gutter)] bottom-10 z-10 hidden w-[200px] bg-paper/90 text-right lg:block"
        style={{ animationDelay: '.7s' }}
      >
        <div className="font-display text-[56px] leading-none">
          <span className="whitespace-nowrap">
            27,000 <span className="text-[26px]">km/h</span>
          </span>
        </div>
        <div className="mt-2 border-t border-ink pt-2 font-mono text-[11px] uppercase leading-snug tracking-[0.14em] text-ink/70">
          typical speed in low Earth orbit
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex justify-center">
        <HeroEarth className="pop block h-auto w-[min(max(100vw,1150px),1300px)] max-w-none shrink-0" />
      </div>
    </section>
  )
}
