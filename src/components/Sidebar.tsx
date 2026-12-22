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
    ],
  },
  {
    label: 'Commerce',
    items: [
      { icon: 'package', label: 'Products', href: '/products' },
      { icon: 'tag', label: 'Categories' },
      { icon: 'users', label: 'Employees', href: '/employees' },
      { icon: 'shopping-cart', label: 'Orders' },
      { icon: 'users', label: 'Customers' },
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

interface SidebarProps {
  collapsed: boolean
}

function Sidebar({ collapsed }: SidebarProps) {
  const [active, setActive] = useState(
    window.location.pathname.replace(/\/+$/, '') === '/products'
      ? 'Products'
      : 'Dashboard',
  )
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    () => new Set(),
  )

  const toggleGroup = (label: string) => {
    setCollapsedGroups((current) => {
      const next = new Set(current)

      if (next.has(label)) {
        next.delete(label)
      } else {
        next.add(label)
      }

      return next
    })
  }

  return (
    <aside
      id="dashboard-sidebar"
      className={`sidebar col-auto ${collapsed ? 'is-collapsed' : ''}`}
      aria-hidden={collapsed}
    >
      <a
        className="brand d-flex align-items-center gap-2"
        href="/"
        aria-label="FreshCart dashboard"
      >
        <span className="brand-mark" aria-hidden="true">
          F
        </span>
        <strong>
          Fresh<span>Cart</span>
        </strong>
      </a>

      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        {navGroups.map((group, groupIndex) => (
          <div
            className={`nav-group ${
              group.label && collapsedGroups.has(group.label) ? 'is-collapsed' : ''
            }`}
            key={group.label ?? `main-${groupIndex}`}
          >
            {group.label && (
              <button
                className="nav-group__toggle"
                type="button"
                aria-expanded={!collapsedGroups.has(group.label)}
                aria-controls={`sidebar-nav-${group.label
                  .toLowerCase()
                  .replace(/\s+/g, '-')}`}
                onClick={() => {
                  if (group.label) {
                    toggleGroup(group.label)
                  }
                }}
              >
                <span className="nav-label">{group.label}</span>
              </button>
            )}
            <div
              className="nav-group__items"
              id={
                group.label
                  ? `sidebar-nav-${group.label.toLowerCase().replace(/\s+/g, '-')}`
                  : undefined
              }
              aria-hidden={group.label ? collapsedGroups.has(group.label) : undefined}
              inert={group.label ? collapsedGroups.has(group.label) : undefined}
            >
              <div className="nav-group__items-inner">
                {group.items.map(({ icon, label, href }) => (
                  href ? (
                    <a
                      className={`nav-item ${active === label ? 'active' : ''}`}
                      href={href}
                      key={label}
                      aria-current={active === label ? 'page' : undefined}
                      onClick={() => setActive(label)}
                    >
                      <Icon name={icon} className="sidebar-icon" />
                      <span>{label}</span>
                    </a>
                  ) : (
                    <button
                      className={`nav-item ${active === label ? 'active' : ''}`}
                      type="button"
                      key={label}
                      onClick={() => setActive(label)}
                      aria-current={active === label ? 'page' : undefined}
                    >
                      <Icon name={icon} className="sidebar-icon" />
                      <span>{label}</span>
                    </button>
                  )
                ))}
              </div>
            </div>
          </div>
        ))}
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
