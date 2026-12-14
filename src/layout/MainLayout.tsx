import type { ReactNode } from 'react'
import { useState } from 'react'
import Header from '../components/Header'
import Sidebar from '../components/Sidebar'

interface MainLayoutProps {
  children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  const [sidebarExpanded, setSidebarExpanded] = useState(true)

  return (
    <div className="main-layout">
      <div className="dashboard-shell row g-0 min-vh-100">
        <Sidebar collapsed={!sidebarExpanded} />
        <div className="dashboard-main col">
          <Header
            sidebarExpanded={sidebarExpanded}
            onToggleSidebar={() => setSidebarExpanded((current) => !current)}
          />
          <main className="dashboard-content">{children}</main>
        </div>
      </div>
    </div>
  )
}

export default MainLayout
