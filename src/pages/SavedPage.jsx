import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import OrbitDiagram from '../art/OrbitDiagram'
import { useAtlas } from '../context/AtlasContext'
import { typeById } from '../data'

export default function SavedPage() {
  const { user, saved, toggleSaved, updateNote, logout } = useAtlas()

  return (
    <section className="min-h-screen bg-paper pb-24 text-ink">
      <PageHead
        no="04"
        eyebrow={`Private watchlist · ${saved.length} saved`}
        title={
          <>
            Saved <em className="text-vermilion">satellites</em>
          </>
        }
        text="Your personal shelf of spacecraft. Only signed-in explorers can view and edit these notes."
      />

      <div className="mx-auto max-w-[1260px] px-[var(--gutter)]">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-ink py-4">
          <div className="font-mono text-[11px] uppercase tracking-[0.16em]">
            Signed in as <span className="text-vermilion">{user?.email}</span>
          </div>
          <button
            type="button"
            onClick={logout}
            className="border border-ink bg-ink px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-vermilion hover:text-cream"
          >
            Sign out
          </button>
        </div>

        {saved.length === 0 ? (
          <div className="border border-ink bg-cream/70 p-10 text-center">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/60">Empty shelf</div>
            <h2 className="mt-2 font-display text-[38px] leading-tight">No satellites saved yet</h2>
            <p className="mx-auto mt-3 max-w-[440px] text-[15px] leading-relaxed text-ink/80">
              Open any spacecraft in the active catalogue and click “Save to watchlist” to add it here.
            </p>
            <Link
              to="/active"
              className="mt-6 inline-block border border-ink bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper shadow-[4px_4px_0_0_#E8512B] transition-colors hover:bg-vermilion"
            >
              Browse 02 Active satellites →
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {saved.map((item) => {
              const t = typeById(item.kind) || typeById('observation')
              return (
                <article
                  key={item.id}
                  className="pop flex flex-col border border-ink bg-cream p-5 shadow-[5px_5px_0_0_#0F1B3D]"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
                        {item.no} · {item.orbitZone}
                      </div>
                      <h2 className="mt-1 font-display text-[32px] leading-[0.95]">{item.name}</h2>
                      <div className="mt-2 font-mono text-[11px] text-ink/70">
                        {item.altLabel} · {t.name}
                      </div>
                    </div>
                    <div className="h-20 w-20 shrink-0 border border-ink/25 bg-ink p-1">
                      <OrbitDiagram
                        alt={item.alt || 500}
                        incl={item.incl || 51.6}
                        stroke="#F1E8D4"
                        accent={item.accent || '#F2B52E'}
                        earth="#2A4BB5"
                        className="h-full w-full"
                      />
                    </div>
                  </div>

                  <label className="mt-5 block">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">Observation notes</span>
                    <textarea
                      rows={3}
                      value={item.note || ''}
                      onChange={(e) => updateNote(item.id, e.target.value)}
                      placeholder="Write a quick note about this satellite..."
                      className="mt-1.5 w-full resize-none rounded-none border border-ink/35 bg-paper p-3 text-[14px] text-ink focus:border-vermilion focus:outline-none"
                    />
                  </label>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-ink/20 pt-4">
                    <Link
                      to={`/active/${item.id}`}
                      className="font-mono text-[11px] uppercase tracking-[0.14em] text-ink hover:text-vermilion"
                    >
                      Inspect plate →
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleSaved(item)}
                      className="border border-ink/40 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink/75 transition-colors hover:border-vermilion hover:bg-vermilion hover:text-cream"
                    >
                      Remove
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}