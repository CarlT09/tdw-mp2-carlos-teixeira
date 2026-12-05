import { act, renderHook } from '@testing-library/react'
import { MemoryRouter, useLocation } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { useSatelliteFilters } from '../hooks/useSatelliteFilters'

function createWrapper(initialEntry) {
  return function Wrapper({ children }) {
    return <MemoryRouter initialEntries={[initialEntry]}>{children}</MemoryRouter>
  }
}

describe('useSatelliteFilters', () => {
  it('reads valid filters from the URL and sanitizes invalid ones', () => {
    const { result } = renderHook(() => useSatelliteFilters(), {
      wrapper: createWrapper('/active?type=weather&orbit=mars&sort=alt_desc&q=goes'),
    })

    expect(result.current.filters).toEqual({
      type: 'weather',
      orbit: 'all',
      sort: 'alt_desc',
      q: 'goes',
    })
    expect(result.current.hasActiveFilters).toBe(true)
  })

  it('updates and resets filters while preserving ?view=index in the URL', () => {
    const { result } = renderHook(
      () => ({
        hook: useSatelliteFilters(),
        location: useLocation(),
      }),
      { wrapper: createWrapper('/active?view=index') },
    )

    act(() => {
      result.current.hook.setFilter('orbit', 'LEO')
    })

    expect(result.current.location.search).toContain('view=index')
    expect(result.current.location.search).toContain('orbit=LEO')

    act(() => {
      result.current.hook.resetFilters()
    })

    expect(result.current.location.search).toBe('?view=index')
    expect(result.current.hook.hasActiveFilters).toBe(false)
  })
})
