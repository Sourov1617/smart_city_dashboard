# Smart City Dashboard - Frontend

A modern, responsive React application with Material-UI for managing and visualizing smart city data.

## 🚀 Features

- **Modern UI/UX** - Built with Material-UI (MUI) with enhanced design
- **Dark/Light Theme** - Toggle between themes with persistent storage
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- **Real-time Updates** - Socket.IO integration for live data
- **Interactive Charts** - Recharts integration for data visualization
- **Interactive Maps** - Leaflet.js for city zone mapping
- **Role-Based UI** - Different views for Admin, Officer, and Citizen
- **State Management** - Redux Toolkit for efficient state management
- **Authentication** - Secure JWT-based authentication
- **Notifications** - Notistack for elegant toast notifications

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Backend API running on http://localhost:5000

## 🛠️ Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
copy .env.example .env
```

4. Configure `.env`:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

## 🚦 Running the Application

### Development mode:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

### Build for production:
```bash
npm run build
```

### Preview production build:
```bash
npm run preview
```

## 📱 Application Structure

### Pages

1. **Authentication**
   - Login (`/login`)
   - Register (`/register`)

2. **Dashboard** (`/dashboard`)
   - Overview statistics
   - Real-time metrics
   - Recent alerts
   - City map visualization
   - Traffic trends chart
   - Energy consumption chart

3. **Traffic Monitoring** (`/traffic`)
   - Live traffic density
   - Congestion analysis
   - Zone-wise traffic data

4. **Energy Management** (`/energy`)
   - Energy consumption tracking
   - Daily/monthly comparisons
   - Zone-wise energy data

5. **Waste Management** (`/waste`)
   - Bin status monitoring
   - Collection routes
   - Statistics and efficiency

6. **Health & Environment** (`/health`)
   - Air Quality Index (AQI)
   - Environmental metrics
   - Health alerts

7. **Alert Management** (`/alerts`)
   - View all alerts
   - Filter by severity/type/status
   - Alert details and notes

8. **City Zones** (`/zones`)
   - View all zones
   - Zone details
   - Zone statistics

9. **Reports** (`/reports`)
   - Generate reports
   - Export to PDF/CSV
   - Analytics insights

10. **Settings** (`/settings`)
    - Profile management
    - Preferences
    - Theme settings

11. **Admin - User Management** (`/admin/users`)
    - Create/edit/delete users
    - Role management
    - User activity

## 🎨 Theme Customization

The theme supports both light and dark modes with custom colors:

```javascript
// Light Mode
Primary: #1976d2
Secondary: #dc004e
Background: #f5f5f5

// Dark Mode
Primary: #90caf9
Secondary: #f48fb1
Background: #0a1929
```

## 🔐 Authentication Flow

1. User logs in with email and password
2. Backend returns JWT token
3. Token stored in Redux state and localStorage
4. Token sent with every API request
5. Protected routes check for valid token

## 📊 Redux Store Structure

```
store/
├── slices/
│   ├── authSlice.js       # Authentication state
│   ├── themeSlice.js      # Theme preferences
│   ├── dashboardSlice.js  # Dashboard data
│   └── alertSlice.js      # Alert management
└── store.js               # Store configuration
```

## 🗺️ Routing

```javascript
/                           → Redirect to /dashboard (if authenticated)
/login                      → Login page
/register                   → Register page
/dashboard                  → Main dashboard
/traffic                    → Traffic monitoring
/energy                     → Energy management
/waste                      → Waste management
/health                     → Health & environment
/alerts                     → Alert management
/zones                      → City zones list
/zones/:id                  → Zone details
/reports                    → Reports & analytics
/settings                   → User settings
/admin/users                → User management (Admin only)
*                           → 404 Not Found
```

## 🎯 Component Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.jsx
│   │   ├── Navbar.jsx
│   │   └── Sidebar.jsx
│   └── dashboard/
│       ├── StatCard.jsx
│       ├── RecentAlerts.jsx
│       ├── TrafficChart.jsx
│       ├── EnergyChart.jsx
│       └── CityMap.jsx
├── pages/
│   ├── auth/
│   │   ├── Login.jsx
│   │   └── Register.jsx
│   ├── admin/
│   │   └── Users.jsx
│   ├── Dashboard.jsx
│   ├── Traffic.jsx
│   ├── Energy.jsx
│   ├── Waste.jsx
│   ├── Health.jsx
│   ├── Alerts.jsx
│   ├── Zones.jsx
│   ├── ZoneDetail.jsx
│   ├── Reports.jsx
│   ├── Settings.jsx
│   └── NotFound.jsx
├── store/
│   ├── slices/
│   └── store.js
├── App.jsx
├── main.jsx
└── index.css
```

## 📦 Key Dependencies

```json
{
  "@mui/material": "^5.15.15",          // Material-UI components
  "@mui/icons-material": "^5.15.15",    // Material-UI icons
  "@reduxjs/toolkit": "^2.2.3",         // State management
  "react-redux": "^9.1.2",              // React Redux bindings
  "react-router-dom": "^6.22.3",        // Routing
  "axios": "^1.6.8",                    // HTTP client
  "recharts": "^2.12.5",                // Charts
  "leaflet": "^1.9.4",                  // Maps
  "react-leaflet": "^4.2.1",            // React Leaflet
  "socket.io-client": "^4.7.5",         // Real-time communication
  "notistack": "^3.0.1"                 // Notifications
}
```

## 🎨 UI/UX Enhancements

1. **Modern Design**
   - Gradient backgrounds
   - Card shadows and hover effects
   - Smooth animations and transitions
   - Custom scrollbars

2. **Responsive Layout**
   - Mobile-first approach
   - Drawer sidebar for mobile
   - Flexible grid system
   - Touch-friendly buttons

3. **Data Visualization**
   - Interactive charts with tooltips
   - Color-coded status indicators
   - Heat maps for zone comparison
   - Real-time data updates

4. **User Experience**
   - Loading states with skeletons
   - Error handling with notifications
   - Form validation
   - Keyboard shortcuts
   - Accessibility features

## 🔌 Socket.IO Integration

```javascript
// Connect to socket
const socket = io(SOCKET_URL);

// Join dashboard room
socket.emit('join-dashboard', userId);

// Listen for updates
socket.on('sensor-update', (data) => {
  // Update Redux store
  dispatch(updateRealtimeMetric(data));
});

socket.on('new-alert', (data) => {
  // Show notification
  enqueueSnackbar(data.message, { variant: 'warning' });
});
```

## 📱 Responsive Breakpoints

```javascript
xs: 0px      // Extra small devices (phones)
sm: 600px    // Small devices (tablets)
md: 900px    // Medium devices (small laptops)
lg: 1200px   // Large devices (desktops)
xl: 1536px   // Extra large devices (large desktops)
```

## 🚀 Deployment

### Vercel

1. Install Vercel CLI:
```bash
npm i -g vercel
```

2. Deploy:
```bash
vercel
```

### Netlify

1. Build the project:
```bash
npm run build
```

2. Deploy `dist` folder to Netlify

### Environment Variables for Production

Add these to your hosting platform:
```env
VITE_API_URL=https://your-api.com/api
VITE_SOCKET_URL=https://your-api.com
```

## 🧪 Testing

```bash
# Run tests (if configured)
npm test

# Lint code
npm run lint
```

## 🎯 Performance Optimization

1. **Code Splitting** - Dynamic imports for routes
2. **Lazy Loading** - Components loaded on demand
3. **Memoization** - React.memo for expensive components
4. **Debouncing** - Search and filter operations
5. **Image Optimization** - Compressed assets
6. **Bundle Optimization** - Vite's built-in optimizations

## 📖 Usage Examples

### Making API Calls

```javascript
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

// Get data with authentication
const fetchData = async () => {
  const token = getState().auth.token;
  const response = await axios.get(`${API_URL}/dashboard/overview`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return response.data;
};
```

### Using Redux

```javascript
import { useDispatch, useSelector } from 'react-redux';
import { getDashboardOverview } from '../store/slices/dashboardSlice';

const Dashboard = () => {
  const dispatch = useDispatch();
  const { overview, isLoading } = useSelector((state) => state.dashboard);

  useEffect(() => {
    dispatch(getDashboardOverview());
  }, [dispatch]);

  // Render component
};
```

## 🎨 Customization Guide

### Changing Theme Colors

Edit `App.jsx`:
```javascript
const theme = createTheme({
  palette: {
    primary: {
      main: '#your-color',
    },
    secondary: {
      main: '#your-color',
    },
  },
});
```

### Adding New Pages

1. Create component in `src/pages/`
2. Add route in `App.jsx`
3. Add menu item in `Sidebar.jsx`

### Custom Components

Follow Material-UI patterns:
```javascript
import { Box, Typography } from '@mui/material';

const CustomComponent = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6">Content</Typography>
    </Box>
  );
};
```

## 📝 License

MIT

## 👥 Support

For issues or questions, please create an issue in the repository.
