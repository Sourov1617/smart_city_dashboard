import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const initialState = {
  alerts: [],
  stats: null,
  isLoading: false,
  error: null,
};

// Get alerts
export const getAlerts = createAsyncThunk(
  'alerts/getAlerts',
  async (filters = {}, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const params = new URLSearchParams(filters).toString();
      const response = await axios.get(`${API_URL}/alerts?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Get alert stats
export const getAlertStats = createAsyncThunk(
  'alerts/getStats',
  async (_, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.get(`${API_URL}/alerts/stats`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Update alert
export const updateAlert = createAsyncThunk(
  'alerts/updateAlert',
  async ({ id, data }, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.put(`${API_URL}/alerts/${id}`, data, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Create alert
export const createAlert = createAsyncThunk(
  'alerts/createAlert',
  async (alertData, thunkAPI) => {
    try {
      const token = thunkAPI.getState().auth.token;
      const response = await axios.post(`${API_URL}/alerts`, alertData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data.data;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

export const alertSlice = createSlice({
  name: 'alerts',
  initialState,
  reducers: {
    addAlert: (state, action) => {
      state.alerts.unshift(action.payload);
    },
    removeAlert: (state, action) => {
      state.alerts = state.alerts.filter(alert => alert._id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // Get Alerts
      .addCase(getAlerts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getAlerts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.alerts = action.payload;
      })
      .addCase(getAlerts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      // Get Stats
      .addCase(getAlertStats.fulfilled, (state, action) => {
        state.stats = action.payload;
      })
      // Update Alert
      .addCase(updateAlert.fulfilled, (state, action) => {
        const index = state.alerts.findIndex(a => a._id === action.payload._id);
        if (index !== -1) {
          state.alerts[index] = action.payload;
        }
      })
      // Create Alert
      .addCase(createAlert.fulfilled, (state, action) => {
        state.alerts.unshift(action.payload);
      });
  },
});

export const { addAlert, removeAlert } = alertSlice.actions;
export default alertSlice.reducer;
