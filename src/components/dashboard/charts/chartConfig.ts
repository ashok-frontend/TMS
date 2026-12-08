import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from 'chart.js'

ChartJS.register(
  ArcElement,
  CategoryScale,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
)

const axisColor = '#667085'
const gridColor = '#eff2f7'

export const revenueOptions: ChartOptions<'line'> = {
  responsive: true,
  maintainAspectRatio: false,
  interaction: {
    mode: 'index',
    intersect: false,
  },
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#343a40',
      padding: 12,
      displayColors: true,
      titleFont: {
        size: 12,
        weight: 600,
      },
      bodyFont: {
        size: 12,
      },
    },
  },
  scales: {
    x: {
      border: {
        display: false,
      },
      grid: {
        display: false,
      },
      ticks: {
        color: axisColor,
        maxRotation: 0,
        font: {
          size: 12,
        },
      },
    },
    y: {
      min: 0,
      max: 50,
      border: {
        display: false,
      },
      grid: {
        color: gridColor,
        drawTicks: false,
      },
      ticks: {
        stepSize: 10,
        color: axisColor,
        padding: 8,
        font: {
          size: 11,
        },
        callback(value) {
          return `$${value}k`
        },
      },
    },
  },
}

export const salesOptions: ChartOptions<'doughnut'> = {
  responsive: true,
  maintainAspectRatio: false,
  cutout: '74%',
  plugins: {
    legend: {
      display: false,
    },
    tooltip: {
      backgroundColor: '#343a40',
      padding: 12,
      titleFont: {
        size: 12,
        weight: 600,
      },
      bodyFont: {
        size: 12,
      },
      callbacks: {
        label(context) {
          return `${context.label}: ${context.parsed}%`
        },
      },
    },
  },
}
