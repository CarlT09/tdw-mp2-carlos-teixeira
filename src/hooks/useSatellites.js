import { useQuery, useQueryClient } from '@tanstack/react-query'
import { fetchSatelliteById, fetchSatelliteGroup } from '../services/satellitesApi'

export function useSatelliteGroup(kind = 'all') {
  return useQuery({
    queryKey: ['satellites', 'group', kind],
    queryFn: ({ signal }) => fetchSatelliteGroup(kind, { signal }),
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