# Smart City Dashboard - Backend

A comprehensive Node.js + Express + MongoDB backend API for managing smart city infrastructure data.

## 🚀 Features

- **JWT Authentication** - Secure login/register with role-based access control
- **RESTful APIs** - Complete CRUD operations for all modules
- **Real-time Updates** - Socket.IO integration for live data streaming
- **Role-Based Access** - Admin, Officer, and Citizen roles
- **Data Aggregation** - Advanced MongoDB aggregations for analytics
- **Security** - Helmet, CORS, rate limiting, and bcrypt password hashing
- **Comprehensive Modules**:
  - Traffic Monitoring
  - Energy Management
  - Waste Management
  - Health & Air Quality
  - Alert System
  - City Zones
  - User Management
  - Dashboard Analytics

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher) or MongoDB Atlas account
- npm or yarn

## 🛠️ Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment variables:
```bash
copy .env.example .env
```

4. Configure your `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

For MongoDB Atlas:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
```

## 🗄️ Database Setup

### Local MongoDB

1. Install MongoDB Community Edition
2. Start MongoDB service:
```bash
mongod
```

### MongoDB Atlas (Cloud)

1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Get connection string and update `.env`

### Seed Database

Populate the database with sample data:
```bash
npm run seed
```

This creates:
- 3 users (admin, officer, citizen)
- 4 city zones
- Multiple sensors per zone
- Sample alerts

## 🚦 Running the Server

### Development mode (with nodemon):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:5000`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password
- `POST /api/auth/logout` - Logout user

### Dashboard
- `GET /api/dashboard/overview` - Get dashboard overview
- `GET /api/dashboard/realtime` - Get real-time metrics
- `GET /api/dashboard/analytics` - Get analytics data
- `GET /api/dashboard/compare-zones` - Compare zones

### Traffic
- `GET /api/traffic` - Get traffic data
- `GET /api/traffic/summary` - Get traffic summary
- `GET /api/traffic/zone/:zoneId` - Get traffic by zone
- `POST /api/traffic/update` - Update traffic data (Admin/Officer)

### Energy
- `GET /api/energy` - Get energy data
- `GET /api/energy/summary` - Get energy summary
- `GET /api/energy/zone/:zoneId` - Get energy by zone
- `GET /api/energy/compare` - Compare energy consumption

### Waste
- `GET /api/waste` - Get waste data
- `GET /api/waste/routes` - Get collection routes
- `GET /api/waste/stats` - Get waste statistics
- `PUT /api/waste/bin/:sensorId` - Update waste bin (Admin/Officer)

### Health & Environment
- `GET /api/health` - Get health data
- `GET /api/health/aqi` - Get air quality index
- `GET /api/health/alerts` - Get health alerts
- `GET /api/health/trends` - Get environmental trends
- `POST /api/health/report` - Report health issue

### Alerts
- `GET /api/alerts` - Get all alerts
- `GET /api/alerts/stats` - Get alert statistics
- `GET /api/alerts/:id` - Get alert by ID
- `POST /api/alerts` - Create new alert
- `PUT /api/alerts/:id` - Update alert (Admin/Officer)
- `POST /api/alerts/:id/notes` - Add note to alert
- `DELETE /api/alerts/:id` - Delete alert (Admin)

### City Zones
- `GET /api/zones` - Get all zones
- `GET /api/zones/:id` - Get zone by ID
- `GET /api/zones/:id/stats` - Get zone statistics
- `POST /api/zones` - Create zone (Admin)
- `PUT /api/zones/:id` - Update zone (Admin)
- `DELETE /api/zones/:id` - Delete zone (Admin)

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 🔐 Authentication

All protected routes require JWT token in the Authorization header:
```
Authorization: Bearer <your_jwt_token>
```

### Demo Credentials

```
Admin:
Email: admin@smartcity.com
Password: password123

Officer:
Email: officer@smartcity.com
Password: password123

Citizen:
Email: citizen@smartcity.com
Password: password123
```

## 🎯 Role-Based Access Control

- **Admin**: Full access to all endpoints
- **Officer**: Access to all modules, limited admin functions
- **Citizen**: Read access, can report issues

## 📊 Database Schema

### User
- username, email, password (hashed)
- role (admin/officer/citizen)
- fullName, department, phone
- preferences (theme, notifications)

### Sensor
- sensorId, name, type
- zone (reference)
- location (GeoJSON Point)
- value, unit, status
- timestamp

### CityZone
- name, code, type
- area, population
- boundary (GeoJSON Polygon)
- center (GeoJSON Point)
- metrics (traffic, AQI, waste, energy)

### Alert
- title, description, type, severity
- status (active/acknowledged/resolved)
- zone, sensor (references)
- location (GeoJSON Point)
- reportedBy, assignedTo (references)
- notes array

### Report
- title, type, period
- zones (array of references)
- generatedBy (reference)
- status, format
- data (summary, metrics, charts)

## 🔌 Socket.IO Events

### Client → Server
- `join-dashboard` - Join dashboard room for updates
- `join-zone` - Join specific zone room

### Server → Client
- `sensor-update` - Real-time sensor data update
- `new-alert` - New alert created
- `alert-update` - Alert status changed

## 📦 Project Structure

```
backend/
├── config/
│   └── db.js                 # Database connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── trafficController.js  # Traffic management
│   ├── energyController.js   # Energy management
│   ├── wasteController.js    # Waste management
│   ├── healthController.js   # Health & environment
│   ├── alertController.js    # Alert management
│   ├── zoneController.js     # Zone management
│   └── dashboardController.js # Dashboard data
├── middleware/
│   ├── auth.js               # JWT authentication
│   └── errorHandler.js       # Error handling
├── models/
│   ├── User.js               # User model
│   ├── Sensor.js             # Sensor model
│   ├── CityZone.js           # City zone model
│   ├── Alert.js              # Alert model
│   └── Report.js             # Report model
├── routes/
│   ├── auth.js               # Auth routes
│   ├── traffic.js            # Traffic routes
│   ├── energy.js             # Energy routes
│   ├── waste.js              # Waste routes
│   ├── health.js             # Health routes
│   ├── alerts.js             # Alert routes
│   ├── zones.js              # Zone routes
│   ├── dashboard.js          # Dashboard routes
│   └── users.js              # User management routes
├── utils/
│   ├── generateToken.js      # JWT token generation
│   └── seedData.js           # Database seeding
├── .env.example              # Environment variables template
├── .gitignore
├── package.json
└── server.js                 # Main server file
```

## 🧪 Testing

Test endpoints using tools like:
- Postman
- Thunder Client (VS Code extension)
- cURL

Example:
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartcity.com","password":"password123"}'
```

## 🚀 Deployment

### Render / Railway / Heroku

1. Create account and new web service
2. Connect your repository
3. Set environment variables
4. Deploy

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=<your_mongodb_atlas_uri>
JWT_SECRET=<strong_random_secret>
CLIENT_URL=<your_frontend_url>
```

## 📝 License

MIT

## 👥 Support

For issues or questions, please create an issue in the repository.
