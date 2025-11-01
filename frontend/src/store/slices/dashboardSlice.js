import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
  overview: null,
  realtimeMetrics: null,
  analytics: null,
  isLoading: false,
  error: null,
};

// Get dashboard overview
export const getDashboardOverview = createAsyncThunk(
  'dashboard/getOverview',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(`${API_URL}/dashboard/overview`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Get realtime metrics
export const getRealtimeMetrics = createAsyncThunk(
  'dashboard/getRealtimeMetrics',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(`${API_URL}/dashboard/realtime`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Get analytics
export const getAnalytics = createAsyncThunk(
  'dashboard/getAnalytics',
  async (period = 'week', thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(`${API_URL}/dashboard/analytics?period=${period}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    updateRealtimeMetric: (state, action) => {
      // Update specific metric from Socket.IO
      if (state.realtimeMetrics) {
        const { zoneId, type, value } = action.payload;
        const zone = state.realtimeMetrics.find(z => z.zone._id === zoneId);
        if (zone && zone.sensors[type]) {
          zone.sensors[type].value = value;
          zone.sensors[type].timestamp = new Date();
        }
      }
    },
    clearDashboard: (state) => {
      state.overview = null;
      state.realtimeMetrics = null;
      state.analytics = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Overview
      .addCase(getDashboardOverview.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getDashboardOverview.fulfilled, (state, action) => {
        state.isLoading = false;
        state.overview = action.payload;
      })
      .addCase(getDashboardOverview.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Get Realtime Metrics
      .addCase(getRealtimeMetrics.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getRealtimeMetrics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.realtimeMetrics = action.payload;
      })
      .addCase(getRealtimeMetrics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Get Analytics
      .addCase(getAnalytics.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAnalytics.fulfilled, (state, action) => {
        state.isLoading = false;
        state.analytics = action.payload;
      })
      .addCase(getAnalytics.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const { updateRealtimeMetric, clearDashboard } = dashboardSlice.actions;
export default dashboardSlice.reducer;
