import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { authUsersApi, type AuthUser, type AuthUserInput } from './authUsers'
import { getErrorMessage } from '../api/errors'

const emptyForm: AuthUserInput = { username: '', email: '', password: '', role: 'admin' }

export default function AccessUsers() {
  const [users, setUsers] = useState<AuthUser[]>([])
  const [form, setForm] = useState<AuthUserInput>(emptyForm)
  const [error, setError] = useState('')
  const [isSaving, setIsSaving] = useState(false)

  const loadUsers = useCallback(async (signal?: AbortSignal) => {
    try {
      setUsers(await authUsersApi.list(signal))
    } catch (err) {
      if ((err as Error).name !== 'AbortError') setError(getErrorMessage(err))
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    void loadUsers(controller.signal)
    return () => controller.abort()
  }, [loadUsers])

  const submit = async (event: FormEvent) => {
    event.preventDefault()
    setError('')
    if (form.username.trim().length < 3) return setError('Username must be at least 3 characters.')
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    setIsSaving(true)
    try {
      const created = await authUsersApi.create(form)
      setUsers((current) => [...current, created])
      setForm(emptyForm)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Access users</h1>
        <Link className="btn btn-outline-secondary" to="/">Dashboard</Link>
      </div>
      <p className="text-muted">Create login accounts for people who need dashboard access.</p>
      <form className="card card-body mb-4" onSubmit={submit}>
        <h2 className="h5">Create account</h2>
        <div className="row g-3">
          <div className="col-md-6">
            <label className="form-label" htmlFor="access-username">Username</label>
            <input id="access-username" className="form-control" value={form.username}
              onChange={(event) => setForm({ ...form, username: event.currentTarget.value })} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="access-email">Email</label>
            <input id="access-email" type="email" className="form-control" value={form.email}
              onChange={(event) => setForm({ ...form, email: event.currentTarget.value })} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="access-password">Password</label>
            <input id="access-password" type="password" className="form-control" minLength={8}
              autoComplete="new-password" value={form.password}
              onChange={(event) => setForm({ ...form, password: event.currentTarget.value })} required />
          </div>
          <div className="col-md-6">
            <label className="form-label" htmlFor="access-role">Role</label>
            <select id="access-role" className="form-select" value={form.role}
              onChange={(event) => setForm({ ...form, role: event.currentTarget.value as AuthUserInput['role'] })}>
              <option value="admin">Admin</option>
              <option value="super_admin">Super admin</option>
            </select>
          </div>
        </div>
        {error && <p className="text-danger mt-3 mb-0" role="alert">{error}</p>}
        <div className="mt-3"><button className="btn btn-primary" disabled={isSaving}>
          {isSaving ? 'Creating...' : 'Create user'}
        </button></div>
      </form>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead><tr><th>Username</th><th>Email</th><th>Role</th></tr></thead>
          <tbody>{users.map((user) => <tr key={user.id}>
            <td>{user.username}</td><td>{user.email}</td><td>{user.role}</td>
          </tr>)}</tbody>
        </table>
      </div>
    </div>
  )
}
