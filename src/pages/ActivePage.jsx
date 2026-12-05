import { memo, useEffect, useRef, useState } from 'react'
import { Link, Outlet, useLocation, useParams } from 'react-router-dom'
import Catalogue from '../components/Catalogue'
import PageHead from '../components/PageHead'
import SatelliteControls from '../components/SatelliteControls'
import { ActiveSkeletonGrid, EmptyState, ErrorState } from '../components/AtlasStates'
import OrbitDiagram from '../art/OrbitDiagram'
import { typeById } from '../data'
import { useInfiniteSatellites } from '../hooks/useSatellites'
import { useSatelliteFilters } from '../hooks/useSatelliteFilters'

const Card = memo(function Card({ s, to }) {
  const t = typeById(s.kind) || typeById('observation')
  return (
    <Link
      to={to}
      state={{ fromList: true }}
      data-card-id={s.id}
      className="group relative flex w-full flex-1 flex-col border border-paper/30 bg-ink-2 p-5 text-left text-paper transition-colors hover:border-paper"
    >
      <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="opacity-60">{s.no}</span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: s.accent }} />
          {s.orbitZone}
        </span>
      </div>
      <h3 className="mt-5 min-h-[1.9em] font-display text-[clamp(28px,2.4vw,38px)] leading-[0.95] tracking-tight transition-colors group-hover:text-ochre">
        {s.name}
      </h3>
      <div className="relative mx-auto mb-6 mt-2 aspect-square w-[92%]">
        <OrbitDiagram alt={s.alt} incl={s.incl} stroke="#F1E8D4" accent={s.accent} earth="#2A4BB5" className="h-full w-full" />
      </div>
      <div className="mt-auto">
        <div className="flex items-end justify-between gap-3 border-t border-paper/40 pt-3">
          <div>
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-50">Altitude</div>
            <div className="font-display text-[clamp(26px,2.2vw,34px)] leading-none">{s.altLabel}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-[10px] uppercase tracking-[0.16em] opacity-50">Type</div>
            <div className="flex items-center gap-2 font-mono text-[11px]">
              <span className="h-3 w-3 shrink-0 border border-paper" style={{ background: t.tone }} />
              {t.name}
            </div>
          </div>
        </div>
        <div className="mt-3 truncate font-mono text-[10px] uppercase tracking-[0.12em] opacity-50">{s.operator}</div>
      </div>
    </Link>
  )
})

export default function ActivePage() {
  const { id } = useParams()
  const { search, state } = useLocation()
  const scrolledFor = useRef(null)
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [drawerSettled, setDrawerSettled] = useState(false)

  useEffect(() => {
    if (!filtersOpen) {
      setDrawerSettled(false)
      return
    }
    const timer = setTimeout(() => setDrawerSettled(true), 310)
    return () => clearTimeout(timer)
  }, [filtersOpen])
  const { filters, setFilter, resetFilters, hasActiveFilters } = useSatelliteFilters()

  const {
    data,
    isPending,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteSatellites({
    kind: filters.type,
    orbit: filters.orbit,
    q: filters.q,
    sort: filters.sort,
  })

  const items = data ? data.pages.flatMap((p) => p.items) : []
  const total = data?.pages[0]?.total ?? 0
  const filterKey = `${filters.type}:${filters.orbit}:${filters.sort}:${filters.q}`
  const activeCount = [
    filters.type !== 'all',
    filters.orbit !== 'all',
    filters.sort !== 'default',
    filters.q.trim() !== '',
  ].filter(Boolean).length

  useEffect(() => {
    if (!id || state?.fromList || scrolledFor.current === id || items.length === 0) return
    const el = document.querySelector(`[data-card-id="${CSS.escape(id)}"]`)
    if (el) {
      scrolledFor.current = id
      el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' })
    }
  }, [id, state, items.length])

  const eyebrow = isPending
    ? 'Live CelesTrak data · Loading…'
    : isError
      ? 'Live CelesTrak data · Offline'
      : `In service today · ${total} tracked`

  const filterButton = (
    <button
      type="button"
      onClick={() => setFiltersOpen((o) => !o)}
      aria-expanded={filtersOpen}
      aria-label="Toggle filters"
      className={`flex h-10 items-center gap-2 border px-3.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
        filtersOpen
          ? 'border-paper bg-paper text-ink'
          : 'border-paper/55 text-paper/80 hover:border-paper hover:text-paper'
      }`}
    >
      <svg width="16" height="12" viewBox="0 0 16 12" aria-hidden>
        <path d="M0 2H16M3 6H13M6 10H10" stroke="currentColor" strokeWidth="1.3" />
      </svg>
      <span className="hidden sm:inline">Filters</span>
      {activeCount > 0 && (
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-ochre" />
          <span className="tabular-nums">({activeCount})</span>
        </span>
      )}
    </button>
  )

  return (
    <section className="min-h-screen bg-ink text-paper">
      <PageHead
        dark
        no="02"
        eyebrow={eyebrow}
        title={
          <>
            Active <em className="text-ochre">satellites</em>
          </>
        }
        text="Working spacecraft tracked in real time. Filter by family or orbit, or open any card to inspect it closer."
      />

      <Catalogue
        dark
        resetKey={filterKey}
        items={items}
        total={total}
        noun="satellites"
        batch={12}
        loading={isPending}
        hasMore={Boolean(hasNextPage)}
        isLoadingMore={isFetchingNextPage}
        onLoadMore={() => fetchNextPage()}
        toolbarAction={filterButton}
        toolbarDrawer={
          <div
            aria-hidden={!filtersOpen}
            inert={!filtersOpen}
            className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
              filtersOpen ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
            }`}
          >
            <div className={drawerSettled ? 'overflow-visible' : 'overflow-hidden'}>
              <SatelliteControls
                filters={filters}
                setFilter={setFilter}
                resetFilters={resetFilters}
                hasActiveFilters={hasActiveFilters}
              />
            </div>
          </div>
        }
        statusNode={
          isPending ? (
            <ActiveSkeletonGrid count={8} />
          ) : isError ? (
            <ErrorState
              dark
              title="Could not load satellites"
              message={error?.message}
              onRetry={() => refetch()}
            />
          ) : items.length === 0 ? (
            <EmptyState
              dark
              title="No satellites match those filters"
              message="Try clearing your search text or choosing a different orbit zone."
              action={
                hasActiveFilters ? (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="border border-paper bg-paper px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:border-vermilion hover:bg-vermilion hover:text-cream"
                  >
                    Reset filters
                  </button>
                ) : null
              }
            />
          ) : null
        }
        card={(s) => <Card s={s} to={`/active/${s.id}${search}`} />}
      />

      <p className="mt-10 px-[var(--gutter)] pb-14 font-mono text-[11px] uppercase tracking-[0.14em] opacity-50">
        Live orbital data from CelesTrak. Orbit drawings are schematic and not to scale.
      </p>
      <Outlet />
    </section>
  )
}