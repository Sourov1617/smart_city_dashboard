import { useState, useEffect } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Chip,
  LinearProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  IconButton,
  ToggleButtonGroup,
  ToggleButton,
} from '@mui/material';
import {
  Traffic as TrafficIcon,
  DirectionsCar,
  LocalShipping,
  TwoWheeler,
  DirectionsBus,
  TrendingUp,
  TrendingDown,
  ViewList,
  Map as MapIcon,
  Refresh,
} from '@mui/icons-material';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const Traffic = () => {
  const [view, setView] = useState('charts');
  const [trafficData, setTrafficData] = useState([
    { time: '6 AM', cars: 1200, trucks: 450, bikes: 890, buses: 120, congestion: 45 },
    { time: '9 AM', cars: 3200, trucks: 780, bikes: 1560, buses: 280, congestion: 85 },
    { time: '12 PM', cars: 2800, trucks: 920, bikes: 1340, buses: 240, congestion: 70 },
    { time: '3 PM', cars: 2500, trucks: 650, bikes: 1180, buses: 210, congestion: 62 },
    { time: '6 PM', cars: 3800, trucks: 520, bikes: 1890, buses: 310, congestion: 92 },
    { time: '9 PM', cars: 1800, trucks: 340, bikes: 760, buses: 150, congestion: 50 },
  ]);

  const zones = [
    { name: 'Downtown', congestion: 92, vehicles: 4850, speed: 12, trend: 'up', color: '#ff4444' },
    { name: 'Riverside', congestion: 68, vehicles: 3420, speed: 28, trend: 'down', color: '#ff9800' },
    { name: 'Tech Hub', congestion: 75, vehicles: 3890, speed: 22, trend: 'up', color: '#ff9800' },
    { name: 'Industrial Park', congestion: 45, vehicles: 2150, speed: 42, trend: 'down', color: '#4caf50' },
  ];

  const vehicleTypes = [
    { name: 'Cars', value: 45, color: '#667eea', icon: <DirectionsCar /> },
    { name: 'Bikes', value: 30, color: '#764ba2', icon: <TwoWheeler /> },
    { name: 'Trucks', value: 15, color: '#f093fb', icon: <LocalShipping /> },
    { name: 'Buses', value: 10, color: '#4facfe', icon: <DirectionsBus /> },
  ];

  const incidents = [
    { location: 'Main St & 5th Ave', type: 'Accident', severity: 'High', time: '10 mins ago', status: 'Active' },
    { location: 'Highway 101', type: 'Roadwork', severity: 'Medium', time: '25 mins ago', status: 'Active' },
    { location: 'Park Road', type: 'Heavy Traffic', severity: 'Low', time: '1 hour ago', status: 'Resolved' },
  ];

  const stats = [
    { label: 'Total Vehicles', value: '14,310', change: '+12%', icon: <DirectionsCar />, color: '#667eea' },
    { label: 'Avg Speed', value: '26 km/h', change: '-5%', icon: <TrafficIcon />, color: '#764ba2' },
    { label: 'Active Incidents', value: '3', change: '+1', icon: <TrafficIcon />, color: '#f093fb' },
    { label: 'Congestion Level', value: '72%', change: '+8%', icon: <TrendingUp />, color: '#4facfe' },
  ];

  const getCongestionColor = (level) => {
    if (level >= 80) return '#ff4444';
    if (level >= 60) return '#ff9800';
    return '#4caf50';
  };

  const getCongestionLabel = (level) => {
    if (level >= 80) return 'Heavy';
    if (level >= 60) return 'Moderate';
    return 'Light';
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Traffic Monitoring
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Real-time traffic density and congestion analysis
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <ToggleButtonGroup
            value={view}
            exclusive
            onChange={(e, newView) => newView && setView(newView)}
            size="small"
          >
            <ToggleButton value="charts">
              <MapIcon sx={{ mr: 1 }} /> Charts
            </ToggleButton>
            <ToggleButton value="table">
              <ViewList sx={{ mr: 1 }} /> Table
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

      {view === 'charts' ? (
        <>
          {/* Traffic Flow Chart */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12} lg={8}>
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Traffic Flow by Time
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <LineChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Line type="monotone" dataKey="cars" stroke="#667eea" strokeWidth={2} />
                    <Line type="monotone" dataKey="bikes" stroke="#764ba2" strokeWidth={2} />
                    <Line type="monotone" dataKey="trucks" stroke="#f093fb" strokeWidth={2} />
                    <Line type="monotone" dataKey="buses" stroke="#4facfe" strokeWidth={2} />
                  </LineChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>

            <Grid item xs={12} lg={4}>
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Vehicle Distribution
                </Typography>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={vehicleTypes}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={(entry) => `${entry.name} ${entry.value}%`}
                      outerRadius={80}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {vehicleTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>

          {/* Congestion by Time */}
          <Grid container spacing={3} sx={{ mb: 3 }}>
            <Grid item xs={12}>
              <Paper sx={{ p: 3, borderRadius: 2 }}>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  Congestion Level Throughout the Day
                </Typography>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={trafficData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="time" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="congestion" fill="#667eea" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </Paper>
            </Grid>
          </Grid>
        </>
      ) : null}

      {/* Zone Status */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {zones.map((zone, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card sx={{ borderRadius: 2, borderLeft: `4px solid ${zone.color}` }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {zone.name}
                </Typography>
                <Box sx={{ mb: 2 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="body2">Congestion</Typography>
                    <Typography variant="body2" fontWeight={700}>
                      {zone.congestion}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={zone.congestion}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: zone.color,
                        borderRadius: 5,
                      },
                    }}
                  />
                  <Chip
                    label={getCongestionLabel(zone.congestion)}
                    size="small"
                    sx={{
                      mt: 1,
                      bgcolor: zone.color,
                      color: 'white',
                      fontWeight: 600,
                    }}
                  />
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                  <Typography variant="caption" color="text.secondary">
                    Vehicles
                  </Typography>
                  <Typography variant="caption" fontWeight={600}>
                    {zone.vehicles.toLocaleString()}
                  </Typography>
                </Box>
                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                  <Typography variant="caption" color="text.secondary">
                    Avg Speed
                  </Typography>
                  <Typography variant="caption" fontWeight={600}>
                    {zone.speed} km/h {zone.trend === 'up' ? <TrendingUp fontSize="small" /> : <TrendingDown fontSize="small" />}
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Active Incidents */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Active Traffic Incidents
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Location</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Severity</TableCell>
                <TableCell>Time</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {incidents.map((incident, index) => (
                <TableRow key={index}>
                  <TableCell>{incident.location}</TableCell>
                  <TableCell>{incident.type}</TableCell>
                  <TableCell>
                    <Chip
                      label={incident.severity}
                      size="small"
                      color={
                        incident.severity === 'High'
                          ? 'error'
                          : incident.severity === 'Medium'
                          ? 'warning'
                          : 'success'
                      }
                    />
                  </TableCell>
                  <TableCell>{incident.time}</TableCell>
                  <TableCell>
                    <Chip
                      label={incident.status}
                      size="small"
                      variant="outlined"
                      color={incident.status === 'Active' ? 'primary' : 'default'}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Box>
  );
};

export default Traffic;
