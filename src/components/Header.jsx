import { Link, NavLink } from 'react-router-dom'
import { useAtlas } from '../context/AtlasContext'

export default function Header() {
  const { user, saved, logout } = useAtlas()

  const link = (to, no, short, long, end = false) => (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative font-mono text-[10px] uppercase tracking-[0.12em] transition-colors hover:text-vermilion min-[420px]:text-[11px] min-[420px]:tracking-[0.14em] md:text-[12px] md:tracking-[0.16em] ${
          isActive ? 'text-vermilion' : ''
        }`
      }
    >
      {({ isActive }) => (
        <>
          {no && <span className="mr-2 hidden opacity-50 md:inline">{no}</span>}
          <span className="md:hidden">{short}</span>
          <span className="hidden md:inline">{long}</span>
          {isActive && <span className="absolute -bottom-[22px] left-0 h-[3px] w-full bg-vermilion" />}
        </>
      )}
    </NavLink>
  )

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink/15 bg-paper/80 backdrop-blur-md">
      <div className="flex h-16 items-center justify-between gap-4 px-[var(--gutter)]">
        <Link to="/" className="flex items-center gap-3" aria-label="Perigee home">
          <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden>
            <circle cx="15" cy="15" r="6" fill="#2A4BB5" stroke="#0F1B3D" strokeWidth="1.5" />
            <ellipse cx="15" cy="15" rx="13" ry="5" fill="none" stroke="#0F1B3D" strokeWidth="1.2" transform="rotate(-24 15 15)" />
            <circle cx="26" cy="9.6" r="2.2" fill="#E8512B" stroke="#0F1B3D" strokeWidth="1" />
          </svg>
          <span className="font-display text-[26px] leading-none tracking-tight max-[420px]:hidden">Perigee</span>
        </Link>

        <nav className="flex items-center gap-3 min-[420px]:gap-4 sm:gap-5 md:gap-8">
          {link('/', '', 'Home', 'Home', true)}
          {link('/types', '01', 'Types', 'Types')}
          {link('/active', '02', 'Active', 'Active satellites')}
          {link('/about', '03', 'About', 'About')}
        </nav>

        <div className="flex items-center gap-2">
          <NavLink
            to="/saved"
            className={({ isActive }) =>
              `border px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] transition-colors md:px-3 md:text-[11px] ${
                isActive ? 'border-vermilion bg-vermilion text-cream' : 'border-ink/40 hover:border-ink hover:bg-ink hover:text-paper'
              }`
            }
          >
            <span className="hidden sm:inline">Saved</span>
            <span className="sm:hidden">★</span>
            {user ? ` (${saved.length})` : ''}
          </NavLink>

          {user ? (
            <button
              type="button"
              onClick={logout}
              className="border border-ink bg-ink px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-vermilion hover:text-cream md:px-3 md:text-[11px]"
            >
              <span className="hidden sm:inline">Sign out</span>
              <span className="sm:hidden">Out</span>
            </button>
          ) : (
            <Link
              to="/login"
              className="border border-ink bg-ink px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.14em] text-paper transition-colors hover:bg-vermilion hover:text-cream md:px-3 md:text-[11px]"
            >
              Sign in
            </Link>
          )}
        </div>
      </div>
    </header>
  )
}
