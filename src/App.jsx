import { useEffect, useRef } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import { SatModal, TypeModal } from './components/Detail'
import HomePage from './pages/HomePage'
import TypesPage from './pages/TypesPage'
import ActivePage from './pages/ActivePage'
import NotFoundPage from './pages/NotFoundPage'
import AboutPage from './pages/AboutPage'
import ErrorBoundary from './components/ErrorBoundary'
import ProtectedRoute from './components/ProtectedRoute'
import LoginPage from './pages/LoginPage'
import SavedPage from './pages/SavedPage'

const TITLES = {
  home: 'Perigee — An atlas of artificial satellites',
  types: '01 Types — Perigee',
  active: '02 Active satellites — Perigee',
  about: '03 About — Perigee',
    login: 'Sign in — Perigee',
  saved: '04 Saved — Perigee',
}

export default function App() {
  const { pathname } = useLocation()
  const section = pathname.split('/')[1] || 'home'

  const prevSection = useRef(section)

  useEffect(() => {
    if (prevSection.current !== section) {
      window.scrollTo({ top: 0, behavior: 'instant' })
      prevSection.current = section
    }
  }, [section])

  useEffect(() => {
    document.title = TITLES[section] || '404 — Perigee'
  }, [section])

  return (
    <div className="min-h-screen overflow-x-clip">
      <Header />
      <main key={section}>
        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/types" element={<TypesPage />}>
              <Route path=":id" element={<TypeModal />} />
            </Route>
            <Route path="/active" element={<ActivePage />}>
              <Route path=":id" element={<SatModal />} />
            </Route>
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route
              path="/saved"
              element={
                <ProtectedRoute>
                  <SavedPage />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </ErrorBoundary>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-paper/15 bg-ink px-[var(--gutter)] py-8 font-mono text-[11px] uppercase tracking-[0.16em] text-paper/60">
        <span>Perigee · An atlas of artificial satellites</span>
        <span>Visual exploration · Not to scale</span>
      </footer>
    </div>
  )
}