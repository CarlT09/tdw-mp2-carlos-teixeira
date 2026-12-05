import { useCallback } from 'react'
import { useSearchParams } from 'react-router-dom'

const VALID_TYPES = new Set([
  'all',
  'comms',
  'observation',
  'navigation',
  'weather',
  'science',
  'station',
  'broadband',
  'cubesat',
])
const VALID_ORBITS = new Set(['all', 'LEO', 'MEO', 'GEO', 'HEO'])
const VALID_SORTS = new Set(['default', 'alt_desc', 'alt_asc', 'name_asc', 'newest'])

export function useSatelliteFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const rawType = searchParams.get('type') || 'all'
  const rawOrbit = searchParams.get('orbit') || 'all'
  const rawSort = searchParams.get('sort') || 'default'

  const filters = {
    type: VALID_TYPES.has(rawType) ? rawType : 'all',
    orbit: VALID_ORBITS.has(rawOrbit) ? rawOrbit : 'all',
    sort: VALID_SORTS.has(rawSort) ? rawSort : 'default',
    q: searchParams.get('q') || '',
  }

  const setFilter = useCallback(
    (key, value) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev)
          const clean = typeof value === 'string' ? value.trim() : value
          if (!clean || clean === 'all' || clean === 'default') next.delete(key)
          else next.set(key, value)
          return next
        },
        { replace: true },
      )
    },
    [setSearchParams],
  )

  const resetFilters = useCallback(() => {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        next.delete('type')
        next.delete('orbit')
        next.delete('sort')
        next.delete('q')
        return next
      },
      { replace: true },
    )
  }, [setSearchParams])

  const hasActiveFilters =
    filters.type !== 'all' ||
    filters.orbit !== 'all' ||
    filters.sort !== 'default' ||
    filters.q.trim() !== ''

  return { filters, setFilter, resetFilters, hasActiveFilters }
}