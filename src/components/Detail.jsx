import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom'
import Plate from '../art/Plate'
import SatelliteArt, { PARTS } from '../art/SatelliteArt'
import OrbitDiagram, { AltitudeLadder } from '../art/OrbitDiagram'
import { TYPES, typeById } from '../data'
import { ErrorState, ModalSkeleton } from './AtlasStates'
import AtlasAlert from './AtlasAlert'
import { useAtlas } from '../context/AtlasContext'
import { useSatelliteDetail, useSatellitePhoto, useTypePhoto } from '../hooks/useSatellites'

function Shell({ onClose, children, label }) {
  useEffect(() => {
    const key = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', key)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', key)
      document.body.style.overflow = prev
    }
  }, [onClose])
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-8" role="dialog" aria-modal aria-label={label}>
      <div className="fade absolute inset-0 bg-ink/75 backdrop-blur-sm" onClick={onClose} />
      <div className="atlas-scroll pop relative grid max-h-full w-full max-w-[1260px] grid-rows-[auto] overflow-y-auto border border-ink bg-paper text-ink shadow-[12px_12px_0_0_rgba(232,81,43,1)] md:h-[min(86vh,820px)] md:grid-cols-[1.05fr_1fr] md:overflow-hidden">
        <div className="pointer-events-none sticky top-0 z-30 col-span-full -mb-12 flex justify-end md:absolute md:inset-x-0 md:top-0 md:mb-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close and return to the catalogue"
            className="pointer-events-auto flex h-12 items-center gap-3 border-b border-l border-ink bg-ink px-4 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-vermilion"
          >
            Close <span className="opacity-50">Esc</span>
            <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
              <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

const Stat = ({ k, v }) => (
  <div className="border-t border-ink px-0 pb-4 pt-2">
    <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">{k}</dt>
    <dd className="mt-1 font-display text-[24px] leading-[1.05] tracking-tight">{v}</dd>
  </div>
)

function PhotoFrame({ eyebrow, photo, isPending, emptyText }) {
  if (isPending) {
    return (
      <div className="mt-8 border border-ink bg-cream/60">
        <div className="border-b border-ink/20 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/55">
          {eyebrow} · Loading…
        </div>
        <div className="aspect-[16/10] w-full animate-pulse bg-ink/10" />
      </div>
    )
  }

  if (!photo) {
    return <div className="mt-8 border border-ink/30 bg-cream/40 px-4 py-3 font-mono text-[11px] leading-snug text-ink/60">{emptyText}</div>
  }

  return (
    <figure className="mt-8 border border-ink bg-cream/60">
      <div className="flex items-center justify-between gap-3 border-b border-ink px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/65">
        <span>{eyebrow}</span>
        <a
          href={photo.pageUrl}
          target="_blank"
          rel="noreferrer"
          className="underline decoration-ink/40 underline-offset-4 transition-colors hover:text-vermilion"
        >
          Wikipedia ↗
        </a>
      </div>
      <div className="aspect-[16/10] w-full overflow-hidden bg-ink/10">
        <img src={photo.src} alt={photo.caption} loading="lazy" className="h-full w-full object-cover" />
      </div>
      <figcaption className="border-t border-ink/20 px-4 py-2.5 font-mono text-[11px] leading-snug text-ink/80">{photo.caption}</figcaption>
    </figure>
  )
}

function TypeDetail({ t, search, onClose }) {
  const [hot, setHot] = useState(null)
  const parts = PARTS[t.id]
  const idx = TYPES.findIndex((x) => x.id === t.id)
  const next = TYPES[(idx + 1) % TYPES.length]
  const { data: photo, isPending: photoLoading } = useTypePhoto(t.id)
  return (
    <Shell onClose={onClose} label={t.name}>
      <Plate tone={t.tone} dark={t.dark} className="flex min-h-[520px] flex-col border-b border-ink md:border-b-0 md:border-r">
        <div className="relative z-10 flex items-start justify-between px-7 pt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>Plate {t.no} · Anatomy</span>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-6 py-4">
          <div className="relative aspect-square w-[min(100%,440px)]">
            <SatelliteArt kind={t.id} className="absolute inset-0 h-full w-full" />
            {parts.map((p, i) => (
              <button
                key={p.label}
                type="button"
                onMouseEnter={() => setHot(i)}
                onMouseLeave={() => setHot(null)}
                onFocus={() => setHot(i)}
                onBlur={() => setHot(null)}
                aria-label={p.label}
                className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[1.5px] border-ink font-mono text-[11px] font-medium transition-all ${
                  hot === i ? 'scale-125 bg-vermilion text-cream' : 'bg-cream text-ink'
                }`}
                style={{ left: (p.x / 240) * 100 + '%', top: (p.y / 240) * 100 + '%' }}
              >
                {i + 1}
              </button>
            ))}
          </div>
        </div>
        <ol className="relative z-10 grid grid-cols-2 gap-x-6 gap-y-1 border-t border-current/40 px-7 py-4 font-mono text-[11px]">
          {parts.map((p, i) => (
            <li
              key={p.label}
              onMouseEnter={() => setHot(i)}
              onMouseLeave={() => setHot(null)}
              className={`flex gap-3 py-1 transition-opacity ${hot !== null && hot !== i ? 'opacity-40' : ''}`}
            >
              <span className="opacity-60">{i + 1}</span>
              <span>
                <span className="uppercase tracking-[0.1em]">{p.label}</span>
                <span
                  className={`block text-[11px] leading-snug opacity-0 transition-all ${hot === i ? 'max-h-20 opacity-80' : 'max-h-0'} overflow-hidden`}
                >
                  {p.text}
                </span>
              </span>
            </li>
          ))}
        </ol>
      </Plate>

      <div className="relative flex flex-col md:overflow-hidden">
        <div className="hidden h-12 shrink-0 border-b border-ink/15 md:block" />
        <div className="atlas-scroll flex-1 md:overflow-y-auto">
          <div className="px-7 pb-10 pt-8 md:px-10">
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
              Type {t.no} / 08 · {t.orbit}
            </div>
            <h2 className="mt-3 font-display text-[clamp(48px,6vw,84px)] leading-[0.92] tracking-[-0.025em]">{t.name}</h2>
            <p className="mt-6 text-[16px] leading-[1.6] text-ink/85">{t.lede}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              <Stat k="Altitude" v={t.altitude} />
              <Stat k="Lap time" v={t.period} />
              <Stat k="Tilt" v={t.inclination} />
              <Stat k="Lifespan" v={t.life} />
              <Stat k="Working now" v={t.count} />
              <Stat k="Orbit" v={t.orbit} />
            </dl>

            <div className="mt-8 grid items-center gap-6 border border-ink bg-cream/60 p-5 sm:grid-cols-[1fr_150px]">
              <div>
                <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                  Where it flies · altitude, log scale (km)
                </div>
                <AltitudeLadder bands={t.bands} accent={t.tone === '#0F1B3D' ? '#E8512B' : t.tone} />
              </div>
              <OrbitDiagram alt={t.alt} incl={t.incl} className="mx-auto h-[150px] w-[150px]" />
            </div>
            <PhotoFrame
              eyebrow="Real-world example"
              photo={photo}
              isPending={photoLoading}
              emptyText={`Archival photo unavailable for ${t.name}.`}
            />

            <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em]">How it works</h3>
            <ol className="mt-3">
              {t.how.map((h, i) => (
                <li key={i} className="flex gap-5 border-t border-ink/30 py-3 text-[15px] leading-snug">
                  <span className="font-display text-[26px] leading-none text-vermilion">{i + 1}</span>
                  {h}
                </li>
              ))}
            </ol>

            <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em]">See live examples</h3>
            <Link
              to={`/active?type=${t.id}`}
              className="group mt-3 flex w-full items-center justify-between border border-ink bg-ink px-5 py-4 text-left text-paper transition-colors hover:bg-vermilion"
            >
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">Live CelesTrak catalogue</span>
                <span className="font-display text-[28px] leading-none">Browse {t.name} satellites</span>
              </span>
              <svg width="22" height="14" viewBox="0 0 22 14" aria-hidden className="transition-transform group-hover:translate-x-1">
                <path d="M0 7H20M14 1l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </Link>

            <Link
              to={`/types/${next.id}${search}`}
              className="mt-10 flex w-full items-center justify-between border-t border-ink pt-4 font-mono text-[11px] uppercase tracking-[0.16em] hover:text-vermilion"
            >
              <span>Next plate · {next.no}</span>
              <span className="font-display text-[22px] normal-case tracking-normal">{next.name} →</span>
            </Link>
          </div>
        </div>
      </div>
    </Shell>
  )
}

function SatDetail({ s }) {
  const t = typeById(s.kind) || typeById('observation')
  const ladderAlt = Math.min(s.alt, 39000)
  const { user, isSaved, toggleSaved } = useAtlas()
  const location = useLocation()
  const navigate = useNavigate()
  const saved = isSaved(s.id)
  const { data: photo, isPending: photoLoading } = useSatellitePhoto(s)

  return (
    <>
      <Plate tone={t.tone} dark={t.dark} className="flex min-h-[520px] flex-col border-b border-ink md:border-b-0 md:border-r">
        <div className="relative z-10 flex items-start justify-between px-7 pt-6 font-mono text-[11px] uppercase tracking-[0.18em]">
          <span>{s.no} · Specimen</span>
        </div>
        <div className="relative flex flex-1 items-center justify-center px-6 py-4">
          <div className="relative aspect-square w-[min(100%,420px)]">
            <SatelliteArt kind={s.kind} className="drift absolute inset-0 h-full w-full" />
          </div>
        </div>
        <div className="relative z-10 flex items-end justify-between gap-4 px-7 pb-6">
          <div className="max-w-[220px] font-mono text-[11px] uppercase leading-snug tracking-[0.14em] opacity-80">
            Generic {t.name.toLowerCase()} craft. Real hardware differs in detail.
          </div>
          <div
            className="relative h-[150px] w-[150px] shrink-0 border border-current/60 p-1"
            style={{ background: t.dark ? 'rgba(15,27,61,.6)' : 'rgba(251,246,234,.7)' }}
          >
            <OrbitDiagram
              alt={s.alt}
              incl={s.incl}
              accent={s.accent === t.tone ? '#E8512B' : s.accent}
              stroke={t.dark ? '#F1E8D4' : '#0F1B3D'}
              className="h-full w-full"
            />
            <div className="absolute -top-2 left-2 bg-current px-1.5 font-mono text-[9px] uppercase tracking-[0.14em]">
              <span className={t.dark ? 'text-ink' : 'text-paper'}>Orbit</span>
            </div>
          </div>
        </div>
      </Plate>

      <div className="relative flex flex-col md:overflow-hidden">
        <div className="hidden h-12 shrink-0 border-b border-ink/15 md:block" />
        <div className="atlas-scroll flex-1 md:overflow-y-auto">
          <div className="px-7 pb-10 pt-8 md:px-10">
            <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">
              <span className="h-2 w-2 rounded-full bg-teal" />
              Tracked live · launched {s.launched}
            </div>
            <h2 className="mt-3 font-display text-[clamp(48px,6vw,84px)] leading-[0.92] tracking-[-0.025em]">{s.name}</h2>
            <div className="mt-3 font-mono text-[12px] uppercase tracking-[0.14em] text-ink/70">{s.operator}</div>
            <div className="mt-5">
              <button
                type="button"
                onClick={() => {
                  if (!user) {
                    navigate('/login', { state: { from: location } })
                    return
                  }
                  toggleSaved(s)
                }}
                className={`border border-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                  saved ? 'bg-vermilion text-cream' : 'bg-cream text-ink hover:bg-ink hover:text-paper'
                }`}
              >
                {!user ? 'Sign in to save +' : saved ? 'Saved in watchlist ✓' : 'Save to watchlist +'}
              </button>
            </div>
            <p className="mt-6 text-[16px] leading-[1.6] text-ink/85">{s.lede}</p>

            <dl className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-3">
              <Stat k="Altitude" v={s.altLabel} />
              <Stat k="Lap time" v={s.period} />
              <Stat k="Tilt" v={s.inclLabel} />
              <Stat k="Launched" v={s.launched} />
              <Stat k="NORAD ID" v={`#${s.id}`} />
              <Stat k="Orbit" v={s.orbitZone} />
            </dl>

            <div className="mt-8 border border-ink bg-cream/60 p-5">
              <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                Where it flies · altitude, log scale (km)
              </div>
              <AltitudeLadder bands={[[ladderAlt * 0.97, ladderAlt * 1.03]]} accent={s.accent === '#F3B6A6' ? '#E8512B' : s.accent} />
            </div>

            <div className="mt-8 flex gap-4 border-l-2 border-vermilion bg-vermilion/10 p-4 text-[15px] leading-snug">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">Did you know</span>
              <span>{s.fact}</span>
            </div>
            <PhotoFrame
              eyebrow="Archival photograph"
              photo={photo}
              isPending={photoLoading}
              emptyText={`No archival photograph indexed for ${s.name} on Wikipedia — generic ${t.name.toLowerCase()} plate shown on the left.`}
            />

            <h3 className="mt-10 font-mono text-[11px] uppercase tracking-[0.2em]">Belongs to the family</h3>
            <Link
              to={`/types/${t.id}`}
              className="group mt-3 grid w-full grid-cols-[96px_1fr_auto] items-center gap-5 border border-ink bg-cream/60 text-left transition-colors hover:bg-ink hover:text-paper"
            >
              <Plate tone={t.tone} dark={t.dark} className="h-[96px] border-r border-ink">
                <SatelliteArt kind={t.id} className="absolute inset-0 h-full w-full p-1.5" />
              </Plate>
              <span>
                <span className="block font-mono text-[10px] uppercase tracking-[0.16em] opacity-60">
                  Type {t.no} · {t.orbit}
                </span>
                <span className="font-display text-[32px] leading-none">{t.name}</span>
              </span>
              <span className="pr-5 font-mono text-[11px] uppercase tracking-[0.14em]">Open type →</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export function TypeModal() {
  const { id } = useParams()
  const { search } = useLocation()
  const navigate = useNavigate()
  const close = () => navigate(`/types${search}`)
  const t = TYPES.find((x) => x.id === id)
  if (!t) {
    return (
      <AtlasAlert
        key={id}
        title="Satellite type not found"
        message={`There is no satellite family called "${id}". Pick one of the plates below.`}
        onClose={() => navigate(`/types${search}`, { replace: true })}
      />
    )
  }
  return <TypeDetail key={t.id} t={t} search={search} onClose={close} />
}

export function SatModal() {
  const { id } = useParams()
  const { search } = useLocation()
  const navigate = useNavigate()
  const close = () => navigate(`/active${search}`)

  const isValidId = /^\d+$/.test(String(id))
  const { data: s, isPending, isError, error, refetch } = useSatelliteDetail(isValidId ? id : null)

  if (!isValidId || (!isPending && !isError && !s)) {
    return (
      <AtlasAlert
        key={id}
        title="Active satellite not found"
        message={`There is no active satellite with NORAD ID "${id}".`}
        onClose={() => navigate(`/active${search}`, { replace: true })}
      />
    )
  }

  const label = isPending ? 'Loading satellite' : isError ? 'Error loading satellite' : s.name

  return (
    <Shell onClose={close} label={label}>
      {isPending ? (
        <ModalSkeleton />
      ) : isError ? (
        <div className="col-span-full flex items-center justify-center p-6">
          <ErrorState title="Could not load satellite" message={error?.message} onRetry={() => refetch()} />
        </div>
      ) : (
        <SatDetail key={s.id} s={s} />
      )}
    </Shell>
  )
}
