import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchSatelliteById, fetchSatelliteGroup } from '../services/satellitesApi'
import { fetchSatellitePhoto, fetchTypeExamplePhoto } from '../services/photosApi'

const PAGE_SIZE = 12

export function useSatelliteGroup(kind = 'all') {
  return useQuery({
    queryKey: ['satellites', 'group', kind],
    queryFn: ({ signal }) => fetchSatelliteGroup(kind, { signal }),
  })
}

export function useInfiniteSatellites({ kind = 'all', orbit = 'all', q = '', sort = 'default' } = {}) {
  const queryClient = useQueryClient()
  const normalizedQ = q.trim().toLowerCase()

  return useInfiniteQuery({
    queryKey: ['satellites', 'infinite', kind, orbit, normalizedQ, sort],
    initialPageParam: 0,
    queryFn: async ({ pageParam, signal }) => {
      const all = await queryClient.ensureQueryData({
        queryKey: ['satellites', 'group', kind],
        queryFn: () => fetchSatelliteGroup(kind, { signal }),
      })

      let filtered = all
      if (orbit !== 'all') {
        filtered = filtered.filter((s) => s.orbitZone === orbit)
      }
      if (normalizedQ) {
        filtered = filtered.filter(
          (s) => s.name.toLowerCase().includes(normalizedQ) || s.id.includes(normalizedQ) || s.operator.toLowerCase().includes(normalizedQ),
        )
      }
      if (sort === 'alt_desc') {
        filtered = [...filtered].sort((a, b) => b.alt - a.alt)
      } else if (sort === 'alt_asc') {
        filtered = [...filtered].sort((a, b) => a.alt - b.alt)
      } else if (sort === 'name_asc') {
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name))
      } else if (sort === 'newest') {
        filtered = [...filtered].sort((a, b) => (Number(b.launched) || 0) - (Number(a.launched) || 0))
      }

      const start = pageParam * PAGE_SIZE
      const items = filtered.slice(start, start + PAGE_SIZE)
      const nextPage = start + PAGE_SIZE < filtered.length ? pageParam + 1 : undefined
      return { items, total: filtered.length, nextPage }
    },
    getNextPageParam: (lastPage) => lastPage.nextPage,
  })
}

export function useSatelliteDetail(id) {
  const queryClient = useQueryClient()

  return useQuery({
    queryKey: ['satellites', 'detail', id],
    queryFn: ({ signal }) => fetchSatelliteById(id, { signal }),
    enabled: Boolean(id),
    placeholderData: () => {
      const lists = queryClient.getQueriesData({ queryKey: ['satellites', 'group'] })
      for (const [, list] of lists) {
        const match = Array.isArray(list) ? list.find((s) => s.id === String(id)) : null
        if (match) return match
      }
      return undefined
    },
  })
}

export function useTypePhoto(typeId) {
  return useQuery({
    queryKey: ['photos', 'type', typeId],
    queryFn: ({ signal }) => fetchTypeExamplePhoto(typeId, { signal }),
    enabled: Boolean(typeId),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
    refetchOnWindowFocus: false,
  })
}

export function useSatellitePhoto(satellite) {
  return useQuery({
    queryKey: ['photos', 'satellite', satellite?.id],
    queryFn: ({ signal }) => fetchSatellitePhoto(satellite, { signal }),
    enabled: Boolean(satellite?.id && satellite?.name),
    staleTime: Infinity,
    gcTime: 1000 * 60 * 60,
    retry: false,
    refetchOnWindowFocus: false,
  })
}
