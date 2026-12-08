import type { ChartData } from 'chart.js'
import { Line } from 'react-chartjs-2'
import { revenueOptions } from './chartConfig'

const revenueData: ChartData<'line'> = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
  datasets: [
    {
      label: 'Revenue',
      data: [28, 38, 34, 41, 39, 47, 42],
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
      data: [22, 24, 28, 21, 24, 26, 29],
      borderColor: '#50a5f1',
      borderWidth: 2,
      pointRadius: 0,
      pointHoverRadius: 4,
      tension: 0.4,
      fill: false,
    },
  ],
}

function RevenueChart() {
  return (
    <div className="chart">
      <Line
        data={revenueData}
        options={revenueOptions}
        role="img"
        aria-label="Revenue and expenses from January through July"
      />
    </div>
  )
}

export default RevenueChart
