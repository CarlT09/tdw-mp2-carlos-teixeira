import { useState } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import PageHead from '../components/PageHead'
import { useAtlas } from '../context/AtlasContext'

export default function LoginPage() {
  const { user, firebaseConfigured, signIn, signUp, signInWithGoogle } = useAtlas()
  const location = useLocation()
  const navigate = useNavigate()

  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const from = location.state?.from
    ? `${location.state.from.pathname}${location.state.from.search || ''}`
    : '/saved'

  if (user) {
    return <Navigate to={from} replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSubmitting(true)
    try {
      if (mode === 'signin') await signIn(email, password)
      else await signUp(email, password)
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  const handleGoogle = async () => {
    setError('')
    setSubmitting(true)
    try {
      await signInWithGoogle()
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <section className="min-h-screen bg-paper pb-24 text-ink">
      <PageHead
        no="00"
        eyebrow="Explorer account"
        title={
          <>
            Sign <em className="text-vermilion">{mode === 'signin' ? 'in' : 'up'}</em>
          </>
        }
        text="Sign in to save satellites to your personal watchlist and keep observation notes."
      />

      <div className="mx-auto max-w-[480px] px-[var(--gutter)]">
        <div className="pop border border-ink bg-cream p-7 shadow-[8px_8px_0_0_#E8512B]">
          {!firebaseConfigured && (
            <div className="mb-5 border border-ink border-l-4 border-l-vermilion bg-vermilion/10 p-3 text-[14px]">
              Firebase keys are missing in <code>.env.local</code>. Add them to enable sign-in.
            </div>
          )}

          <div className="mb-6 grid grid-cols-2 border border-ink">
            <button
              type="button"
              onClick={() => {
                setMode('signin')
                setError('')
              }}
              className={`h-10 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                mode === 'signin' ? 'bg-ink text-paper' : 'hover:bg-paper'
              }`}
            >
              Sign in
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('signup')
                setError('')
              }}
              className={`h-10 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors ${
                mode === 'signup' ? 'bg-ink text-paper' : 'hover:bg-paper'
              }`}
            >
              Create account
            </button>
          </div>

          {error && (
            <div role="alert" className="mb-5 border border-ink border-l-4 border-l-vermilion bg-vermilion/10 p-3 text-[14px] text-ink">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">Email</span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="mt-1.5 h-11 w-full rounded-none border border-ink bg-paper px-3.5 text-[15px] text-ink focus:border-vermilion focus:outline-none"
              />
            </label>

            <label className="block">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/70">Password</span>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="At least 6 characters"
                className="mt-1.5 h-11 w-full rounded-none border border-ink bg-paper px-3.5 text-[15px] text-ink focus:border-vermilion focus:outline-none"
              />
            </label>

            <button
              type="submit"
              disabled={submitting || !firebaseConfigured}
              className="mt-2 h-11 w-full border border-ink bg-ink font-mono text-[11px] uppercase tracking-[0.18em] text-paper transition-colors hover:bg-vermilion hover:text-cream disabled:opacity-50"
            >
              {submitting ? 'Please wait…' : mode === 'signin' ? 'Sign in with email' : 'Create account'}
            </button>
          </form>

          <div className="my-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/50">
            <span className="h-px flex-1 bg-ink/25" />
            or
            <span className="h-px flex-1 bg-ink/25" />
          </div>

          <button
            type="button"
            onClick={handleGoogle}
            disabled={submitting || !firebaseConfigured}
            className="h-11 w-full border border-ink bg-paper font-mono text-[11px] uppercase tracking-[0.16em] text-ink transition-colors hover:bg-ink hover:text-paper disabled:opacity-50"
          >
            Continue with Google
          </button>
        </div>
      </div>
    </section>
  )
}