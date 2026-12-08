import { lazy, Suspense, useState } from 'react'
import type { IconName } from '../components/Icon'
import DashboardCard from '../components/dashboard/DashboardCard'
import MetricCard, {
  type MetricCardProps,
} from '../components/dashboard/MetricCard'
import Icon from '../components/Icon'

const RevenueChart = lazy(
  () => import('../components/dashboard/charts/RevenueChart'),
)
const SalesChannelChart = lazy(
  () => import('../components/dashboard/charts/SalesChannelChart'),
)

interface Transaction {
  id: string
  customer: string
  date: string
  amount: string
  status: 'Paid' | 'Pending' | 'Refunded'
  method: string
}

interface ActivityItem {
  icon: IconName
  title: string
  detail: string
  time: string
  accent: 'primary' | 'success' | 'warning'
}

const metrics: MetricCardProps[] = [
  {
    label: 'Total earnings',
    value: '$93,438.78',
    change: '12.8%',
    detail: 'vs. last month',
    icon: 'wallet',
    accent: 'primary',
  },
  {
    label: 'Orders',
    value: '42,339',
    change: '8.2%',
    detail: 'vs. last month',
    icon: 'shopping-bag',
    accent: 'success',
  },
  {
    label: 'Customers',
    value: '39,354',
    change: '5.4%',
    detail: 'vs. last month',
    icon: 'users',
    accent: 'warning',
  },
]

const transactions: Transaction[] = [
  {
    id: '#FC2540',
    customer: 'Neal Matthews',
    date: '08 Dec, 2026',
    amount: '$400.00',
    status: 'Paid',
    method: 'Mastercard',
  },
  {
    id: '#FC2541',
    customer: 'Jamal Burnett',
    date: '08 Dec, 2026',
    amount: '$380.00',
    status: 'Pending',
    method: 'Visa',
  },
  {
    id: '#FC2542',
    customer: 'Juan Mitchell',
    date: '07 Dec, 2026',
    amount: '$384.00',
    status: 'Paid',
    method: 'PayPal',
  },
  {
    id: '#FC2543',
    customer: 'Barry Dick',
    date: '06 Dec, 2026',
    amount: '$412.00',
    status: 'Refunded',
    method: 'Mastercard',
  },
]

const activities: ActivityItem[] = [
  {
    icon: 'shopping-bag',
    title: 'New order received',
    detail: 'Order #FC2544 from Alex Morgan',
    time: '12 min ago',
    accent: 'primary',
  },
  {
    icon: 'users',
    title: 'New customer joined',
    detail: 'Taylor Reed created an account',
    time: '48 min ago',
    accent: 'success',
  },
  {
    icon: 'star',
    title: 'New product review',
    detail: '“Great quality and fast delivery”',
    time: '2 hours ago',
    accent: 'warning',
  },
]

const formattedDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date())

function HomePage() {
  const [period, setPeriod] = useState('This year')

  return (
    <div className="dashboard-page">
      <section className="page-heading" aria-labelledby="dashboard-title">
        <div>
          <p className="page-breadcrumb">
            Dashboards <span aria-hidden="true">/</span> Overview
          </p>
          <h1 id="dashboard-title">Dashboard</h1>
        </div>
        <div className="page-date">
          <Icon name="calendar" />
          <span>{formattedDate}</span>
        </div>
      </section>

      <section className="welcome-card" aria-label="Welcome">
        <div className="welcome-card__copy">
          <p className="welcome-card__eyebrow">WELCOME BACK</p>
          <h2>Hello, Jordan!</h2>
          <p>
            Here&apos;s what&apos;s happening with your store today. Keep up the
            great work!
          </p>
          <span className="store-health">
            <i aria-hidden="true" />
            Your store is looking healthy
          </span>
        </div>
        <div className="welcome-card__visual" aria-hidden="true">
          <div className="welcome-card__sparkle sparkle-one">✦</div>
          <div className="welcome-card__sparkle sparkle-two">✦</div>
          <svg
            className="welcome-card__chart"
            viewBox="0 0 200 112"
            preserveAspectRatio="none"
          >
            <path d="M1 92C25 88 23 62 49 69s26 27 47 15 28-45 49-33 22 17 54-22" />
            <path d="M1 92C25 88 23 62 49 69s26 27 47 15 28-45 49-33 22 17 54-22v83H1z" />
          </svg>
          <div className="welcome-stat">
            <span>Monthly revenue</span>
            <strong>$93.4k</strong>
            <small>
              <Icon name="trending-up" />
              12.8%
            </small>
          </div>
        </div>
      </section>

      <section className="metric-grid" aria-label="Store performance metrics">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <div className="row g-3 dashboard-row">
        <div className="col-12 col-xl-8">
          <DashboardCard
            title="Revenue overview"
            className="revenue-card"
            action={
              <label className="period-select">
                <span className="visually-hidden">Revenue period</span>
                <select
                  className="form-select"
                  value={period}
                  onChange={(event) => setPeriod(event.target.value)}
                >
                  <option>This year</option>
                  <option>This month</option>
                  <option>Last 30 days</option>
                </select>
              </label>
            }
          >
            <div className="chart-summary">
              <div>
                <strong>$35,723</strong>
                <span className="trend-badge">
                  <Icon name="trending-up" />
                  12.8%
                </span>
              </div>
              <span className="chart-summary__caption">vs. previous period</span>
            </div>
            <div className="chart-legend">
              <span>
                <i className="legend-dot legend-dot--primary" />
                Revenue
              </span>
              <span>
                <i className="legend-dot legend-dot--info" />
                Expenses
              </span>
            </div>
            <Suspense
              fallback={
                <div className="chart-loading" role="status">
                  Loading revenue chart…
                </div>
              }
            >
              <RevenueChart />
            </Suspense>
          </DashboardCard>
        </div>
        <div className="col-12 col-xl-4">
          <DashboardCard title="Sales by channel" className="sales-card">
            <Suspense
              fallback={
                <div className="donut-loading" role="status">
                  Loading sales chart…
                </div>
              }
            >
              <SalesChannelChart />
            </Suspense>
            <ul className="sales-list">
              <li>
                <span>
                  <i className="legend-dot legend-dot--primary" />
                  Online store
                </span>
                <strong>45%</strong>
              </li>
              <li>
                <span>
                  <i className="legend-dot legend-dot--info" />
                  Marketplace
                </span>
                <strong>30%</strong>
              </li>
              <li>
                <span>
                  <i className="legend-dot legend-dot--success" />
                  In-store
                </span>
                <strong>25%</strong>
              </li>
            </ul>
          </DashboardCard>
        </div>
      </div>

      <div className="row g-3 dashboard-row">
        <div className="col-12 col-xl-8">
          <DashboardCard
            title="Latest transactions"
            className="transactions-card"
            action={<button className="text-action" type="button">View all</button>}
          >
            <div className="table-responsive">
              <table className="table transaction-table align-middle">
                <thead>
                  <tr>
                    <th scope="col">Order ID</th>
                    <th scope="col">Customer</th>
                    <th scope="col">Date</th>
                    <th scope="col">Total</th>
                    <th scope="col">Status</th>
                    <th scope="col">Payment</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="transaction-id">{transaction.id}</td>
                      <td>{transaction.customer}</td>
                      <td>{transaction.date}</td>
                      <td className="transaction-amount">{transaction.amount}</td>
                      <td>
                        <span
                          className={`status-badge status-badge--${transaction.status.toLowerCase()}`}
                        >
                          {transaction.status}
                        </span>
                      </td>
                      <td>{transaction.method}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </DashboardCard>
        </div>
        <div className="col-12 col-xl-4">
          <DashboardCard
            title="Recent activity"
            className="activity-card"
            action={
              <button
                className="icon-action"
                type="button"
                aria-label="More activity options"
              >
                <Icon name="more-horizontal" />
              </button>
            }
          >
            <ol className="activity-list">
              {activities.map((activity) => (
                <li className="activity-item" key={activity.title}>
                  <span className={`activity-icon activity-icon--${activity.accent}`}>
                    <Icon name={activity.icon} />
                  </span>
                  <div className="activity-copy">
                    <strong>{activity.title}</strong>
                    <span>{activity.detail}</span>
                    <time>{activity.time}</time>
                  </div>
                </li>
              ))}
            </ol>
          </DashboardCard>
        </div>
      </div>
    </div>
  )
}

export default HomePage
