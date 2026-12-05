import { Link } from 'react-router-dom'
import PageHead from '../components/PageHead'
import Reveal from '../components/Reveal'
import { AltitudeLadder } from '../art/OrbitDiagram'

const ZONES = [
  {
    tag: 'LEO · Low Earth Orbit',
    range: '160 – 2,000 km',
    text: 'Closest to Earth. Space stations, Earth-imaging satellites and broadband constellations fly here, completing a full lap in roughly 90 to 100 minutes.',
  },
  {
    tag: 'MEO · Medium Earth Orbit',
    range: '2,000 – 35,786 km',
    text: 'Home to navigation systems like GPS and Galileo. High enough to see huge parts of the globe at once, looping Earth twice a day.',
  },
  {
    tag: 'GEO · Geostationary Orbit',
    range: '35,786 km',
    text: 'Far above the equator, matching Earth’s rotation speed. From the ground, these weather and TV satellites appear frozen in one spot in the sky.',
  },
]

const TERMS = [
  {
    label: 'Altitude',
    desc: 'How high the spacecraft flies above Earth’s surface, measured in kilometres.',
  },
  {
    label: 'Lap time (Period)',
    desc: 'How long it takes to circle Earth once. Lower satellites move much faster than high ones.',
  },
  {
    label: 'Tilt (Inclination)',
    desc: 'The angle of the orbit relative to the equator: 0° stays over the equator; ~90° passes over the poles.',
  },
]

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-paper pb-24 text-ink">
      <PageHead
        no="03"
        eyebrow="About the atlas"
        title={
          <>
            What is <em className="text-vermilion">Perigee</em>?
          </>
        }
        text="An illustrated guide to the machines circling our planet, built to make orbital science clear without heavy jargon."
      />

      <div className="mx-auto max-w-[1260px] px-[var(--gutter)]">
        {/* Intro + Callout */}
        <Reveal className="border-t border-ink pt-10">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">01 · The idea</div>
              <h2 className="mt-3 font-display text-[clamp(36px,4vw,56px)] leading-[0.95] tracking-tight">
                A field guide for what flies above your head.
              </h2>
              <p className="mt-5 text-[16px] leading-[1.65] text-ink/85">
                Thousands of active spacecraft are orbiting Earth right now, handling weather forecasts, phone maps, climate monitoring, and
                live television. Perigee organizes them like a printed scientific atlas—separating general spacecraft families on warm paper
                from live working satellites on deep navy ink.
              </p>
            </div>

            <div className="flex flex-col justify-between gap-6 border border-ink bg-cream/60 p-6">
              <div className="border-l-2 border-vermilion bg-vermilion/10 p-4">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">Why the name “Perigee”?</div>
                <p className="mt-2 text-[15px] leading-snug text-ink/90">
                  In spaceflight, <strong>perigee</strong> is the point in an orbit where a satellite passes closest to Earth.
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-4 border-t border-ink/25 pt-4 font-mono text-[11px]">
                <div>
                  <dt className="uppercase tracking-[0.14em] text-ink/55">Module</dt>
                  <dd className="mt-1 text-ink">TDW · MCTW (M2A)</dd>
                </div>
                <div>
                  <dt className="uppercase tracking-[0.14em] text-ink/55">Author</dt>
                  <dd className="mt-1 text-ink">Carlos Teixeira</dd>
                </div>
              </dl>
            </div>
          </div>
        </Reveal>

        {/* Orbital zones with shared AltitudeLadder */}
        <Reveal className="mt-16 border-t border-ink pt-10">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">02 · Where satellites fly</div>
          <h2 className="mt-3 font-display text-[clamp(34px,3.6vw,48px)] leading-[0.95] tracking-tight">
            Three main orbital neighbourhoods
          </h2>

          <div className="mt-8 border border-ink bg-cream/60 p-6">
            <div className="mb-4 font-mono text-[10px] uppercase tracking-[0.16em] text-ink/60">
              Orbital zones · altitude, log scale (km)
            </div>
            <AltitudeLadder
              bands={[
                [400, 800],
                [20000, 20400],
                [35786, 35786],
              ]}
            />
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {ZONES.map((z) => (
              <div key={z.tag} className="border border-ink bg-cream/40 p-6">
                <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-vermilion">{z.range}</div>
                <h3 className="mt-2 font-display text-[28px] leading-tight">{z.tag}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/80">{z.text}</p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* How to read each plate + Technical notes */}
        <Reveal className="mt-16 border-t border-ink pt-10">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/60">03 · Plain-English glossary</div>
              <h2 className="mt-3 font-display text-[clamp(32px,3.2vw,44px)] leading-[0.95] tracking-tight">How to read each plate</h2>
              <dl className="mt-6">
                {TERMS.map((item) => (
                  <div key={item.label} className="border-t border-ink/30 py-4">
                    <dt className="font-mono text-[11px] uppercase tracking-[0.16em] text-vermilion">{item.label}</dt>
                    <dd className="mt-1.5 text-[15px] leading-relaxed text-ink/85">{item.desc}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="flex flex-col justify-between border border-ink bg-ink p-7 text-paper">
              <div>
                <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-ochre">04 · About the build</div>
                <h2 className="mt-3 font-display text-[clamp(32px,3.2vw,44px)] leading-[0.95] tracking-tight">Interactive web atlas</h2>
                <p className="mt-4 text-[15px] leading-relaxed text-paper/80">
                  Built with React, Vite, Tailwind CSS, React Router, and TanStack Query, pulling live orbital tracking data from CelesTrak.
                  Explorer accounts and saved watchlists are powered by Firebase Authentication, tested with Vitest, and deployed on
                  Cloudflare Pages.
                </p>
              </div>

              <div className="mt-8 flex flex-wrap gap-4 border-t border-paper/20 pt-6">
                <Link
                  to="/types"
                  className="border border-paper bg-paper px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink shadow-[4px_4px_0_0_#E8512B] transition-colors hover:bg-vermilion hover:text-cream"
                >
                  Explore 01 Types →
                </Link>
                <Link
                  to="/active"
                  className="border border-paper/50 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:border-paper hover:bg-paper/10"
                >
                  Explore 02 Active →
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
