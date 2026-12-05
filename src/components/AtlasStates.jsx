export function ActiveSkeletonGrid({ count = 8 }) {
  return (
    <div className="px-[var(--gutter)] pb-10 pt-8" aria-busy="true" aria-label="Loading satellites">
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: count }).map((_, i) => (
          <div key={i} className="flex animate-pulse flex-col border border-paper/20 bg-ink-2 p-5">
            <div className="flex justify-between">
              <div className="h-3 w-16 bg-paper/15" />
              <div className="h-3 w-14 bg-paper/15" />
            </div>
            <div className="mt-5 h-9 w-3/4 bg-paper/15" />
            <div className="mx-auto my-8 aspect-square w-[75%] rounded-full border border-paper/15" />
            <div className="mt-auto border-t border-paper/20 pt-3">
              <div className="h-6 w-1/2 bg-paper/15" />
              <div className="mt-3 h-3 w-2/3 bg-paper/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export function ErrorState({ title = 'Something went wrong', message, onRetry, dark = false }) {
  return (
    <div className="px-[var(--gutter)] py-12">
      <div
        role="alert"
        className={`mx-auto max-w-[640px] border border-l-4 border-l-vermilion p-6 shadow-[6px_6px_0_0_#E8512B] ${
          dark ? 'border-paper/40 bg-ink-2 text-paper' : 'border-ink bg-cream text-ink'
        }`}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">Telemetry error</div>
        <h2 className="mt-2 font-display text-[32px] leading-tight">{title}</h2>
        <p className={`mt-2 text-[15px] leading-relaxed ${dark ? 'text-paper/80' : 'text-ink/80'}`}>
          {message || 'Could not reach the satellite data service. Check your connection and try again.'}
        </p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className={`mt-5 border px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:border-vermilion hover:bg-vermilion hover:text-cream ${
              dark ? 'border-paper bg-paper text-ink' : 'border-ink bg-ink text-paper'
            }`}
          >
            Try again
          </button>
        )}
      </div>
    </div>
  )
}

export function EmptyState({ title = 'No satellites found', message, dark = false, action = null }) {
  return (
    <div className="px-[var(--gutter)] py-14">
      <div
        className={`mx-auto max-w-[600px] border p-8 text-center ${
          dark ? 'border-paper/30 bg-ink-2 text-paper' : 'border-ink bg-cream/60 text-ink'
        }`}
      >
        <div className="font-mono text-[10px] uppercase tracking-[0.18em] opacity-60">Empty result</div>
        <h2 className="mt-2 font-display text-[34px] leading-tight">{title}</h2>
        <p className={`mt-2 text-[15px] leading-relaxed ${dark ? 'text-paper/75' : 'text-ink/75'}`}>{message}</p>
        {action && <div className="mt-6 flex justify-center">{action}</div>}
      </div>
    </div>
  )
}

export function ModalSkeleton() {
  return (
    <>
      <div className="flex min-h-[460px] animate-pulse flex-col justify-between border-b border-ink bg-paper-2 p-7 md:border-b-0 md:border-r">
        <div className="h-3 w-28 bg-ink/15" />
        <div className="mx-auto aspect-square w-64 rounded-full border border-ink/15" />
        <div className="h-12 w-full bg-ink/10" />
      </div>
      <div className="animate-pulse p-7 pt-16 md:p-10">
        <div className="h-3 w-36 bg-ink/15" />
        <div className="mt-4 h-14 w-3/4 bg-ink/15" />
        <div className="mt-6 space-y-2">
          <div className="h-4 w-full bg-ink/10" />
          <div className="h-4 w-5/6 bg-ink/10" />
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="border-t border-ink/20 pt-3">
              <div className="h-2.5 w-16 bg-ink/10" />
              <div className="mt-2 h-6 w-20 bg-ink/15" />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
