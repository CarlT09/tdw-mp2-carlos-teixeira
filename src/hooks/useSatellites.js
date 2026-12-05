import { useInfiniteQuery, useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchSatelliteById, fetchSatelliteGroup } from '../services/satellitesApi'

const PAGE_SIZE = 12

export function useSatelliteGroup(kind = 'all') {
  return useQuery({
    queryKey: ['satellites', 'group', kind],
    queryFn: ({ signal }) => fetchSatelliteGroup(kind, { signal }),
  })
}

export function useInfiniteSatellites({ kind = 'all' } = {}) {
  const queryClient = useQueryClient()

  return useInfiniteQuery({
    queryKey: ['satellites', 'infinite', kind],
    initialPageParam: 0,
    queryFn: async ({ pageParam, signal }) => {
      const all = await queryClient.ensureQueryData({
        queryKey: ['satellites', 'group', kind],
        queryFn: () => fetchSatelliteGroup(kind, { signal }),
      })
      const start = pageParam * PAGE_SIZE
      const items = all.slice(start, start + PAGE_SIZE)
      const nextPage = start + PAGE_SIZE < all.length ? pageParam + 1 : undefined
      return { items, total: all.length, nextPage }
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