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
  Button,
} from '@mui/material';
import {
  Delete,
  Recycling,
  LocalShipping,
  Warning,
  CheckCircle,
  Schedule,
  Map as MapIcon,
  Refresh,
  TrendingDown,
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

const Waste = () => {
  const stats = [
    { label: 'Total Bins', value: '450', change: '+12', icon: <Delete />, color: '#4caf50' },
    { label: 'Collection Rate', value: '94%', change: '+3%', icon: <LocalShipping />, color: '#2196f3' },
    { label: 'Recycling Rate', value: '68%', change: '+5%', icon: <Recycling />, color: '#00bcd4' },
    { label: 'Full Bins', value: '23', change: '-5', icon: <Warning />, color: '#ff9800' },
  ];

  const binStatus = [
    { status: 'Empty', count: 180, percentage: 40, color: '#4caf50' },
    { status: 'Moderate', count: 225, percentage: 50, color: '#ff9800' },
    { status: 'Full', count: 45, percentage: 10, color: '#f44336' },
  ];

  const collectionData = [
    { day: 'Mon', organic: 450, recyclable: 320, general: 280 },
    { day: 'Tue', organic: 480, recyclable: 350, general: 300 },
    { day: 'Wed', organic: 520, recyclable: 380, general: 320 },
    { day: 'Thu', organic: 490, recyclable: 360, general: 290 },
    { day: 'Fri', organic: 550, recyclable: 400, general: 350 },
    { day: 'Sat', organic: 420, recyclable: 300, general: 260 },
    { day: 'Sun', organic: 380, recyclable: 270, general: 240 },
  ];

  const routes = [
    { id: 'Route A', driver: 'John Smith', bins: 45, completed: 38, status: 'Active', progress: 84 },
    { id: 'Route B', driver: 'Sarah Johnson', bins: 52, completed: 52, status: 'Completed', progress: 100 },
    { id: 'Route C', driver: 'Mike Wilson', bins: 48, completed: 25, status: 'Active', progress: 52 },
    { id: 'Route D', driver: 'Emma Davis', bins: 40, completed: 12, status: 'Active', progress: 30 },
  ];

  const urgentBins = [
    { location: 'Main St & 5th Ave', fillLevel: 98, type: 'General', lastCollection: '3 days ago' },
    { location: 'Park Central', fillLevel: 95, type: 'Recyclable', lastCollection: '2 days ago' },
    { location: 'Industrial Zone A', fillLevel: 92, type: 'Organic', lastCollection: '2 days ago' },
  ];

  const wasteTypes = [
    { name: 'General', value: 35, color: '#757575' },
    { name: 'Recyclable', value: 30, color: '#2196f3' },
    { name: 'Organic', value: 25, color: '#4caf50' },
    { name: 'Hazardous', value: 10, color: '#f44336' },
  ];

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Waste Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Track waste collection and recycling status
          </Typography>
        </Box>
        <IconButton color="primary" size="small">
          <Refresh />
        </IconButton>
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
                      icon={<TrendingDown />}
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
        {/* Waste Collection Trends */}
        <Grid item xs={12} lg={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Weekly Collection Trends
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={collectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="organic" fill="#4caf50" radius={[8, 8, 0, 0]} />
                <Bar dataKey="recyclable" fill="#2196f3" radius={[8, 8, 0, 0]} />
                <Bar dataKey="general" fill="#757575" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Waste Type Distribution */}
        <Grid item xs={12} lg={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Waste Type Distribution
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={wasteTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} ${entry.value}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {wasteTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Bin Status Overview */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {binStatus.map((status, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Card sx={{ borderRadius: 2, borderTop: `4px solid ${status.color}` }}>
              <CardContent>
                <Typography variant="h6" fontWeight={700} gutterBottom>
                  {status.status} Bins
                </Typography>
                <Typography variant="h3" fontWeight={700} color={status.color}>
                  {status.count}
                </Typography>
                <Box sx={{ mt: 2 }}>
                  <LinearProgress
                    variant="determinate"
                    value={status.percentage}
                    sx={{
                      height: 8,
                      borderRadius: 5,
                      bgcolor: 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: status.color,
                        borderRadius: 5,
                      },
                    }}
                  />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    {status.percentage}% of total bins
                  </Typography>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Collection Routes */}
      <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          Active Collection Routes
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Route ID</TableCell>
                <TableCell>Driver</TableCell>
                <TableCell>Total Bins</TableCell>
                <TableCell>Completed</TableCell>
                <TableCell>Progress</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {routes.map((route, index) => (
                <TableRow key={index}>
                  <TableCell fontWeight={600}>{route.id}</TableCell>
                  <TableCell>{route.driver}</TableCell>
                  <TableCell>{route.bins}</TableCell>
                  <TableCell>{route.completed}</TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <LinearProgress
                        variant="determinate"
                        value={route.progress}
                        sx={{
                          width: 100,
                          height: 6,
                          borderRadius: 5,
                          bgcolor: 'rgba(0,0,0,0.1)',
                          '& .MuiLinearProgress-bar': {
                            bgcolor: route.status === 'Completed' ? '#4caf50' : '#2196f3',
                            borderRadius: 5,
                          },
                        }}
                      />
                      <Typography variant="caption">{route.progress}%</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={route.status}
                      size="small"
                      color={route.status === 'Completed' ? 'success' : 'primary'}
                      icon={route.status === 'Completed' ? <CheckCircle /> : <Schedule />}
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Urgent Collections */}
      <Paper sx={{ p: 3, borderRadius: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight={700}>
            Urgent Collections Required
          </Typography>
          <Button variant="contained" startIcon={<MapIcon />} size="small">
            View on Map
          </Button>
        </Box>
        <Grid container spacing={2}>
          {urgentBins.map((bin, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card sx={{ bgcolor: '#cbc0adff', borderLeft: '4px solid #ff9800' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={700}>
                        {bin.location}
                      </Typography>
                      <Chip label={bin.type} size="small" sx={{ mt: 0.5 }} />
                    </Box>
                    <Avatar sx={{ bgcolor: '#ff9800', width: 36, height: 36 }}>
                      <Warning />
                    </Avatar>
                  </Box>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                    <Typography variant="caption" color="text.secondary">
                      Fill Level
                    </Typography>
                    <Typography variant="caption" fontWeight={700} color="#ff9800">
                      {bin.fillLevel}%
                    </Typography>
                  </Box>
                  <LinearProgress
                    variant="determinate"
                    value={bin.fillLevel}
                    sx={{
                      height: 6,
                      borderRadius: 5,
                      bgcolor: 'rgba(0,0,0,0.1)',
                      '& .MuiLinearProgress-bar': {
                        bgcolor: '#ff9800',
                        borderRadius: 5,
                      },
                    }}
                  />
                  <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                    Last collected: {bin.lastCollection}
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

export default Waste;
