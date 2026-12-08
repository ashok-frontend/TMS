import type { ChartData } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import { salesOptions } from './chartConfig'

const salesData: ChartData<'doughnut'> = {
  labels: ['Online store', 'Marketplace', 'In-store'],
  datasets: [
    {
      data: [45, 30, 25],
      backgroundColor: ['#556ee6', '#50a5f1', '#34c38f'],
      borderColor: '#fff',
      borderWidth: 3,
      hoverOffset: 4,
    },
  ],
}

function SalesChannelChart() {
  return (
    <div
      className="donut"
      role="img"
      aria-label="Sales by channel: online store 45%, marketplace 30%, in-store 25%"
    >
      <Doughnut
        data={salesData}
        options={salesOptions}
        aria-hidden="true"
      />
      <div className="donut-center">
        <span>Total sales</span>
        <strong>$9,600</strong>
        <small>This month</small>
      </div>
    </div>
  )
}

export default SalesChannelChart
