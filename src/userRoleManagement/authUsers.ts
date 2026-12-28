import { ApiError, request } from '../api/client'

export type AuthRole = 'admin' | 'super_admin'

export interface AuthUser {
  id: number
  username: string
  email: string
  role: AuthRole
}

interface AuthUserRecord extends AuthUser {
  password: string
}

export interface AuthUserInput {
  username: string
  email: string
  password: string
  role: AuthRole
}

export const authUsersApi = {
  login: async (username: string, password: string): Promise<AuthUser> => {
    const users = await request<AuthUserRecord[]>(
      `/authUsers?username=${encodeURIComponent(username.trim())}&password=${encodeURIComponent(password)}`,
    )
    if (!users.length) throw new ApiError(401, 'Username or password is incorrect.')
    const { password: _password, ...user } = users[0]
    return user
  },

  list: async (signal?: AbortSignal): Promise<AuthUser[]> => {
    const users = await request<AuthUserRecord[]>('/authUsers', { signal })
    return users.map(({ password: _password, ...user }) => user)
  },

  create: async (input: AuthUserInput): Promise<AuthUser> => {
    const email = input.email.trim().toLowerCase()
    const username = input.username.trim()
    const duplicate = await request<AuthUserRecord[]>(
      `/authUsers?email=${encodeURIComponent(email)}`,
    )
    const duplicateName = await request<AuthUserRecord[]>(
      `/authUsers?username=${encodeURIComponent(username)}`,
    )
    if (duplicate.length || duplicateName.length) {
      throw new ApiError(409, 'That username or email is already in use.')
    }
    const created = await request<AuthUserRecord>('/authUsers', {
      method: 'POST',
      body: JSON.stringify({ ...input, username, email }),
    })
    const { password: _password, ...user } = created
    return user
  },
}
