import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import TypesPage from './components/TypesPage'
import ActivePage from './components/ActivePage'
import Detail from './components/Detail'
import useRoute from './lib/useRoute'

export default function App() {
  const route = useRoute()
  const [open, setOpen] = useState(null)
  useEffect(() => setOpen(null), [route])

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header route={route} />
      <main key={route}>
        {route === 'home' && <Hero />}
        {route === 'types' && <TypesPage onOpen={(id) => setOpen({ kind: 'type', id })} />}
        {route === 'active' && <ActivePage onOpen={(id) => setOpen({ kind: 'sat', id })} />}
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 bg-ink px-[var(--gutter)] py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
        <span>Perigee · An atlas of artificial satellites</span>
        <span>Visual exploration · Not to scale</span>
      </footer>
      <Detail open={open} setOpen={setOpen} />
    </div>
  )
}