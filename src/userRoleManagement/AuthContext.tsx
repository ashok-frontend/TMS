import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import { authUsersApi, type AuthUser } from './authUsers'

interface AuthContextValue {
  user: AuthUser | null
  login: (username: string, password: string) => Promise<void>
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)
const SESSION_KEY = 'tms-auth-user'

function readSession(): AuthUser | null {
  try {
    const value = localStorage.getItem(SESSION_KEY)
    return value ? JSON.parse(value) as AuthUser : null
  } catch {
    return null
  }
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(readSession)
  const value = useMemo<AuthContextValue>(() => ({
    user,
    login: async (username, password) => {
      const nextUser = await authUsersApi.login(username, password)
      localStorage.setItem(SESSION_KEY, JSON.stringify(nextUser))
      setUser(nextUser)
    },
    logout: () => {
      localStorage.removeItem(SESSION_KEY)
      setUser(null)
    },
  }), [user])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}
