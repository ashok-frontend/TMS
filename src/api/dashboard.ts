import type { IconName } from '../components/Icon'

export type RevenuePeriod = 'This year' | 'This month' | 'Last 30 days'

export function isRevenuePeriod(value: string): value is RevenuePeriod {
  return (
    value === 'This year' ||
    value === 'This month' ||
    value === 'Last 30 days'
  )
}

export interface DashboardMetric {
  label: string
  value: number
  format: 'currency' | 'number'
  changePercent: number
  detail: string
  icon: IconName
  accent: 'primary' | 'success' | 'warning'
}

export interface RevenueData {
  period: RevenuePeriod
  total: number
  changePercent: number
  comparison: string
  labels: string[]
  revenue: number[]
  expenses: number[]
}

export interface SalesChannel {
  name: string
  percentage: number
  color: string
}

export interface SalesData {
  total: number
  period: string
  channels: SalesChannel[]
}

export interface DashboardData {
  welcome: {
    name: string
    message: string
    storeHealth: string
    monthlyRevenue: number
    monthlyGrowthPercent: number
  }
  metrics: DashboardMetric[]
  revenue: RevenueData
  sales: SalesData
  transactions: {
    id: string
    customer: string
    date: string
    amount: number
    status: 'Paid' | 'Pending' | 'Refunded'
    method: string
  }[]
  activities: {
    icon: IconName
    title: string
    detail: string
    time: string
    accent: 'primary' | 'success' | 'warning'
  }[]
}

export async function fetchDashboard(
  period: RevenuePeriod,
  signal: AbortSignal,
): Promise<DashboardData> {
  const query = new URLSearchParams({ period })
  const response = await fetch(`/api/dashboard?${query}`, {
    headers: { Accept: 'application/json' },
    signal,
  })

  if (!response.ok) {
    throw new Error(`Dashboard API request failed (${response.status}).`)
  }

  return response.json()
}

export function formatCurrency(value: number, fractionDigits = 2): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(value)
}

export function formatCompactCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    notation: 'compact',
    maximumFractionDigits: 1,
  }).format(value)
}

export function formatPercent(value: number): string {
  return `${value.toFixed(1)}%`
}
