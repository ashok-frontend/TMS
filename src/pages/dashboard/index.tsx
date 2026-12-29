import { Box, Button, Card, Typography } from '@mui/material'
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded'
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded'
import WavingHandRoundedIcon from '@mui/icons-material/WavingHandRounded'
import AreaInstalledChart from '../../components/dashboard/AreaInstalledChart'
import CurrentDownloadChart from '../../components/dashboard/CurrentDownloadChart'
import MetricCard from '../../components/dashboard/MetricCard'

const metrics = [
  { label: 'Total Active Users', value: '18,765', change: '+2.6%', accent: 'success' as const },
  { label: 'Total Installed', value: '4,876', change: '+0.2%', accent: 'primary' as const },
  { label: 'Total Downloads', value: '678', change: '-0.1%', accent: 'warning' as const },
]

function Dashboard() {
  return (
    <Box className="overview-page">
      <Box className="overview-grid">
        <Card className="overview-welcome" elevation={0} component="section" aria-labelledby="welcome-title">
          <Box className="overview-welcome__copy">
            <Typography className="overview-welcome__eyebrow">Welcome back <WavingHandRoundedIcon aria-hidden="true" /></Typography>
            <Typography id="welcome-title" component="h1" className="overview-welcome__title">Jaydon Frankie</Typography>
            <Typography className="overview-welcome__description">
              If you are going to use a passage of Lorem Ipsum, you need to be sure there isn’t anything.
            </Typography>
            <Button className="overview-welcome__button" variant="contained" size="small" endIcon={<ArrowForwardRoundedIcon />}>
              Go now
            </Button>
          </Box>
          <Box className="welcome-art" aria-hidden="true">
            <span className="welcome-art__orb" />
            <span className="welcome-art__paper"><i /><i /><i /></span>
            <span className="welcome-art__plant">✦</span>
            <span className="welcome-art__person">👩🏻‍💼</span>
          </Box>
        </Card>

        <Card className="overview-feature" elevation={0} component="article" aria-label="Featured app">
          <Box className="overview-feature__art" aria-hidden="true">
            <span className="feature-ribbon feature-ribbon--one" />
            <span className="feature-ribbon feature-ribbon--two" />
            <span className="feature-ribbon feature-ribbon--three" />
            <AutoAwesomeRoundedIcon />
          </Box>
          <Box className="overview-feature__copy">
            <Typography className="overview-feature__category">FEATURED APP</Typography>
            <Typography className="overview-feature__title">Exploring the Hidden Gems of Design</Typography>
            <Typography className="overview-feature__description">Bold ideas take shape with color, texture and light.</Typography>
          </Box>
        </Card>
      </Box>

      <Box className="overview-metrics" aria-label="Performance metrics">
        {metrics.map((metric) => (
          <MetricCard key={metric.label} {...metric} />
        ))}
      </Box>

      <Box className="dashboard-chart-grid">
        <CurrentDownloadChart />
        <AreaInstalledChart />
      </Box>
    </Box>
  )
}

export default Dashboard
