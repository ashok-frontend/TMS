import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { usersApi, type RegisterInput } from '../../api/users'
import { rolesApi, type Role } from '../../api/roles'
import { getErrorMessage } from '../../api/errors'

const emptyForm: RegisterInput = { fullName: '', email: '', password: '', role: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function UserRegister() {
  const navigate = useNavigate()
  const [roles, setRoles] = useState<Role[]>([])
  const [form, setForm] = useState<RegisterInput>(emptyForm)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()
    rolesApi
      .list(controller.signal)
      .then(setRoles)
      .catch((err) => {
        if ((err as Error).name !== 'AbortError') setError(getErrorMessage(err))
      })
    return () => controller.abort()
  }, [])

  const updateField = (key: keyof RegisterInput, value: string) => {
    setForm((current) => ({ ...current, [key]: value }))
    setError('')
  }

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault()

    if (!form.fullName.trim()) return setError('Enter the full name.')
    if (!emailPattern.test(form.email.trim())) return setError('Enter a valid email address.')
    if (form.password.length < 8) return setError('Password must be at least 8 characters.')
    if (!form.role) return setError('Select a role.')

    setIsSaving(true)
    try {
      await usersApi.register(form)
      navigate('/users', { replace: true })   // go back to the list
    } catch (err) {
      setError(getErrorMessage(err))
      setIsSaving(false)
    }
  }

  return (
    <div className="container py-4" style={{ maxWidth: 640 }}>
      <h1 className="h3 mb-3">Register user</h1>

      <form className="card card-body" onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label className="form-label" htmlFor="fullName">Full name</label>
          <input id="fullName" className="form-control" value={form.fullName}
            onChange={(e) => updateField('fullName', e.currentTarget.value)} />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" type="email" className="form-control" value={form.email}
            onChange={(e) => updateField('email', e.currentTarget.value)} />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="password">Password</label>
          <input id="password" type="password" className="form-control" value={form.password}
            autoComplete="new-password"
            onChange={(e) => updateField('password', e.currentTarget.value)} />
        </div>

        <div className="mb-3">
          <label className="form-label" htmlFor="role">Role</label>
          <select id="role" className="form-select" value={form.role}
            onChange={(e) => updateField('role', e.currentTarget.value)}>
            <option value="">Select a role</option>
            {roles.map((role) => (
              <option key={role.id} value={role.name}>{role.name}</option>
            ))}
          </select>
        </div>

        {error && <p className="text-danger" role="alert">{error}</p>}

        <div className="d-flex gap-2">
          <button className="btn btn-primary" type="submit" disabled={isSaving}>
            {isSaving ? 'Registering...' : 'Register'}
          </button>
          <Link className="btn btn-outline-secondary" to="/users">Cancel</Link>
        </div>
      </form>
    </div>
  )
}