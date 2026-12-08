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

function HomePage() {
  const [active, setActive] = useState('Dashboard')
  const [year, setYear] = useState('2022')

  return (
    <div className="dashboard-shell row g-0 min-vh-100">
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

      <section className="dashboard-main col">
        <header className="topbar d-flex align-items-center justify-content-between">
          <label className="search-box">
            <span aria-hidden="true">⌕</span>
            <input className="form-control" aria-label="Search" placeholder="Search" />
          </label>
          <div className="topbar-actions d-flex align-items-center gap-3">
            <button className="notification-button" type="button" aria-label="Notifications">
              <span aria-hidden="true">♧</span>
              <b>4</b>
            </button>
            <button className="profile-button" type="button" aria-label="Open profile">
              <span className="profile-avatar">JD</span>
            </button>
          </div>
        </header>

        <div className="dashboard-content">
          <div className="page-heading d-flex align-items-center justify-content-between">
            <div>
              <p className="page-eyebrow">STORE OVERVIEW</p>
              <h1>Dashboard</h1>
              <p className="page-description">A clear view of your store's performance and activity.</p>
            </div>
            <div className="dashboard-period">
              <span className="live-indicator"><i /> Live overview</span>
              <span className="date-range"><span aria-hidden="true">▦</span> Last 30 days</span>
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-md-4">
              <article className="metric-card metric-card--earnings card h-100 flex-row align-items-center justify-content-between">
                <div className="card-body">
                  <p>Earnings</p>
                  <strong>$93,438.78</strong>
                  <small><b>Monthly</b> revenue</small>
                </div>
                <span className="metric-icon lavender">$</span>
              </article>
            </div>
            <div className="col-12 col-md-4">
              <article className="metric-card metric-card--orders card h-100 flex-row align-items-center justify-content-between">
                <div className="card-body">
                  <p>Orders</p>
                  <strong>42,339</strong>
                  <small><b>35+</b> New Sales</small>
                </div>
                <span className="metric-icon mint">▱</span>
              </article>
            </div>
            <div className="col-12 col-md-4">
              <article className="metric-card metric-card--customers card h-100 flex-row align-items-center justify-content-between">
                <div className="card-body">
                  <p>Customer</p>
                  <strong>39,354</strong>
                  <small><b>30+</b> new in 2 days</small>
                </div>
                <span className="metric-icon lilac">$</span>
              </article>
            </div>
          </div>

          <div className="row g-3 mb-3">
            <div className="col-12 col-lg-8">
              <article className="revenue-card card h-100">
                <div className="card-body">
                  <div className="card-heading d-flex align-items-start justify-content-between">
                    <div>
                      <h2>Revenue</h2>
                      <p className="revenue-caption"><span>+63%</span> compared with last year</p>
                    </div>
                    <label className="year-select">
                      <select className="form-select" value={year} onChange={(event) => setYear(event.target.value)} aria-label="Revenue year">
                        <option>2022</option>
                        <option>2023</option>
                        <option>2024</option>
                      </select>
                    </label>
                  </div>

                  <div className="chart-legend">
                    <span><i className="legend-dot green" />Total Income</span>
                    <span><i className="legend-dot yellow" />Total Expenses</span>
                  </div>

                  <div className="chart" aria-label="Revenue chart">
                    <div className="chart-y">
                      <span>120k</span><span>90k</span><span>60k</span><span>30k</span><span>10k</span>
                    </div>
                    <div className="chart-area">
                      <div className="grid-lines" aria-hidden="true">
                        <i /><i /><i /><i /><i />
                      </div>
                      <svg viewBox="0 0 620 205" preserveAspectRatio="none" role="img" aria-label="Income and expenses trends">
                        <defs>
                          <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#55ad77" stopOpacity=".20" />
                            <stop offset="100%" stopColor="#55ad77" stopOpacity=".02" />
                          </linearGradient>
                        </defs>
                        <path className="income-fill" d="M0 132 C42 100,70 98,102 128 C135 158,180 118,210 88 C244 56,270 148,312 138 C360 125,390 155,432 126 C470 98,486 20,528 36 C570 48,590 58,620 66 L620 205 L0 205 Z" />
                        <path className="income-line" d="M0 132 C42 100,70 98,102 128 C135 158,180 118,210 88 C244 56,270 148,312 138 C360 125,390 155,432 126 C470 98,486 20,528 36 C570 48,590 58,620 66" />
                        <path className="expense-line" d="M0 108 C38 132,70 148,106 142 C148 136,174 90,212 98 C250 108,282 162,322 166 C360 170,392 130,428 132 C470 134,490 112,530 118 C570 124,596 132,620 128" />
                      </svg>
                      <div className="chart-x">
                        <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span><span>June</span><span>July</span>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-12 col-lg-4">
              <article className="sales-card card h-100">
                <div className="card-body">
                  <h2>Total Sales</h2>
                  <div className="donut" aria-label="$9,600 total sales">
                    <div className="donut-center">
                      <span>Total Sales</span>
                      <strong>$9,600.00</strong>
                    </div>
                  </div>
                  <div className="sales-list">
                    <p className="d-flex justify-content-between"><span className="d-flex align-items-center"><i className="red" />Shopeange 5023.00</span><b>(53%)</b></p>
                    <p className="d-flex justify-content-between"><span className="d-flex align-items-center"><i className="orange" />Nokowex 651</span><b>(21%)</b></p>
                    <p className="d-flex justify-content-between"><span className="d-flex align-items-center"><i className="blue" />Order 5382</span><b>(17%)</b></p>
                    <p className="d-flex justify-content-between"><span className="d-flex align-items-center"><i className="green" />Tocone 3328</span><b>(10%)</b></p>
                  </div>
                </div>
              </article>
            </div>
          </div>

          <div className="row g-3">
            <div className="col-12 col-lg-8">
              <article className="overview-card card h-100">
                <div className="card-body">
                  <h2>Sales Overview</h2>
                  <div className="profit-row d-flex align-items-center justify-content-between">
                    <span>Total Profit</span>
                    <strong>$5,698.00 <small>(+0.01%)</small></strong>
                  </div>
                </div>
              </article>
            </div>
            <div className="col-12 col-lg-4">
              <article className="notification-card card h-100">
                <div className="card-body d-flex align-items-center gap-2">
                  <span className="bell" aria-hidden="true">♧</span>
                  <p><strong>Start your day with new Notification.</strong><br />You have 2 new notification.</p>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
