import type { ChartData } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import type { SalesData } from '../../../data/dashboard'
import { formatCurrency } from '../../../data/dashboard'
import { salesOptions } from './chartConfig'

interface SalesChannelChartProps {
  data: SalesData
}

function SalesChannelChart({ data }: SalesChannelChartProps) {
  const salesData: ChartData<'doughnut'> = {
    labels: data.channels.map((channel) => channel.name),
    datasets: [
      {
        data: data.channels.map((channel) => channel.percentage),
        backgroundColor: data.channels.map((channel) => channel.color),
        borderColor: '#fff',
        borderWidth: 3,
        hoverOffset: 4,
      },
    ],
  }
  const salesDescription = data.channels
    .map((channel) => `${channel.name} ${channel.percentage}%`)
    .join(', ')

  return (
    <div
      className="donut"
      role="img"
      aria-label={`Sales by channel: ${salesDescription}. Total sales ${formatCurrency(data.total, 0)}.`}
    >
      <div className="donut-center">
        <span>Total sales</span>
        <strong>{formatCurrency(data.total, 0)}</strong>
        <small>{data.period}</small>
      </div>
      <Doughnut
        data={salesData}
        options={salesOptions}
        aria-hidden="true"
      />
    </div>
  )
}

export default SalesChannelChart
