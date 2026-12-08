import { useId, type ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  action?: ReactNode
  className?: string
  children: ReactNode
}

function DashboardCard({
  title,
  action,
  className = '',
  children,
}: DashboardCardProps) {
  const headingId = useId()

  return (
    <section
      className={`dashboard-card ${className}`.trim()}
      aria-labelledby={headingId}
    >
      <header className="dashboard-card__header">
        <h2 id={headingId}>{title}</h2>
        {action}
      </header>
      <div className="dashboard-card__body">{children}</div>
    </section>
  )
}

export default DashboardCard
