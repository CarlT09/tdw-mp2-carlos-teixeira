import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import ProtectedRoute from '../components/ProtectedRoute'
import { ErrorState } from '../components/AtlasStates'

const mockUseAtlas = vi.fn()

vi.mock('../context/AtlasContext', () => ({
  useAtlas: () => mockUseAtlas(),
}))

describe('ProtectedRoute & ErrorState', () => {
  it('redirects unauthenticated users to /login', () => {
    mockUseAtlas.mockReturnValue({ user: null, authLoading: false })

    render(
      <MemoryRouter initialEntries={['/saved']}>
        <Routes>
          <Route path="/login" element={<div>Login screen</div>} />
          <Route
            path="/saved"
            element={
              <ProtectedRoute>
                <div>Secret watchlist</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('Login screen')).toBeInTheDocument()
    expect(screen.queryByText('Secret watchlist')).not.toBeInTheDocument()
  })

  it('renders protected content when signed in', () => {
    mockUseAtlas.mockReturnValue({ user: { uid: 'u1', email: 'test@perigee.dev' }, authLoading: false })

    render(
      <MemoryRouter initialEntries={['/saved']}>
        <Routes>
          <Route
            path="/saved"
            element={
              <ProtectedRoute>
                <div>Secret watchlist</div>
              </ProtectedRoute>
            }
          />
        </Routes>
      </MemoryRouter>,
    )

    expect(screen.getByText('Secret watchlist')).toBeInTheDocument()
  })

  it('renders ErrorState and triggers retry callback', () => {
    const onRetry = vi.fn()
    render(<ErrorState title="Could not load satellites" message="Network offline" onRetry={onRetry} />)

    expect(screen.getByText('Could not load satellites')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalledTimes(1)
  })
})
