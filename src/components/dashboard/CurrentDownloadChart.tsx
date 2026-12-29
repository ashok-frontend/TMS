import { Box, Card, Typography } from '@mui/material'
import type { ChartData, ChartOptions } from 'chart.js'
import { Doughnut } from 'react-chartjs-2'
import './charts/chartConfig'

const downloadData: ChartData<'doughnut'> = {
  labels: ['Asia', 'Europe', 'America', 'Other'],
  datasets: [{
    data: [28, 7, 38, 27],
    backgroundColor: ['#54bf88', '#53c0d5', '#ffae3e', '#f45135'],
    borderWidth: 0,
    hoverOffset: 0,
  }],
}

const downloadOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '93%',
  plugins: { legend: { display: false }, tooltip: { enabled: false } },
}

function CurrentDownloadChart() {
  return (
    <Card className="download-chart-card" elevation={0} component="article" aria-labelledby="download-chart-title">
      <Typography id="download-chart-title" className="dashboard-chart-title">Current Download</Typography>
      <Box className="download-chart" role="img" aria-label="Current downloads: 188,245">
        <Doughnut data={downloadData} options={downloadOptions} aria-hidden="true" />
        <Box className="download-chart__center" aria-hidden="true">
          <Typography component="span">Total</Typography>
          <Typography component="strong">188,245</Typography>
        </Box>
      </Box>
    </Card>
  )
}

export default CurrentDownloadChart
