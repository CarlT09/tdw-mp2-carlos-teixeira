import { useEffect, useState } from 'react'

const read = () => {
  const h = window.location.hash.replace(/^#\/?/, '')
  return h === 'types' || h === 'active' ? h : 'home'
}

export const hrefFor = (r) => (r === 'home' ? '#/' : `#/${r}`)

/** Tiny hash router: no dependencies, works under any preview proxy. */
export default function useRoute() {
  const [route, setRoute] = useState(read)
  useEffect(() => {
    const on = () => {
      setRoute(read())
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}
