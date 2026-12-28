import { useState } from 'react'
import Icon, { type IconName } from './Icon'

interface NavigationItem {
  icon: IconName
  label: string
  href?: string
}

interface NavigationGroup {
  label?: string
  items: NavigationItem[]
}

const navGroups: NavigationGroup[] = [
  {
    items: [
      { icon: 'dashboard', label: 'Dashboard', href: '/' },
      { icon: 'store', label: 'Store Management' },
      { icon: 'users', label: 'Access Users', href: '/access-users' },
    ],
  },
  {
    label: 'Commerce',
    items: [
      { icon: 'package', label: 'Products', href: '/products' },
      { icon: 'tag', label: 'Categories' },
      { icon: 'users', label: 'Employees', href: '/employees' },
      { icon: 'shopping-cart', label: 'Orders' },
      { icon: 'users', label: 'Customers', href: '/customers' },
      { icon: 'star', label: 'Reviews' },
    ],
  },
  {
    label: 'Content',
    items: [
      { icon: 'file', label: 'Blog' },
      { icon: 'image', label: 'Media' },
      { icon: 'settings', label: 'Store Settings' },
    ],
  },
  {
    label: 'Support',
    items: [
      { icon: 'life-buoy', label: 'Help Center' },
      { icon: 'activity', label: 'Support Tickets' },
    ],
  },
]

// "/" matches only itself; other links also match their sub-pages (/customers/12)
const isActivePath = (pathname: string, href: string) =>
  href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`)

const getGroupId = (label: string) =>
  `sidebar-nav-${label.toLowerCase().replace(/\s+/g, '-')}`

interface SidebarProps {
  collapsed: boolean
}

function Sidebar({ collapsed }: SidebarProps) {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(() => new Set())

  const toggleGroup = (label: string) => {
    setCollapsedGroups((current) => {
      const next = new Set(current)
      if (next.has(label)) next.delete(label)
      else next.add(label)
      return next
    })
  }

  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar col-auto ${collapsed ? 'is-collapsed' : ''}`}
      aria-hidden={collapsed}
    >
      <a className="brand d-flex align-items-center gap-2" href="/" aria-label="Prime Bill dashboard">
        <span className="brand-mark" aria-hidden="true">P</span>
        <strong>
          Prime<span>Bill</span>
        </strong>
      </a>

      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        {navGroups.map(({ label: groupLabel, items }) => {
          const isClosed = groupLabel ? collapsedGroups.has(groupLabel) : false
          const groupId = groupLabel ? getGroupId(groupLabel) : undefined

          return (
            <div className={`nav-group ${isClosed ? 'is-collapsed' : ''}`} key={groupLabel ?? 'main'}>
              {groupLabel && (
                <button
                  className="nav-group__toggle"
                  type="button"
                  aria-expanded={!isClosed}
                  aria-controls={groupId}
                  onClick={() => toggleGroup(groupLabel)}
                >
                  <span className="nav-label">{groupLabel}</span>
                </button>
              )}
              <div
                className="nav-group__items"
                id={groupId}
                aria-hidden={isClosed}
                inert={isClosed}
              >
                <div className="nav-group__items-inner">
                  {items.map(({ icon, label, href }) => {
                    const content = (
                      <>
                        <Icon name={icon} className="sidebar-icon" />
                        <span>{label}</span>
                      </>
                    )

                    if (!href) {
                      // No page yet
                      return (
                        <button className="nav-item" type="button" key={label}>
                          {content}
                        </button>
                      )
                    }

                    const isActive = isActivePath(pathname, href)
                    return (
                      <a
                        className={`nav-item ${isActive ? 'active' : ''}`}
                        href={href}
                        key={label}
                        aria-current={isActive ? 'page' : undefined}
                      >
                        {content}
                      </a>
                    )
                  })}
                </div>
              </div>
            </div>
          )
        })}
      </nav>

      <div className="sidebar-promo">
        <div className="sidebar-promo__icon">
          <Icon name="activity" />
        </div>
        <p>Need a hand?</p>
        <span>Visit the help center</span>
      </div>
    </aside>
  )
}

export default Sidebar
