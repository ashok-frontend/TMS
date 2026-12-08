import { lazy, Suspense } from 'react'

const HomePage = lazy(() => import('../pages/HomePage'))
const ProductsPage = lazy(() => import('../pages/ProductsPage'))

function AppRoutes() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = pathname === '/products' ? ProductsPage : HomePage

  return (
    <Suspense
      fallback={
        <div className="page-loading" role="status">
          Loading page...
        </div>
      }
    >
      <Page />
    </Suspense>
  )
}

export default AppRoutes
