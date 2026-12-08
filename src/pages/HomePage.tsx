import { lazy, Suspense, useEffect, useState } from 'react'
import {
  fetchDashboard,
  formatCompactCurrency,
  formatCurrency,
  formatPercent,
  isRevenuePeriod,
  type DashboardData,
  type RevenuePeriod,
} from '../api/dashboard'
import DashboardCard from '../components/dashboard/DashboardCard'
import MetricCard from '../components/dashboard/MetricCard'
import Icon from '../components/Icon'

const RevenueChart = lazy(
  () => import('../components/dashboard/charts/RevenueChart'),
)
const SalesChannelChart = lazy(
  () => import('../components/dashboard/charts/SalesChannelChart'),
)

const formattedDate = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  year: 'numeric',
}).format(new Date())

const transactionDateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
})

function HomePage() {
  const [period, setPeriod] = useState<RevenuePeriod>('This year')
  const [dashboard, setDashboard] = useState<DashboardData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [retry, setRetry] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    void fetchDashboard(period, controller.signal)
      .then((result) => {
        setDashboard(result)
        setError(null)
      })
      .catch((cause: unknown) => {
        if (!controller.signal.aborted) {
          setError(
            cause instanceof Error
              ? cause.message
              : 'Unable to load dashboard data.',
          )
        }
      })

    return () => controller.abort()
  }, [period, retry])

  if (error) {
    return (
      <div className="dashboard-page">
        <div className="alert alert-danger" role="alert">
          <p className="mb-2">Could not load dashboard data: {error}</p>
          <button
            className="btn btn-outline-danger btn-sm"
            type="button"
            onClick={() => {
              setError(null)
              setRetry((count) => count + 1)
            }}
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  if (!dashboard) {
    return (
      <div className="dashboard-page">
        <div className="chart-loading" role="status">
          Loading dashboard data…
        </div>
      </div>
    )
  }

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
          <h2>Hello, {dashboard.welcome.name}!</h2>
          <p>{dashboard.welcome.message}</p>
          <span className="store-health">
            <i aria-hidden="true" />
            {dashboard.welcome.storeHealth}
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
            <strong>{formatCompactCurrency(dashboard.welcome.monthlyRevenue)}</strong>
            <small>
              <Icon name="trending-up" />
              {formatPercent(dashboard.welcome.monthlyGrowthPercent)}
            </small>
          </div>
        </div>
      </section>

      <section className="metric-grid" aria-label="Store performance metrics">
        {dashboard.metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={
              metric.format === 'currency'
                ? formatCurrency(metric.value)
                : metric.value.toLocaleString('en-US')
            }
            change={formatPercent(metric.changePercent)}
            detail={metric.detail}
            icon={metric.icon}
            accent={metric.accent}
          />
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
                  onChange={(event) => {
                    if (isRevenuePeriod(event.currentTarget.value)) {
                      setError(null)
                      setPeriod(event.currentTarget.value)
                    }
                  }}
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
                <strong>{formatCurrency(dashboard.revenue.total, 0)}</strong>
                <span className="trend-badge">
                  <Icon name="trending-up" />
                  {formatPercent(dashboard.revenue.changePercent)}
                </span>
              </div>
              <span className="chart-summary__caption">
                {dashboard.revenue.comparison}
              </span>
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
              <RevenueChart data={dashboard.revenue} />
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
              <SalesChannelChart data={dashboard.sales} />
            </Suspense>
            <ul className="sales-list">
              {dashboard.sales.channels.map((channel) => (
                <li key={channel.name}>
                  <span>
                    <i
                      className="legend-dot"
                      style={{ backgroundColor: channel.color }}
                    />
                    {channel.name}
                  </span>
                  <strong>{channel.percentage}%</strong>
                </li>
              ))}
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
                  {dashboard.transactions.map((transaction) => (
                    <tr key={transaction.id}>
                      <td className="transaction-id">{transaction.id}</td>
                      <td>{transaction.customer}</td>
                      <td>
                        {transactionDateFormatter.format(
                          new Date(transaction.date),
                        )}
                      </td>
                      <td className="transaction-amount">
                        {formatCurrency(transaction.amount)}
                      </td>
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
              {dashboard.activities.map((activity) => (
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
