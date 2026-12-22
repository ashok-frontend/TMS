import { Navigate, Route, Routes } from 'react-router-dom'
import ProductsPage from '../pages/products'
import Users from '../pages/users'
import UserRegister from '../pages/users/UserRegister'
import { Suspense } from 'react'
import Employees from '../pages/employee'




export default function AppRoutes() {
  return (
    <Suspense fallback={<p className="p-4">Loading...</p>}>
      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/users" element={<Users />} />
      <Route path="/users/register" element={<UserRegister />} />
      <Route path="/employees" element={<Employees />} />
      <Route path="*" element={<p className="p-4">Page not found</p>} />
      </Routes>
    </Suspense>
  )
}