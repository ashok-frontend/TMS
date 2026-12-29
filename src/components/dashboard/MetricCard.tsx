import { Box, Card, Stack, Typography } from '@mui/material'
import ArrowDownwardRoundedIcon from '@mui/icons-material/ArrowDownwardRounded'
import ArrowUpwardRoundedIcon from '@mui/icons-material/ArrowUpwardRounded'

export interface MetricCardProps {
  label: string
  value: string
  change: string
  accent: 'primary' | 'success' | 'warning'
}

const bars = [8, 14, 11, 19, 13, 23, 16]

function MetricCard({ label, value, change, accent }: MetricCardProps) {
  const isDown = change.startsWith('-')

  return (
    <Card className={`overview-metric overview-metric--${accent}`} elevation={0} component="article">
      <Typography className="overview-metric__label">{label}</Typography>
      <Stack className="overview-metric__change" direction="row" spacing={0.5} sx={{ alignItems: 'center' }}>
        {isDown ? <ArrowDownwardRoundedIcon /> : <ArrowUpwardRoundedIcon />}
        <Typography component="span">{change}</Typography>
      </Stack>
      <Typography className="overview-metric__value">{value}</Typography>
      <Box className="overview-metric__sparkline" aria-hidden="true">
        {bars.map((height, index) => <i key={index} style={{ height }} />)}
      </Box>
    </Card>
  )
}

export default MetricCard
