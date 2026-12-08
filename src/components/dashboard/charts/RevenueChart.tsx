import type { ChartData } from 'chart.js'
import { Line } from 'react-chartjs-2'
import type { RevenueData } from '../../../data/dashboard'
import { revenueOptions } from './chartConfig'

interface RevenueChartProps {
  data: RevenueData
}

function RevenueChart({ data }: RevenueChartProps) {
  const revenueData: ChartData<'line'> = {
    labels: data.labels,
    datasets: [
      {
        label: 'Revenue',
        data: data.revenue,
        borderColor: '#556ee6',
        backgroundColor: 'rgba(85, 110, 230, 0.12)',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Expenses',
        data: data.expenses,
        borderColor: '#50a5f1',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.4,
        fill: false,
      },
    ],
  }

  return (
    <div className="chart">
      <Line
        data={revenueData}
        options={revenueOptions}
        role="img"
        aria-label={`Revenue and expenses for ${data.period}`}
      />
    </div>
  )
}

export default RevenueChart
