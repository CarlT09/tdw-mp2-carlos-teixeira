import { Link, Outlet, useLocation } from 'react-router-dom'
import Catalogue from '../components/Catalogue'
import PageHead from '../components/PageHead'
import OrbitDiagram from '../art/OrbitDiagram'
import { SATS, typeById } from '../data'

function Card({ s, to }) {
  const t = typeById(s.kind)
  return (
    <Link
      to={to}
      className="group relative flex w-full flex-1 flex-col border border-paper/30 bg-ink-2 p-5 text-left text-paper transition-colors hover:border-paper"
    >
      <div className="flex items-start justify-between font-mono text-[11px] uppercase tracking-[0.16em]">
        <span className="opacity-60">{s.no}</span>
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full" style={{ background: s.accent }} />
          Active
        </span>
      </div>
      <h3 className="mt-5 min-h-[1.9em] font-display text-[clamp(32px,2.9vw,44px)] leading-[0.95] tracking-tight transition-colors group-hover:text-ochre">{s.name}</h3>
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
}

export default function ActivePage() {
  const { search } = useLocation()
  return (
    <section className="min-h-screen bg-ink text-paper">
      <PageHead
        dark
        no="02"
        eyebrow="In service today · 8 selected"
        title={
          <>
            Active <em className="text-ochre">satellites</em>
          </>
        }
        text="Eight working spacecraft, flying as you read this. Open one to see its orbit, and the family it belongs to."
      />
      <Catalogue dark items={SATS} noun="satellites" card={(s) => <Card s={s} to={`/active/${s.id}${search}`} />} />
      <p className="mt-10 px-[var(--gutter)] pb-14 font-mono text-[11px] uppercase tracking-[0.14em] opacity-50">
        Orbit drawings are schematic and not to scale. Figures rounded.
      </p>
      <Outlet />
    </section>
  )
}