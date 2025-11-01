import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Chip,
  LinearProgress,
  Avatar,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  ToggleButtonGroup,
  ToggleButton,
  Alert,
} from '@mui/material';
import {
  HealthAndSafety,
  Air,
  WaterDrop,
  Thermostat,
  Cloud,
  Opacity,
  Speed,
  TrendingUp,
  TrendingDown,
  Warning,
  CheckCircle,
  Refresh,
  CalendarToday,
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  AreaChart,
  Area,
} from 'recharts';

const Health = () => {
  const [period, setPeriod] = useState('today');

  const stats = [
    { label: 'Air Quality Index', value: '72', status: 'Moderate', change: '-5', icon: <Air />, color: '#ff9800' },
    { label: 'Water Quality', value: '88', status: 'Good', change: '+3', icon: <WaterDrop />, color: '#2196f3' },
    { label: 'Temperature', value: '24°C', status: 'Normal', change: '+2', icon: <Thermostat />, color: '#4caf50' },
    { label: 'Humidity', value: '65%', status: 'Normal', change: '-1', icon: <Opacity />, color: '#00bcd4' },
  ];

  const aqiData = [
    { time: '00:00', aqi: 45, pm25: 12, pm10: 25, no2: 18, co: 0.5 },
    { time: '04:00', aqi: 42, pm25: 10, pm10: 22, no2: 16, co: 0.4 },
    { time: '08:00', aqi: 68, pm25: 28, pm10: 42, no2: 32, co: 0.8 },
    { time: '12:00', aqi: 82, pm25: 35, pm10: 58, no2: 45, co: 1.2 },
    { time: '16:00', aqi: 75, pm25: 32, pm10: 52, no2: 38, co: 1.0 },
    { time: '20:00', aqi: 58, pm25: 22, pm10: 38, no2: 28, co: 0.7 },
    { time: '23:00', aqi: 48, pm25: 15, pm10: 28, no2: 20, co: 0.5 },
  ];

  const weeklyData = [
    { day: 'Mon', aqi: 52, temperature: 23, humidity: 62 },
    { day: 'Tue', aqi: 48, temperature: 24, humidity: 65 },
    { day: 'Wed', aqi: 65, temperature: 25, humidity: 68 },
    { day: 'Thu', aqi: 72, temperature: 26, humidity: 70 },
    { day: 'Fri', aqi: 68, temperature: 24, humidity: 66 },
    { day: 'Sat', aqi: 55, temperature: 23, humidity: 64 },
    { day: 'Sun', aqi: 50, temperature: 22, humidity: 60 },
  ];

  const zoneComparison = [
    { zone: 'Downtown', aqi: 72, water: 88, noise: 65, temperature: 24 },
    { zone: 'Riverside', aqi: 58, water: 92, noise: 52, temperature: 23 },
    { zone: 'Tech Hub', aqi: 65, water: 85, noise: 70, temperature: 25 },
    { zone: 'Industrial Park', aqi: 85, water: 78, noise: 82, temperature: 26 },
  ];

  const pollutants = [
    { name: 'PM2.5', value: 35, unit: 'µg/m³', status: 'Moderate', limit: 50, color: '#ff9800' },
    { name: 'PM10', value: 58, unit: 'µg/m³', status: 'Moderate', limit: 100, color: '#ff9800' },
    { name: 'NO₂', value: 45, unit: 'ppb', status: 'Good', limit: 100, color: '#4caf50' },
    { name: 'CO', value: 1.2, unit: 'ppm', status: 'Good', limit: 9, color: '#4caf50' },
    { name: 'O₃', value: 62, unit: 'ppb', status: 'Moderate', limit: 70, color: '#ff9800' },
    { name: 'SO₂', value: 15, unit: 'ppb', status: 'Good', limit: 75, color: '#4caf50' },
  ];

  const healthAlerts = [
    { location: 'Industrial Park', issue: 'High PM2.5 Levels', severity: 'Warning', recommendation: 'Limit outdoor activities', time: '30 mins ago' },
    { location: 'Downtown', issue: 'Elevated Ozone', severity: 'Info', recommendation: 'Sensitive groups should reduce prolonged outdoor exertion', time: '1 hour ago' },
    { location: 'Tech Hub', issue: 'High Noise Levels', severity: 'Warning', recommendation: 'Use hearing protection in affected areas', time: '2 hours ago' },
  ];

  const getAQILevel = (aqi) => {
    if (aqi <= 50) return { label: 'Good', color: '#4caf50', bg: '#e8f5e9' };
    if (aqi <= 100) return { label: 'Moderate', color: '#ff9800', bg: '#fff3e0' };
    if (aqi <= 150) return { label: 'Unhealthy for Sensitive Groups', color: '#ff5722', bg: '#fbe9e7' };
    if (aqi <= 200) return { label: 'Unhealthy', color: '#f44336', bg: '#ffebee' };
    if (aqi <= 300) return { label: 'Very Unhealthy', color: '#9c27b0', bg: '#f3e5f5' };
    return { label: 'Hazardous', color: '#880e4f', bg: '#fce4ec' };
  };

  const currentAQI = 72;
  const aqiLevel = getAQILevel(currentAQI);

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Health & Environment
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Monitor air quality and environmental health metrics
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <ToggleButtonGroup
            value={period}
            exclusive
            onChange={(e, newPeriod) => newPeriod && setPeriod(newPeriod)}
            size="small"
          >
            <ToggleButton value="today">
              <CalendarToday sx={{ mr: 1, fontSize: 18 }} /> Today
            </ToggleButton>
            <ToggleButton value="week">
              <CalendarToday sx={{ mr: 1, fontSize: 18 }} /> Week
            </ToggleButton>
          </ToggleButtonGroup>
          <IconButton color="primary" size="small">
            <Refresh />
          </IconButton>
        </Box>
      </Box>

      {/* AQI Alert Banner */}
      <Alert
        severity={currentAQI <= 50 ? 'success' : currentAQI <= 100 ? 'warning' : 'error'}
        sx={{ mb: 3, borderRadius: 2 }}
        icon={<Air />}
      >
        <Typography variant="subtitle2" fontWeight={700}>
          Current Air Quality: {aqiLevel.label}
        </Typography>
        <Typography variant="caption">
          {currentAQI <= 50
            ? 'Air quality is satisfactory, and air pollution poses little or no risk.'
            : currentAQI <= 100
            ? 'Air quality is acceptable. However, sensitive groups should consider limiting prolonged outdoor exertion.'
            : 'Health effects may be experienced by sensitive groups. General public should limit prolonged outdoor exertion.'}
        </Typography>
      </Alert>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ background: `linear-gradient(135deg, ${stat.color} 0%, ${stat.color}dd 100%)`, color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="body2" sx={{ opacity: 0.9, mb: 1 }}>
                      {stat.label}
                    </Typography>
                    <Typography variant="h3" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 1 }}>
                      <Chip
                        label={stat.status}
                        size="small"
                        sx={{
                          bgcolor: 'rgba(255,255,255,0.2)',
                          color: 'white',
                          fontWeight: 600,
                        }}
                      />
                      <Typography variant="caption" sx={{ display: 'flex', alignItems: 'center' }}>
                        {stat.change.startsWith('+') ? <TrendingUp fontSize="small" /> : <TrendingDown fontSize="small" />}
                        {stat.change}
                      </Typography>
                    </Box>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                    {stat.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* AQI Trends */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              {period === 'today' ? 'Air Quality Index - Today' : 'Air Quality Index - This Week'}
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              {period === 'today' ? (
                <AreaChart data={aqiData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="aqi" stroke="#ff9800" fill="#ff9800" fillOpacity={0.6} />
                  <Area type="monotone" dataKey="pm25" stroke="#f44336" fill="#f44336" fillOpacity={0.4} />
                  <Area type="monotone" dataKey="pm10" stroke="#9c27b0" fill="#9c27b0" fillOpacity={0.4} />
                </AreaChart>
              ) : (
                <LineChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="day" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="aqi" stroke="#ff9800" strokeWidth={3} />
                  <Line type="monotone" dataKey="temperature" stroke="#f44336" strokeWidth={2} />
                  <Line type="monotone" dataKey="humidity" stroke="#2196f3" strokeWidth={2} />
                </LineChart>
              )}
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Zone Comparison Radar */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Zone Health Comparison
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <RadarChart data={zoneComparison}>
                <PolarGrid />
                <PolarAngleAxis dataKey="zone" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="AQI" dataKey="aqi" stroke="#ff9800" fill="#ff9800" fillOpacity={0.5} />
                <Radar name="Water" dataKey="water" stroke="#2196f3" fill="#2196f3" fillOpacity={0.5} />
                <Radar name="Noise" dataKey="noise" stroke="#9c27b0" fill="#9c27b0" fillOpacity={0.5} />
                <Legend />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Pollutants Grid */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {pollutants.map((pollutant, index) => (
          <Grid item xs={12} sm={6} md={4} lg={2} key={index}>
            <Card sx={{ borderRadius: 2, borderTop: `4px solid ${pollutant.color}` }}>
              <CardContent>
                <Typography variant="caption" color="text.secondary" gutterBottom display="block">
                  {pollutant.name}
                </Typography>
                <Typography variant="h4" fontWeight={700} color={pollutant.color}>
                  {pollutant.value}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                  {pollutant.unit}
                </Typography>
                <LinearProgress
                  variant="determinate"
                  value={(pollutant.value / pollutant.limit) * 100}
                  sx={{
                    height: 6,
                    borderRadius: 5,
                    bgcolor: 'rgba(0,0,0,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: pollutant.color,
                      borderRadius: 5,
                    },
                  }}
                />
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Limit: {pollutant.limit}
                  </Typography>
                  <Chip
                    label={pollutant.status}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: '0.65rem',
                      bgcolor: pollutant.color,
                      color: 'white',
                    }}
                  />
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Environmental Metrics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Environmental Metrics by Zone
            </Typography>
            <TableContainer>
              <Table>
                <TableHead>
                  <TableRow>
                    <TableCell>Zone</TableCell>
                    <TableCell>Air Quality Index</TableCell>
                    <TableCell>Water Quality</TableCell>
                    <TableCell>Noise Level (dB)</TableCell>
                    <TableCell>Temperature (°C)</TableCell>
                    <TableCell>Status</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {zoneComparison.map((zone, index) => (
                    <TableRow key={index}>
                      <TableCell fontWeight={600}>{zone.zone}</TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          <Typography variant="body2">{zone.aqi}</Typography>
                          <Chip
                            label={getAQILevel(zone.aqi).label}
                            size="small"
                            sx={{
                              bgcolor: getAQILevel(zone.aqi).bg,
                              color: getAQILevel(zone.aqi).color,
                              fontSize: '0.7rem',
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                          {zone.water}%
                          <LinearProgress
                            variant="determinate"
                            value={zone.water}
                            sx={{
                              width: 60,
                              height: 4,
                              borderRadius: 5,
                              bgcolor: 'rgba(0,0,0,0.1)',
                              '& .MuiLinearProgress-bar': {
                                bgcolor: zone.water >= 85 ? '#4caf50' : '#ff9800',
                                borderRadius: 5,
                              },
                            }}
                          />
                        </Box>
                      </TableCell>
                      <TableCell>{zone.noise} dB</TableCell>
                      <TableCell>{zone.temperature}°C</TableCell>
                      <TableCell>
                        {zone.aqi <= 50 ? (
                          <Chip icon={<CheckCircle />} label="Healthy" size="small" color="success" />
                        ) : zone.aqi <= 100 ? (
                          <Chip icon={<Warning />} label="Moderate" size="small" color="warning" />
                        ) : (
                          <Chip icon={<Warning />} label="Alert" size="small" color="error" />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Health Alerts */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Active Health & Environment Alerts
        </Typography>
        <Grid container spacing={2}>
          {healthAlerts.map((alert, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ bgcolor: alert.severity === 'Warning' ? '#fff3e0' : '#e3f2fd', borderLeft: `4px solid ${alert.severity === 'Warning' ? '#ff9800' : '#2196f3'}` }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
                    <Typography variant="subtitle2" fontWeight={700}>
                      {alert.location}
                    </Typography>
                    <Chip
                      label={alert.severity}
                      size="small"
                      color={alert.severity === 'Warning' ? 'warning' : 'info'}
                      icon={alert.severity === 'Warning' ? <Warning /> : <Air />}
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                    {alert.issue}
                  </Typography>
                  <Typography variant="caption" color="text.secondary" display="block" sx={{ mb: 1 }}>
                    💡 {alert.recommendation}
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    ⏱️ {alert.time}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Paper>
    </Box>
  );
};

export default Health;
