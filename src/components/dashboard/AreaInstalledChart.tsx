import { useState } from 'react'
import { Box, Card, MenuItem, Select, Stack, Typography } from '@mui/material'
import type { ChartData, ChartOptions } from 'chart.js'
import { Line } from 'react-chartjs-2'
import './charts/chartConfig'

type ChartYear = '2019' | '2020' | '2021'

const annualData: Record<ChartYear, { asia: number[]; america: number[]; change: string }> = {
  '2019': {
    asia: [28, 34, 38, 45, 50, 58, 62, 80, 147, 34, 48, 60],
    america: [24, 31, 36, 77, 91, 100, 78, 39, 26, 34, 43, 69],
    change: '-43%',
  },
  '2020': {
    asia: [32, 38, 46, 54, 61, 72, 83, 96, 116, 60, 70, 82],
    america: [26, 34, 40, 51, 64, 80, 92, 87, 74, 59, 55, 70],
    change: '+18%',
  },
  '2021': {
    asia: [24, 29, 37, 43, 57, 69, 74, 105, 130, 72, 78, 94],
    america: [30, 36, 47, 68, 81, 88, 65, 49, 43, 51, 62, 83],
    change: '+12%',
  },
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const areaOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: { mode: 'index', intersect: false },
  plugins: {
    legend: { display: false },
    tooltip: { backgroundColor: '#263238', padding: 10, displayColors: true },
  },
  scales: {
    x: {
      border: { display: false },
      grid: { display: false },
      ticks: { color: '#9199a3', maxRotation: 0, font: { size: 9 } },
    },
    y: {
      min: 30,
      max: 150,
      border: { display: false },
      grid: { color: '#edf0f2', drawTicks: false },
      ticks: { stepSize: 30, color: '#a3aab2', padding: 8, font: { size: 9 } },
    },
  },
}

function AreaInstalledChart() {
  const [year, setYear] = useState<ChartYear>('2019')
  const selected = annualData[year]
  const areaData: ChartData<'line'> = {
    labels: months,
    datasets: [
      {
        label: 'Asia',
        data: selected.asia,
        borderColor: '#54d69e',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.42,
        fill: false,
      },
      {
        label: 'America',
        data: selected.america,
        borderColor: '#ffbd38',
        borderWidth: 2,
        pointRadius: 0,
        pointHoverRadius: 4,
        tension: 0.42,
        fill: false,
      },
    ],
  }

  return (
    <Card className="area-chart-card" elevation={0} component="article" aria-labelledby="area-chart-title">
      <Stack className="area-chart-card__header" direction="row" sx={{ alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <Box>
          <Typography id="area-chart-title" className="dashboard-chart-title">Area Installed</Typography>
          <Typography className="area-chart-card__change">({selected.change}) than last year</Typography>
        </Box>
        <Select
          className="area-chart-year"
          size="small"
          value={year}
          onChange={(event) => setYear(event.target.value as ChartYear)}
          inputProps={{ 'aria-label': 'Chart year' }}
        >
          {(['2019', '2020', '2021'] as const).map((option) => <MenuItem key={option} value={option}>{option}</MenuItem>)}
        </Select>
      </Stack>
      <Stack className="area-chart-legend" direction="row" spacing={1.5} aria-hidden="true">
        <span><i className="area-chart-legend__asia" />Asia</span>
        <span><i className="area-chart-legend__america" />America</span>
      </Stack>
      <Box className="area-chart" role="img" aria-label={`Area installed for ${year}: Asia and America, January through December`}>
        <Line data={areaData} options={areaOptions} aria-hidden="true" />
      </Box>
    </Card>
  )
}

export default AreaInstalledChart
