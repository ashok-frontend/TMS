import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { usersApi, type User } from '../../api/users'
import { getErrorMessage } from '../../api/errors'

export default function Users() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const loadUsers = useCallback(async (signal?: AbortSignal) => {
    setIsLoading(true)
    setError('')
    try {
      setUsers(await usersApi.list(signal))
    } catch (err) {
      if ((err as Error).name === 'AbortError') return
      setError(getErrorMessage(err))
    } finally {
      if (!signal?.aborted) setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const controller = new AbortController()
    loadUsers(controller.signal)
    return () => controller.abort()
  }, [loadUsers])

  const deleteUser = async (user: User) => {
    if (!window.confirm(`Delete ${user.fullName}? This action cannot be undone.`)) return
    try {
      await usersApi.remove(user.id)
      setUsers((current) => current.filter((u) => u.id !== user.id))
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h1 className="h3 mb-0">Users</h1>
        <Link className="btn btn-primary" to="/users/register">Register user</Link>
      </div>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}{' '}
          <button className="btn btn-link p-0" type="button" onClick={() => loadUsers()}>
            Retry
          </button>
        </div>
      )}

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">Email</th>
              <th scope="col">Role</th>
              <th scope="col">Status</th>
              <th scope="col"><span className="visually-hidden">Actions</span></th>
            </tr>
          </thead>
          <tbody>
            {isLoading && <tr><td colSpan={5}>Loading users...</td></tr>}
            {!isLoading && !error && users.length === 0 && (
              <tr><td colSpan={5}>No users registered yet.</td></tr>
            )}
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.fullName}</td>
                <td>{user.email}</td>
                <td>{user.role}</td>
                <td>{user.status}</td>
                <td className="text-end">
                  <button
                    className="btn btn-sm btn-outline-danger"
                    type="button"
                    disabled={user.role === 'Super Admin'}
                    onClick={() => deleteUser(user)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}