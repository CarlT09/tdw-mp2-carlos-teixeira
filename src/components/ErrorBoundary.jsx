import { Component } from 'react'

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { error: null }
  }

  static getDerivedStateFromError(error) {
    return { error }
  }

  componentDidCatch(error) {
    console.error('Atlas error boundary:', error)
  }

  render() {
    if (this.state.error) {
      return (
        <section className="flex min-h-screen items-center justify-center bg-paper px-6 py-24 text-ink">
          <div className="w-full max-w-[560px] border border-ink border-l-4 border-l-vermilion bg-cream p-8 shadow-[10px_10px_0_0_#E8512B]">
            <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-vermilion">Application error</div>
            <h1 className="mt-2 font-display text-[44px] leading-[0.95]">Something broke in orbit.</h1>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/80">
              An unexpected display error occurred. You can try rendering again or return to the start page.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => this.setState({ error: null })}
                className="border border-ink bg-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-paper transition-colors hover:bg-vermilion hover:text-cream"
              >
                Try again
              </button>
              <a
                href="/"
                className="border border-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors hover:bg-ink hover:text-paper"
              >
                Back to Home
              </a>
            </div>
          </div>
        </section>
      )
    }

    return this.props.children
  }
}
