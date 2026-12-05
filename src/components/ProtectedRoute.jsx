import { Navigate, useLocation } from 'react-router-dom'
import { useAtlas } from '../context/AtlasContext'

export default function ProtectedRoute({ children }) {
  const { user, authLoading } = useAtlas()
  const location = useLocation()

  if (authLoading) {
    return (
      <section className="flex min-h-[75vh] items-center justify-center bg-paper px-6 text-ink">
        <div className="border border-ink bg-cream px-6 py-4 font-mono text-[11px] uppercase tracking-[0.18em]">
          Checking session…
        </div>
      </section>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return children
}