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
  ToggleButtonGroup,
  ToggleButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import {
  ElectricBolt,
  WbSunny,
  Air,
  TrendingUp,
  TrendingDown,
  Refresh,
  CalendarToday,
} from '@mui/icons-material';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

const Energy = () => {
  const [period, setPeriod] = useState('day');

  const stats = [
    { label: 'Total Consumption', value: '2,450 MW', change: '+5.2%', icon: <ElectricBolt />, color: '#ffa726' },
    { label: 'Solar Generation', value: '680 MW', change: '+12.4%', icon: <WbSunny />, color: '#ffca28' },
    { label: 'Wind Generation', value: '420 MW', change: '+8.1%', icon: <Air />, color: '#42a5f5' },
    { label: 'Cost Savings', value: '$45.2K', change: '+15.3%', icon: <TrendingUp />, color: '#66bb6a' },
  ];

  const hourlyData = [
    { time: '00:00', consumption: 1200, solar: 0, wind: 180, grid: 1020 },
    { time: '04:00', consumption: 1000, solar: 0, wind: 200, grid: 800 },
    { time: '08:00', consumption: 1800, solar: 250, wind: 190, grid: 1360 },
    { time: '12:00', consumption: 2100, solar: 680, wind: 150, grid: 1270 },
    { time: '16:00', consumption: 2400, solar: 520, wind: 180, grid: 1700 },
    { time: '20:00', consumption: 2200, solar: 100, wind: 200, grid: 1900 },
    { time: '23:00', consumption: 1500, solar: 0, wind: 220, grid: 1280 },
  ];

  const monthlyData = [
    { month: 'Jan', consumption: 52000, renewable: 18500, cost: 42000 },
    { month: 'Feb', consumption: 48000, renewable: 19200, cost: 38500 },
    { month: 'Mar', consumption: 55000, renewable: 22000, cost: 44000 },
    { month: 'Apr', consumption: 51000, renewable: 24500, cost: 40500 },
    { month: 'May', consumption: 58000, renewable: 26000, cost: 46500 },
    { month: 'Jun', consumption: 62000, renewable: 28500, cost: 49800 },
  ];

  const energySources = [
    { name: 'Grid', value: 52, color: '#757575' },
    { name: 'Solar', value: 28, color: '#ffca28' },
    { name: 'Wind', value: 17, color: '#42a5f5' },
    { name: 'Other', value: 3, color: '#66bb6a' },
  ];

  const zones = [
    { name: 'Downtown', consumption: 850, peak: 920, efficiency: 87, trend: 'up' },
    { name: 'Riverside', consumption: 620, peak: 680, efficiency: 91, trend: 'down' },
    { name: 'Tech Hub', consumption: 780, peak: 840, efficiency: 89, trend: 'up' },
    { name: 'Industrial Park', consumption: 950, peak: 1050, efficiency: 83, trend: 'down' },
  ];

  const alerts = [
    { zone: 'Downtown', type: 'High Consumption', severity: 'Warning', value: '920 MW', time: '15 mins ago' },
    { zone: 'Industrial Park', type: 'Peak Load', severity: 'Critical', value: '1050 MW', time: '5 mins ago' },
    { zone: 'Tech Hub', type: 'Grid Fluctuation', severity: 'Info', value: '±5%', time: '30 mins ago' },
  ];

  const getEfficiencyColor = (efficiency) => {
    if (efficiency >= 90) return '#66bb6a';
    if (efficiency >= 80) return '#ffa726';
    return '#ef5350';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Energy Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Monitor and analyze city energy consumption
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <ToggleButtonGroup
            value={period}
            exclusive
            onChange={(e, newPeriod) => newPeriod && setPeriod(newPeriod)}
            size="small"
          >
            <ToggleButton value="day">
              <CalendarToday sx={{ mr: 1, fontSize: 18 }} /> Day
            </ToggleButton>
            <ToggleButton value="month">
              <CalendarToday sx={{ mr: 1, fontSize: 18 }} /> Month
            </ToggleButton>
          </ToggleButtonGroup>
          <IconButton color="primary" size="small">
            <Refresh />
          </IconButton>
        </Box>
      </Box>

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
                    <Typography variant="h4" fontWeight={700}>
                      {stat.value}
                    </Typography>
                    <Chip
                      label={stat.change}
                      size="small"
                      icon={stat.change.startsWith('+') ? <TrendingUp /> : <TrendingDown />}
                      sx={{
                        mt: 1,
                        bgcolor: 'rgba(255,255,255,0.2)',
                        color: 'white',
                        fontWeight: 600,
                      }}
                    />
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)' }}>
                    {stat.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Energy Consumption Over Time */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              {period === 'day' ? 'Hourly Energy Consumption' : 'Monthly Energy Consumption'}
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              {period === 'day' ? (
                <AreaChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="time" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="consumption" stackId="1" stroke="#ffa726" fill="#ffa726" />
                  <Area type="monotone" dataKey="solar" stackId="2" stroke="#ffca28" fill="#ffca28" />
                  <Area type="monotone" dataKey="wind" stackId="2" stroke="#42a5f5" fill="#42a5f5" />
                </AreaChart>
              ) : (
                <BarChart data={monthlyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="consumption" fill="#ffa726" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="renewable" fill="#66bb6a" radius={[8, 8, 0, 0]} />
                </BarChart>
              )}
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Energy Source Distribution */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Energy Source Mix
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={energySources}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}\n${entry.value}%`}
                  outerRadius={90}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {energySources.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <Box sx={{ mt: 2, p: 2, bgcolor: '#e8f5e9', borderRadius: 1 }}>
              <Typography variant="caption" color="text.secondary" display="block">
                Renewable Energy Share
              </Typography>
              <Typography variant="h4" fontWeight={700} color="#66bb6a">
                48%
              </Typography>
              <Typography variant="caption" color="success.main">
                +3.2% from last month
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Zone Energy Consumption */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {zones.map((zone, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 2, borderTop: `4px solid ${getEfficiencyColor(zone.efficiency)}` }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {zone.name}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Typography variant="h4" fontWeight={700} color="primary.main">
                    {zone.consumption} MW
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    Current consumption
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                  <Typography variant="caption" color="text.secondary">
                    Peak Today
                  </Typography>
                  <Typography variant="caption" fontWeight={700}>
                    {zone.peak} MW
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                  <Typography variant="caption" color="text.secondary">
                    Efficiency
                  </Typography>
                  <Typography variant="caption" fontWeight={700} color={getEfficiencyColor(zone.efficiency)}>
                    {zone.efficiency}% {zone.trend === 'up' ? <TrendingUp fontSize="small" /> : <TrendingDown fontSize="small" />}
                  </Typography>
                </Box>
                <LinearProgress
                  variant="determinate"
                  value={(zone.consumption / zone.peak) * 100}
                  sx={{
                    height: 6,
                    borderRadius: 5,
                    bgcolor: 'rgba(0,0,0,0.1)',
                    '& .MuiLinearProgress-bar': {
                      bgcolor: getEfficiencyColor(zone.efficiency),
                      borderRadius: 5,
                    },
                  }}
                />
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Energy Alerts */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Energy Alerts & Notifications
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Zone</TableCell>
                <TableCell>Alert Type</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>Value</TableCell>
                <TableCell>Time</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {alerts.map((alert, index) => (
                <TableRow key={index}>
                  <TableCell fontWeight={600}>{alert.zone}</TableCell>
                  <TableCell>{alert.type}</TableCell>
                  <TableCell>
                    <Chip
                      label={alert.severity}
                      size="small"
                      color={
                        alert.severity === 'Critical'
                          ? 'error'
                          : alert.severity === 'Warning'
                          ? 'warning'
                          : 'info'
                      }
                    />
                  </TableCell>
                  <TableCell>{alert.value}</TableCell>
                  <TableCell>{alert.time}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Energy;
