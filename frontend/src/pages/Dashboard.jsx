import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Grid, Box, Typography, Card, CardContent, CircularProgress } from '@mui/material';
import {
  TrendingUp,
  Warning,
  CheckCircle,
  Traffic as TrafficIcon,
  ElectricBolt,
  Delete,
  Air,
} from '@mui/icons-material';
import { getDashboardOverview, getRealtimeMetrics } from '../store/slices/dashboardSlice';
import { getAlertStats } from '../store/slices/alertSlice';
import StatCard from '../components/dashboard/StatCard';
import RecentAlerts from '../components/dashboard/RecentAlerts';
import TrafficChart from '../components/dashboard/TrafficChart';
import EnergyChart from '../components/dashboard/EnergyChart';
import CityMap from '../components/dashboard/CityMap';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { overview, isLoading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getDashboardOverview());
    dispatch(getRealtimeMetrics());
    dispatch(getAlertStats());

    // Refresh data every 30 seconds
    const interval = setInterval(() => {
      dispatch(getRealtimeMetrics());
    }, 30000);

    return () => clearInterval(interval);
  }, [dispatch]);

  if (isLoading || !overview) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Typography variant="h4" fontWeight={700} gutterBottom>
        Dashboard Overview
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={3}>
        Real-time monitoring of city infrastructure and services
      </Typography>

      {/* Statistics Cards */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Zones"
            value={overview.summary?.totalZones || 0}
            icon={<TrafficIcon />}
            color="#1976d2"
            trend="+5%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Sensors"
            value={overview.summary?.totalSensors || 0}
            icon={<CheckCircle />}
            color="#2e7d32"
            trend="+12%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Alerts"
            value={overview.summary?.totalAlerts || 0}
            icon={<Warning />}
            color="#ed6c02"
            trend="-3%"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Critical Alerts"
            value={overview.summary?.criticalAlerts || 0}
            icon={<Warning />}
            color="#d32f2f"
            trend="0%"
          />
        </Grid>
      </Grid>

      {/* City Metrics */}
      <Grid container spacing={3} mb={3}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <TrafficIcon sx={{ fontSize: 40, color: '#1976d2' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Avg Traffic
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    {Math.round(overview.cityMetrics?.avgTraffic || 0)}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Air sx={{ fontSize: 40, color: '#ed6c02' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Avg AQI
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    {Math.round(overview.cityMetrics?.avgAQI || 0)}
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <Delete sx={{ fontSize: 40, color: '#2e7d32' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Waste Collection
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    {Math.round(overview.cityMetrics?.avgWaste || 0)}%
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Box display="flex" alignItems="center" gap={2}>
                <ElectricBolt sx={{ fontSize: 40, color: '#9c27b0' }} />
                <Box>
                  <Typography variant="caption" color="text.secondary">
                    Total Energy
                  </Typography>
                  <Typography variant="h5" fontWeight={600}>
                    {Math.round(overview.cityMetrics?.totalEnergy || 0)} kWh
                  </Typography>
                </Box>
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Charts and Map */}
      <Grid container spacing={3}>
        <Grid item xs={12} lg={8}>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Traffic Trends
                  </Typography>
                  <TrafficChart />
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card>
                <CardContent>
                  <Typography variant="h6" gutterBottom>
                    Energy Consumption
                  </Typography>
                  <EnergyChart />
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} lg={4}>
          <Card sx={{ mb: 3 }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Recent Alerts
              </Typography>
              <RecentAlerts alerts={overview.recentAlerts || []} />
            </CardContent>
          </Card>

          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                City Map
              </Typography>
              <Box sx={{ height: 300 }}>
                <CityMap />
              </Box>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;
