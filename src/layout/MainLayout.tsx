import type { ReactNode } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

interface MainLayoutProps {
  children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="main-layout">
      <div className="dashboard-shell row g-0 min-vh-100">
        <Sidebar />
        <div className="dashboard-main col">
          <Header />
          <main className="dashboard-content">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default MainLayout
