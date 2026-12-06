import { Link, Outlet, useLocation, useParams } from 'react-router-dom'
import Catalogue from '../components/Catalogue'
import PageHead from '../components/PageHead'
import Plate from '../art/Plate'
import SatelliteArt from '../art/SatelliteArt'
import { TYPES } from '../data'
import { useScrollToCard } from '../hooks/useScrollToCard'

function Card({ t, i, to }) {
  return (
    <Link to={to} state={{ fromList: true }} data-card-id={t.id} className={`group block w-full text-left ${i % 2 ? 'sm:mt-12' : ''}`}>
      <Plate tone={t.tone} dark={t.dark} className="aspect-[4/4.4] border border-ink">
        <div className="absolute left-5 top-5 font-mono text-[11px] uppercase tracking-[0.18em]">Fig. {t.no}</div>
        <div className="absolute right-5 top-5 border border-current px-2 py-[2px] font-mono text-[11px] tracking-[0.14em]">{t.orbit}</div>
        <SatelliteArt
          kind={t.id}
          className="absolute inset-[9%] h-[82%] w-[82%] transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-[1.07]"
        />
        <div className="absolute inset-x-5 bottom-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.16em] opacity-0 transition-opacity group-hover:opacity-100">
          <span>Open plate</span>
          <span>+</span>
        </div>
      </Plate>
      <div className="mt-3 border-t border-ink pt-3">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-display text-[clamp(30px,2.6vw,38px)] leading-[0.95] tracking-tight transition-colors group-hover:text-vermilion">
            {t.name}
          </h3>
        </div>
        <p className="mt-2 min-h-[42px] text-[14px] leading-snug text-ink/75">{t.short}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-4 border-t border-ink/25 pt-3 font-mono text-[11px] uppercase tracking-[0.1em]">
          <div>
            <dt className="opacity-50">Altitude</dt>
            <dd className="mt-0.5 normal-case tracking-normal">{t.altitude}</dd>
          </div>
          <div>
            <dt className="opacity-50">Flying</dt>
            <dd className="mt-0.5 normal-case tracking-normal">{t.count}</dd>
          </div>
        </dl>
      </div>
    </Link>
  )
}

export default function TypesPage() {
  const { id } = useParams()
  const { search, state } = useLocation()
  useScrollToCard(id, { disabled: Boolean(state?.fromList) })
  return (
    <section className="bg-paper">
      <PageHead
        no="01"
        eyebrow="Field guide · 8 families"
        title={
          <>
            What <em className="text-vermilion">satellites</em> are there?
          </>
        }
        text="Not every satellite is alike. Eight families of spacecraft, each shaped by the job it does and the orbit it keeps. Pick a plate to look closer."
      />
      <Catalogue items={TYPES} noun="plates" card={(t, i) => <Card t={t} i={i} to={`/types/${t.id}${search}`} />} />
      <Outlet />
    </section>
  )
}
