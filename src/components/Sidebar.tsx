import { useState } from 'react'

const icons: Record<string, string> = {
  dashboard: '⌂',
  management: '♙',
  products: '▱',
  categories: '▦',
  orders: '▣',
  referrals: '◎',
  customers: '♧',
  reviews: '☆',
  blog: '▤',
  media: '▧',
  settings: '⚙',
  ticket: '▢',
  support: '●',
  works: '▰',
}

const navGroups = [
  {
    label: null,
    items: [
      ['dashboard', 'Dashboard'],
      ['management', 'Store Management'],
    ],
  },
  {
    label: null,
    items: [
      ['products', 'Products'],
      ['categories', 'Categories'],
      ['orders', 'Orders'],
      ['referrals', 'Sell & Vendors'],
      ['customers', 'Customers'],
      ['reviews', 'Reviews'],
    ],
  },
  {
    label: 'Site Settings',
    items: [
      ['blog', 'Blog'],
      ['media', 'Media'],
      ['settings', 'Store Settings'],
    ],
  },
  {
    label: 'Support',
    items: [
      ['ticket', 'Support Ticket'],
      ['support', 'Help Center'],
      ['works', 'How FreshCart Works'],
    ],
  },
]

function Icon({ name }: { name: string }) {
  return <span className="sidebar-icon" aria-hidden="true">{icons[name]}</span>
}

function Sidebar() {
  const [active, setActive] = useState('Dashboard')

  return (
    <aside className="sidebar col-auto">
      <a className="brand d-flex align-items-center gap-1" href="/" aria-label="FreshCart dashboard">
        <span className="brand-leaf" aria-hidden="true">F</span>
        <strong>Fresh<span>Cart</span></strong>
      </a>

      <nav className="sidebar-nav" aria-label="Dashboard navigation">
        {navGroups.map((group, groupIndex) => (
          <div className="nav-group" key={groupIndex}>
            {group.label && <p className="nav-label">{group.label}</p>}
            {group.items.map(([icon, label]) => (
              <button
                className={`nav-item d-flex align-items-center gap-2 ${active === label ? 'active' : ''}`}
                type="button"
                key={label}
                onClick={() => setActive(label)}
              >
                <Icon name={icon} />
                <span>{label}</span>
              </button>
            ))}
          </div>
        ))}
        <div className="nav-back">
          <p className="nav-label">Backups</p>
          <button className="nav-item d-flex align-items-center gap-2" type="button">
            <Icon name="blog" />
            <span>Blog</span>
          </button>
        </div>
      </nav>
    </aside>
  )
}

export default Sidebar
