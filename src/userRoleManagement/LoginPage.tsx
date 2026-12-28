import { useState, type FormEvent } from 'react'
import { Navigate, useLocation, useNavigate } from 'react-router-dom'
import { getErrorMessage } from '../api/errors'
import { useAuth } from './AuthContext'

export default function LoginPage() {
  const { user, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (user) return <Navigate to="/" replace />

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)
    try {
      await login(username, password)
      const from = (location.state as { from?: string } | null)?.from ?? '/'
      navigate(from, { replace: true })
    } catch (err) {
      setError(getErrorMessage(err))
      setIsSubmitting(false)
    }
  }

  return (
    <div className="auth-page">
      <form className="card card-body auth-card" onSubmit={submit}>
        <div className="text-center mb-3">
          <span className="brand-mark" aria-hidden="true">P</span>
          <h1 className="h3 mt-3 mb-1">Sign in</h1>
          <p className="text-muted mb-0">Enter your account details to continue.</p>
        </div>
        <label className="form-label" htmlFor="username">Username</label>
        <input id="username" className="form-control mb-3" autoComplete="username"
          value={username} onChange={(event) => setUsername(event.currentTarget.value)} required />
        <label className="form-label" htmlFor="password">Password</label>
        <input id="password" type="password" className="form-control mb-3"
          autoComplete="current-password" value={password}
          onChange={(event) => setPassword(event.currentTarget.value)} required />
        {error && <p className="text-danger" role="alert">{error}</p>}
        <button className="btn btn-primary w-100" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}
