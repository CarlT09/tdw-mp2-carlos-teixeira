import { Link, NavLink } from 'react-router-dom'

export default function Header() {
  const link = (to, no, short, long, end = false) => (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative font-mono text-[11px] uppercase tracking-[0.14em] transition-colors hover:text-vermilion md:text-[12px] md:tracking-[0.16em] ${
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
        <nav className="flex items-center gap-5 md:gap-10">
          {link('/', '', 'Home', 'Home', true)}
          {link('/types', '01', 'Types', 'Types')}
          {link('/active', '02', 'Active', 'Active satellites')}
          {link('/about', '03', 'About', 'About')}
        </nav>
        <div className="hidden font-mono text-[11px] uppercase tracking-[0.16em] opacity-60 xl:block">
          An atlas of artificial satellites · Vol. I
        </div>
      </div>
    </header>
  )
}