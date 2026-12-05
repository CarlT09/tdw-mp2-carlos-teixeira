import { useEffect, useRef, useState } from 'react'
import { TYPES } from '../data'

function SelectField({ label, value, options, onChange }) {
  const [open, setOpen] = useState(false)
  const wrapRef = useRef(null)
  const selected = options.find((o) => o.value === value) || options[0]

  useEffect(() => {
    if (!open) return
    const onPointerDown = (e) => {
      if (!wrapRef.current?.contains(e.target)) setOpen(false)
    }
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open])

  return (
    <div ref={wrapRef} className="relative flex flex-col gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60">{label}</span>
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-none border bg-ink pl-3 pr-3.5 text-left font-mono text-[11px] uppercase tracking-[0.1em] text-paper transition-colors focus:outline-none ${
          open ? 'border-ochre' : 'border-paper/35 hover:border-paper/70'
        }`}
      >
        <span className="truncate">{selected.label}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          aria-hidden
          className={`shrink-0 text-paper/75 transition-transform duration-200 motion-reduce:transition-none ${
            open ? 'rotate-180 text-ochre' : ''
          }`}
        >
          <path d="M2.5 4.5L6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
        </svg>
      </button>

      <div
        aria-hidden={!open}
        inert={!open}
        className={`absolute -right-1.5 left-0 top-full z-50 mt-1 grid transition-[grid-template-rows,opacity] duration-200 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:transition-none ${
          open ? 'grid-rows-[1fr] opacity-100' : 'pointer-events-none grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden pb-1.5 pr-1.5">
          <ul
            role="listbox"
            aria-label={label}
            className="max-h-[360px] overflow-y-auto border border-paper/45 bg-ink py-1 shadow-[5px_5px_0_0_#E8512B]"
          >
            {options.map((opt) => {
              const active = opt.value === value
              return (
                <li key={opt.value} role="option" aria-selected={active}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.value)
                      setOpen(false)
                    }}
                    className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left font-mono text-[11px] uppercase tracking-[0.1em] transition-colors ${
                      active ? 'bg-ink-2 text-ochre' : 'text-paper/85 hover:bg-ink-2 hover:text-paper'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {active && <span className="h-1.5 w-1.5 shrink-0 bg-ochre" />}
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </div>
  )
}

const FAMILY_OPTIONS = [
  { value: 'all', label: 'All featured' },
  ...TYPES.map((t) => ({ value: t.id, label: t.name })),
]

const ORBIT_OPTIONS = [
  { value: 'all', label: 'All orbits' },
  { value: 'LEO', label: 'LEO · Low (< 2,000 km)' },
  { value: 'MEO', label: 'MEO · Medium' },
  { value: 'GEO', label: 'GEO · Geostationary' },
  { value: 'HEO', label: 'HEO · High' },
]

const SORT_OPTIONS = [
  { value: 'default', label: 'Default order' },
  { value: 'alt_desc', label: 'Highest altitude' },
  { value: 'alt_asc', label: 'Lowest altitude' },
  { value: 'name_asc', label: 'Name (A–Z)' },
  { value: 'newest', label: 'Newest launch' },
]

export default function SatelliteControls({ filters, setFilter, resetFilters, hasActiveFilters }) {
  const [searchText, setSearchText] = useState(filters.q)

  useEffect(() => {
    setSearchText(filters.q)
  }, [filters.q])

  useEffect(() => {
    if (searchText === filters.q) return
    const timer = setTimeout(() => {
      setFilter('q', searchText)
    }, 250)
    return () => clearTimeout(timer)
  }, [searchText, filters.q, setFilter])

  return (
    <div className="border-t border-paper/20 bg-ink-2/95 px-[var(--gutter)] py-4 text-paper">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
        <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-paper/60">Search</span>
            <input
              type="search"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Name or NORAD ID..."
              className="h-10 rounded-none border border-paper/35 bg-ink px-3 font-mono text-[11px] text-paper placeholder:text-paper/40 focus:border-ochre focus:outline-none"
            />
          </label>

          <SelectField label="Family" value={filters.type} options={FAMILY_OPTIONS} onChange={(val) => setFilter('type', val)} />
          <SelectField label="Orbit zone" value={filters.orbit} options={ORBIT_OPTIONS} onChange={(val) => setFilter('orbit', val)} />
          <SelectField label="Sort by" value={filters.sort} options={SORT_OPTIONS} onChange={(val) => setFilter('sort', val)} />
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={resetFilters}
            className="h-10 shrink-0 border border-paper/40 px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-ochre transition-colors hover:border-vermilion hover:bg-vermilion hover:text-cream"
          >
            Reset filters
          </button>
        )}
      </div>
    </div>
  )
}
