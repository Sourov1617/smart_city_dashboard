import { useState } from 'react';
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Paper,
  Chip,
  Avatar,
  IconButton,
  Button,
  ToggleButtonGroup,
  ToggleButton,
  TextField,
  InputAdornment,
  Menu,
  MenuItem,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  ListItemSecondaryAction,
} from '@mui/material';
import {
  Warning,
  Error,
  Info,
  CheckCircle,
  FilterList,
  Search,
  MoreVert,
  Refresh,
  NotificationsActive,
  Traffic,
  Delete,
  ElectricBolt,
  Air,
} from '@mui/icons-material';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts';

const Alerts = () => {
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [anchorEl, setAnchorEl] = useState(null);

  const stats = [
    { label: 'Total Alerts', value: '145', color: '#2196f3', icon: <NotificationsActive /> },
    { label: 'Critical', value: '12', color: '#f44336', icon: <Error /> },
    { label: 'Warning', value: '45', color: '#ff9800', icon: <Warning /> },
    { label: 'Resolved', value: '88', color: '#4caf50', icon: <CheckCircle /> },
  ];

  const alertsByType = [
    { name: 'Traffic', value: 45, color: '#667eea' },
    { name: 'Energy', value: 32, color: '#ffa726' },
    { name: 'Waste', value: 28, color: '#4caf50' },
    { name: 'Environment', value: 40, color: '#42a5f5' },
  ];

  const alertsByTime = [
    { time: '00-04', count: 8 },
    { time: '04-08', count: 12 },
    { time: '08-12', count: 35 },
    { time: '12-16', count: 42 },
    { time: '16-20', count: 38 },
    { time: '20-24', count: 10 },
  ];

  const alerts = [
    {
      id: 1,
      title: 'High Traffic Congestion',
      description: 'Downtown area experiencing heavy traffic congestion',
      type: 'Traffic',
      severity: 'Critical',
      zone: 'Downtown',
      time: '5 mins ago',
      status: 'Active',
      icon: <Traffic />,
      color: '#f44336',
    },
    {
      id: 2,
      title: 'Waste Bin Full',
      description: 'Waste collection required at Main Street',
      type: 'Waste',
      severity: 'Warning',
      zone: 'Main Street',
      time: '15 mins ago',
      status: 'Active',
      icon: <Delete />,
      color: '#ff9800',
    },
    {
      id: 3,
      title: 'High Energy Consumption',
      description: 'Unusual spike in energy usage detected',
      type: 'Energy',
      severity: 'Warning',
      zone: 'Tech Hub',
      time: '25 mins ago',
      status: 'Active',
      icon: <ElectricBolt />,
      color: '#ff9800',
    },
    {
      id: 4,
      title: 'Poor Air Quality',
      description: 'Air Quality Index above acceptable levels',
      type: 'Environment',
      severity: 'Critical',
      zone: 'Industrial Park',
      time: '1 hour ago',
      status: 'Active',
      icon: <Air />,
      color: '#f44336',
    },
    {
      id: 5,
      title: 'Traffic Incident Cleared',
      description: 'Road accident at Highway 101 has been cleared',
      type: 'Traffic',
      severity: 'Info',
      zone: 'Highway 101',
      time: '2 hours ago',
      status: 'Resolved',
      icon: <Traffic />,
      color: '#4caf50',
    },
    {
      id: 6,
      title: 'Scheduled Maintenance',
      description: 'Planned power outage for maintenance',
      type: 'Energy',
      severity: 'Info',
      zone: 'Riverside',
      time: '3 hours ago',
      status: 'Acknowledged',
      icon: <ElectricBolt />,
      color: '#2196f3',
    },
  ];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'Critical':
        return 'error';
      case 'Warning':
        return 'warning';
      case 'Info':
        return 'info';
      default:
        return 'default';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'error';
      case 'Acknowledged':
        return 'warning';
      case 'Resolved':
        return 'success';
      default:
        return 'default';
    }
  };

  const filteredAlerts = alerts.filter((alert) => {
    const matchesFilter =
      filter === 'all' ||
      alert.severity.toLowerCase() === filter ||
      alert.status.toLowerCase() === filter;
    const matchesSearch =
      alert.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alert.zone.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Box>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Alert Management
          </Typography>
          <Typography variant="body2" color="text.secondary">
            View and manage system alerts and notifications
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
            <Card sx={{ borderRadius: 2, borderLeft: `4px solid ${stat.color}` }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      {stat.label}
                    </Typography>
                    <Typography variant="h3" fontWeight={700} color={stat.color}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: stat.color }}>
                    {stat.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Grid container spacing={3} sx={{ mb: 3 }}>
        {/* Alerts by Type */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Alerts by Type
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={alertsByType}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name} ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {alertsByType.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Alerts Timeline */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3, borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Alert Timeline (Today)
            </Typography>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={alertsByTime}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#667eea" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>
      </Grid>

      {/* Filters and Search */}
      <Paper sx={{ p: 3, borderRadius: 2, mb: 3 }}>
        <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
          <TextField
            placeholder="Search alerts..."
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <Search />
                </InputAdornment>
              ),
            }}
            sx={{ flexGrow: 1, minWidth: 250 }}
          />
          <ToggleButtonGroup
            value={filter}
            exclusive
            onChange={(e, newFilter) => newFilter && setFilter(newFilter)}
            size="small"
          >
            <ToggleButton value="all">All</ToggleButton>
            <ToggleButton value="critical">Critical</ToggleButton>
            <ToggleButton value="warning">Warning</ToggleButton>
            <ToggleButton value="active">Active</ToggleButton>
            <ToggleButton value="resolved">Resolved</ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Paper>

      {/* Alerts List */}
      <Paper sx={{ borderRadius: 2 }}>
        <List sx={{ p: 0 }}>
          {filteredAlerts.map((alert, index) => (
            <Box key={alert.id}>
              <ListItem
                sx={{
                  py: 2.5,
                  px: 3,
                  '&:hover': {
                    bgcolor: 'action.hover',
                  },
                }}
              >
                <ListItemAvatar>
                  <Avatar
                    sx={{
                      bgcolor: alert.color,
                      width: 48,
                      height: 48,
                    }}
                  >
                    {alert.icon}
                  </Avatar>
                </ListItemAvatar>
                <ListItemText
                  primary={
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Typography variant="subtitle1" fontWeight={700}>
                        {alert.title}
                      </Typography>
                      <Chip
                        label={alert.severity}
                        size="small"
                        color={getSeverityColor(alert.severity)}
                      />
                      <Chip
                        label={alert.status}
                        size="small"
                        variant="outlined"
                        color={getStatusColor(alert.status)}
                      />
                    </Box>
                  }
                  secondary={
                    <Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
                        {alert.description}
                      </Typography>
                      <Box sx={{ display: 'flex', gap: 2 }}>
                        <Typography variant="caption" color="text.secondary">
                          📍 {alert.zone}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          🏷️ {alert.type}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          ⏱️ {alert.time}
                        </Typography>
                      </Box>
                    </Box>
                  }
                />
                <ListItemSecondaryAction>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    {alert.status === 'Active' && (
                      <Button variant="outlined" size="small" color="primary">
                        Acknowledge
                      </Button>
                    )}
                    <IconButton edge="end">
                      <MoreVert />
                    </IconButton>
                  </Box>
                </ListItemSecondaryAction>
              </ListItem>
              {index < filteredAlerts.length - 1 && <Divider />}
            </Box>
          ))}
        </List>
        {filteredAlerts.length === 0 && (
          <Box sx={{ p: 4, textAlign: 'center' }}>
            <Info sx={{ fontSize: 60, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h6" color="text.secondary">
              No alerts found
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Try adjusting your filters or search criteria
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default Alerts;
