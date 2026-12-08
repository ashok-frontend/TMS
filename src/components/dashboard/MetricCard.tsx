import Icon, { type IconName } from '../Icon'

export interface MetricCardProps {
  label: string
  value: string
  change: string
  detail: string
  icon: IconName
  accent: 'primary' | 'success' | 'warning'
}

function MetricCard({
  label,
  value,
  change,
  detail,
  icon,
  accent,
}: MetricCardProps) {
  return (
    <article className={`metric-card metric-card--${accent}`}>
      <div className="metric-card__top">
        <span className="metric-card__label">{label}</span>
        <span className="metric-card__icon">
          <Icon name={icon} />
        </span>
      </div>
      <strong className="metric-card__value">{value}</strong>
      <div className="metric-card__footer">
        <span className="trend-badge">
          <Icon name="trending-up" />
          {change}
        </span>
        <span className="metric-card__detail">{detail}</span>
      </div>
    </article>
  )
}

export default MetricCard
