import MainLayout from './layout/MainLayout'
import AppRoutes from './routes'
import { AuthProvider, useAuth } from './userRoleManagement/AuthContext'

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}

function AppContent() {
  const { user } = useAuth()
  return user ? <MainLayout><AppRoutes /></MainLayout> : <AppRoutes />
}

export default App
