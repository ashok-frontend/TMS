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

const revenueByPeriod: Record<RevenuePeriod, RevenueData> = {
  'This year': {
    period: 'This year',
    total: 35_723,
    changePercent: 12.8,
    comparison: 'vs. previous period',
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
    revenue: [28, 38, 34, 41, 39, 47, 42],
    expenses: [22, 24, 28, 21, 24, 26, 29],
  },
  'This month': {
    period: 'This month',
    total: 9_600,
    changePercent: 8.4,
    comparison: 'vs. previous month',
    labels: ['1', '5', '10', '15', '20', '25', '30'],
    revenue: [3, 5, 4, 8, 7, 10, 9],
    expenses: [2, 3, 3, 4, 5, 6, 6],
  },
  'Last 30 days': {
    period: 'Last 30 days',
    total: 31_250,
    changePercent: 10.2,
    comparison: 'vs. previous 30 days',
    labels: ['Nov 9', 'Nov 14', 'Nov 19', 'Nov 24', 'Nov 29', 'Dec 4', 'Dec 8'],
    revenue: [24, 31, 28, 36, 34, 43, 40],
    expenses: [18, 21, 23, 20, 25, 27, 26],
  },
}

const dashboardData: Omit<DashboardData, 'revenue'> = {
  welcome: {
    name: 'Jordan',
    message: "Here's what's happening with your store today. Keep up the great work!",
    storeHealth: 'Your store is looking healthy',
    monthlyRevenue: 93_400,
    monthlyGrowthPercent: 12.8,
  },
  metrics: [
    {
      label: 'Total earnings',
      value: 93_438.78,
      format: 'currency',
      changePercent: 12.8,
      detail: 'vs. last month',
      icon: 'wallet',
      accent: 'primary',
    },
    {
      label: 'Orders',
      value: 42_339,
      format: 'number',
      changePercent: 8.2,
      detail: 'vs. last month',
      icon: 'shopping-bag',
      accent: 'success',
    },
    {
      label: 'Customers',
      value: 39_354,
      format: 'number',
      changePercent: 5.4,
      detail: 'vs. last month',
      icon: 'users',
      accent: 'warning',
    },
  ],
  sales: {
    total: 9_600,
    period: 'This month',
    channels: [
      { name: 'Online store', percentage: 45, color: '#556ee6' },
      { name: 'Marketplace', percentage: 30, color: '#50a5f1' },
      { name: 'In-store', percentage: 25, color: '#34c38f' },
    ],
  },
  transactions: [
    {
      id: '#FC2540',
      customer: 'Neal Matthews',
      date: localDateDaysAgo(0),
      amount: 400,
      status: 'Paid',
      method: 'Mastercard',
    },
    {
      id: '#FC2541',
      customer: 'Jamal Burnett',
      date: localDateDaysAgo(0),
      amount: 380,
      status: 'Pending',
      method: 'Visa',
    },
    {
      id: '#FC2542',
      customer: 'Juan Mitchell',
      date: localDateDaysAgo(1),
      amount: 384,
      status: 'Paid',
      method: 'PayPal',
    },
    {
      id: '#FC2543',
      customer: 'Barry Dick',
      date: localDateDaysAgo(2),
      amount: 412,
      status: 'Refunded',
      method: 'Mastercard',
    },
  ],
  activities: [
    {
      icon: 'shopping-bag',
      accent: 'primary',
      title: 'New order received',
      detail: 'Order #FC2544 from Alex Morgan',
      time: '12 min ago',
    },
    {
      icon: 'users',
      accent: 'success',
      title: 'New customer joined',
      detail: 'Taylor Reed created an account',
      time: '48 min ago',
    },
    {
      icon: 'star',
      accent: 'warning',
      title: 'New product review',
      detail: '"Great quality and fast delivery"',
      time: '2 hours ago',
    },
  ],
}

function localDateDaysAgo(days: number): string {
  const date = new Date()
  date.setHours(12, 0, 0, 0)
  date.setDate(date.getDate() - days)
  return date.toISOString()
}

export function getDashboardData(period: RevenuePeriod): DashboardData {
  return {
    ...dashboardData,
    revenue: revenueByPeriod[period],
  }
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
