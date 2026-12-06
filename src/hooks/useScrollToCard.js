import { useEffect, useRef } from 'react'

function centerCard(cardId) {
  const el = document.querySelector(`[data-card-id="${CSS.escape(String(cardId))}"]`)
  if (!el) return false

  // Modal Shell locks body scroll while open; temporarily release it so vertical scrollIntoView succeeds.
  const prevOverflow = document.body.style.overflow
  if (prevOverflow === 'hidden') document.body.style.overflow = ''
  el.scrollIntoView({ block: 'center', inline: 'center', behavior: 'instant' })
  document.body.style.overflow = prevOverflow
  return true
}

/**
 * Scrolls the matching catalogue card into view when opening a detail modal via URL,
 * automatically fetching additional pages until the card mounts or the list ends.
 */
export function useScrollToCard(
  id,
  { disabled = false, ready = true, itemCount = 0, hasNextPage = false, isFetchingNextPage = false, onLoadMore = null } = {},
) {
  const scrolledFor = useRef(null)

  useEffect(() => {
    if (!id || disabled) {
      scrolledFor.current = null
      return
    }
    if (!ready || scrolledFor.current === id) return

    if (centerCard(id)) {
      scrolledFor.current = id
      return
    }

    if (hasNextPage && !isFetchingNextPage && typeof onLoadMore === 'function') {
      onLoadMore()
    }
  }, [id, disabled, ready, itemCount, hasNextPage, isFetchingNextPage, onLoadMore])
}
