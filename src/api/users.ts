import { request, ApiError } from './client'

export type UserStatus = 'Active' | 'Inactive'

export interface User {
  id: number
  fullName: string
  email: string
  role: string
  status: UserStatus
  createdAt: string
}

export interface RegisterInput {
  fullName: string
  email: string
  password: string
  role: string
}

// What json-server returns (it includes the password)
type UserRecord = User & { password?: string }

// Never let the password travel further into the app
const toUser = ({ password: _password, ...user }: UserRecord): User => user

export const usersApi = {
  list: async (signal?: AbortSignal) => {
    const records = await request<UserRecord[]>('/users?_sort=createdAt&_order=desc', { signal })
    return records.map(toUser)
  },

  register: async (input: RegisterInput) => {
    const email = input.email.trim().toLowerCase()

    // Duplicate check (a real backend does this and returns 409)
    const existing = await request<UserRecord[]>(`/users?email=${encodeURIComponent(email)}`)
    if (existing.length > 0) {
      throw new ApiError(409, 'This email is already registered.')
    }

    const created = await request<UserRecord>('/users', {
      method: 'POST',
      body: JSON.stringify({
        ...input,
        email,
        fullName: input.fullName.trim(),
        status: 'Active',
        createdAt: new Date().toISOString(),
      }),
    })
    return toUser(created)
  },

  updateRole: async (id: number, role: string) =>
    toUser(await request<UserRecord>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify({ role }) })),

  updateStatus: async (id: number, status: UserStatus) =>
    toUser(await request<UserRecord>(`/users/${id}`, { method: 'PATCH', body: JSON.stringify({ status }) })),

  remove: (id: number) => request<void>(`/users/${id}`, { method: 'DELETE' }),
}