import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import ProductsPage from '../pages/products'
import Users from '../pages/users'
import UserRegister from '../pages/users/UserRegister'
import { Suspense } from 'react'
import Employees from '../pages/employee'
import Customer from '../pages/customer'
import LoginPage from '../userRoleManagement/LoginPage'
import AccessUsers from '../userRoleManagement/AccessUsers'
import { useAuth } from '../userRoleManagement/AuthContext'
import Dashboard from '../pages/dashboard'




export default function AppRoutes() {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="*" element={<Navigate to="/login" replace state={{ from: location.pathname }} />} />
    </Routes>
  }

  return (
    <Suspense fallback={<p className="p-4">Loading...</p>}>
      <Routes>
        <Route path="/" element={<Dashboard />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/register" element={<UserRegister />} />
      <Route path="/access-users" element={user.role === 'super_admin' ? <AccessUsers /> : <Navigate to="/" replace />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="/customers" element={<Customer />} />
      <Route path="*" element={<p className="p-4">Page not found</p>} />
      </Routes>
    </Suspense>
  )
}
