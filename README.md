# 🏙️ Smart City Dashboard

> A comprehensive IoT-based smart city monitoring system with real-time analytics and beautiful visualizations

[![React](https://img.shields.io/badge/React-18.3.1-blue.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-≥16.0.0-green.svg)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-8.0+-green.svg)](https://www.mongodb.com/)
[![Material-UI](https://img.shields.io/badge/Material--UI-5.15.15-blue.svg)](https://mui.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

<div align="center">
  <img src="https://img.shields.io/badge/MERN-Stack-61dafb?style=for-the-badge&logo=react" alt="MERN Stack" />
  <img src="https://img.shields.io/badge/IoT-Ready-00ADD8?style=for-the-badge&logo=internet-of-things" alt="IoT Ready" />
  <img src="https://img.shields.io/badge/Real--Time-Updates-FF6B6B?style=for-the-badge&logo=socket.io" alt="Real-Time" />
</div>

---

## ✨ What is Smart City Dashboard?

Smart City Dashboard is a full-stack web application that provides real-time monitoring and management of urban infrastructure. Built with modern technologies, it offers comprehensive insights into traffic patterns, energy consumption, waste management, environmental health, and public safety through an intuitive and responsive interface.

### 🎯 Key Features

- **📊 Real-time Analytics** - Live data visualization with interactive charts
- **🚨 Smart Alerts** - Automated notifications and incident management
- **🌍 Multi-zone Monitoring** - City-wide infrastructure tracking
- **📱 Responsive Design** - Works perfectly on all devices
- **🔐 Role-based Access** - Admin, Officer, and Citizen dashboards
- **⚡ Real-time Updates** - WebSocket-powered live data streaming
- **📈 Advanced Charts** - Beautiful visualizations with Recharts
- **🎨 Modern UI** - Material-UI components with custom theming

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** (v16 or higher) - [Download here](https://nodejs.org/)
- **MongoDB** (v4.4 or higher) - [Installation guide](./MONGODB_SETUP.md)
- **Git** - [Download here](https://git-scm.com/)

### ⚡ One-Click Setup (Windows)

1. **Clone and Setup**
   ```bash
   git clone https://github.com/Sourov1617/Iot_based_obstacle_detection.git
   cd Iot_based_obstacle_detection
   ```

2. **Run Setup Script**
   ```bash
   # This will install dependencies and configure everything
   .\SETUP.bat
   ```

3. **Start the Application**
   ```bash
   # Backend will start on http://localhost:5000
   # Frontend will start on http://localhost:3000
   npm run dev
   ```

4. **Open in Browser**
   - Visit [http://localhost:3000](http://localhost:3000)
   - Login with demo credentials below

### 🎭 Demo Credentials

| Role | Email | Password |
|------|-------|----------|
| 👑 Admin | `admin@smartcity.com` | `password123` |
| 👮 Officer | `officer@smartcity.com` | `password123` |
| 👤 Citizen | `citizen@smartcity.com` | `password123` |

---

## 📋 Dashboard Modules

### 🛣️ Traffic Monitoring
- Real-time vehicle tracking and congestion analysis
- Zone-wise traffic density with color-coded indicators
- Historical trends and peak hour analysis
- Interactive traffic flow charts

### ⚡ Energy Management
- Live energy consumption monitoring
- Renewable energy tracking (Solar/Wind)
- Zone efficiency comparisons
- Cost analysis and savings calculations

### 🗑️ Waste Management
- Smart bin monitoring with fill-level sensors
- Optimized collection route planning
- Recycling statistics and efficiency metrics
- Urgent collection alerts

### 🌿 Health & Environment
- Air Quality Index (AQI) monitoring
- Temperature, humidity, and pollution tracking
- Environmental health alerts
- Zone-wise environmental comparisons

### 🚨 Alert System
- Automated threshold-based notifications
- Priority-based alert management
- Search and filter capabilities
- Alert acknowledgment and resolution tracking

---

## 🛠️ Manual Installation

If the automated setup doesn't work, follow these steps:

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your MongoDB connection
npm run seed  # Populate database with sample data
npm run dev   # Start on port 5000
```

### Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with API URLs
npm run dev   # Start on port 3000
```

### Environment Configuration

**Backend (.env):**
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

**Frontend (.env):**
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🏗️ Project Structure

```
smart-city-dashboard/
├── 📁 backend/              # Node.js/Express API Server
│   ├── 📁 controllers/      # Request handlers
│   ├── 📁 models/          # MongoDB schemas
│   ├── 📁 routes/          # API endpoints
│   ├── 📁 middleware/      # Custom middleware
│   ├── 📄 server.js        # Main server file
│   └── 📄 package.json     # Backend dependencies
├── 📁 frontend/             # React Application
│   ├── 📁 src/
│   │   ├── 📁 components/  # Reusable UI components
│   │   ├── 📁 pages/       # Page components
│   │   ├── 📁 store/       # Redux state management
│   │   └── 📄 App.jsx      # Main app component
│   └── 📄 package.json     # Frontend dependencies
├── 📄 README.md            # This file
├── 📄 SETUP.bat           # Windows setup script
└── 📄 MONGODB_SETUP.md    # MongoDB installation guide
```

---

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/auth/me` - Get current user

### Dashboard Data
- `GET /api/dashboard/overview` - Dashboard statistics
- `GET /api/traffic` - Traffic monitoring data
- `GET /api/energy` - Energy consumption data
- `GET /api/waste` - Waste management data
- `GET /api/health` - Health & environment data
- `GET /api/alerts` - System alerts

---

## 🎨 Screenshots

### Login Page
<div align="center">
  <img src="https://via.placeholder.com/800x400/4CAF50/FFFFFF?text=Beautiful+Login+Page" alt="Login Page" width="80%"/>
  <p><em>Modern glassmorphism login with feature showcase</em></p>
</div>

### Dashboard Overview
<div align="center">
  <img src="https://via.placeholder.com/800x400/2196F3/FFFFFF?text=Dashboard+Overview" alt="Dashboard" width="80%"/>
  <p><em>Real-time metrics and interactive visualizations</em></p>
</div>

### Traffic Monitoring
<div align="center">
  <img src="https://via.placeholder.com/800x400/FF9800/FFFFFF?text=Traffic+Monitoring" alt="Traffic" width="80%"/>
  <p><em>Live traffic analysis with congestion alerts</em></p>
</div>

---

## 🐛 Troubleshooting

### Common Issues

**❌ MongoDB Connection Error**
```bash
# Check if MongoDB is running
net start MongoDB

# Or use MongoDB Compass to verify connection
# Connection string: mongodb://localhost:27017/smart-city-dashboard
```

**❌ Port Already in Use**
```bash
# Kill process using port 3000 or 5000
npx kill-port 3000 5000

# Or find and kill manually
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

**❌ Node Modules Issues**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

**❌ Build Errors**
```bash
# Clear Vite cache
cd frontend
rm -rf node_modules/.vite
npm run dev
```

### Need Help?
- 📖 Check the [MongoDB Setup Guide](./MONGODB_SETUP.md)
- 🐛 Open an [issue](https://github.com/Sourov1617/Iot_based_obstacle_detection/issues)
- 💬 Join our [Discord community](#)

---

## 🚀 Deployment

### Backend (Railway/Render/Heroku)
1. Connect your GitHub repository
2. Set environment variables
3. Deploy automatically

### Frontend (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the 'dist' folder
```

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=mongodb+srv://...
JWT_SECRET=<strong_random_secret>
CLIENT_URL=https://your-frontend-domain.com
```

---

## 🤝 Contributing

We love contributions! Here's how you can help:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch: `git checkout -b feature/amazing-feature`
3. 💻 Make your changes
4. ✅ Commit: `git commit -m 'Add amazing feature'`
5. 📤 Push: `git push origin feature/amazing-feature`
6. 🔄 Open a Pull Request

### Development Guidelines
- Follow the existing code style
- Add tests for new features
- Update documentation
- Ensure all tests pass

---

## 📊 Tech Stack

### Frontend
- ⚛️ **React 18** - Modern UI library
- 🎨 **Material-UI** - Beautiful components
- 📊 **Recharts** - Data visualization
- 🔄 **Redux Toolkit** - State management
- 🌐 **Vite** - Fast build tool
- 🔌 **Socket.IO** - Real-time updates

### Backend
- 🟢 **Node.js** - JavaScript runtime
- 🚀 **Express.js** - Web framework
- 🍃 **MongoDB** - NoSQL database
- 🔐 **JWT** - Authentication
- 📡 **Socket.IO** - WebSocket server

### DevOps
- 🐳 **Docker** (optional)
- ☁️ **MongoDB Atlas** (cloud)
- 🚀 **Vercel/Netlify** (frontend)
- 🛤️ **Railway/Render** (backend)

---

## 📈 Roadmap

- [ ] 📱 Mobile app (React Native)
- [ ] 🤖 AI-powered anomaly detection
- [ ] 📧 Email/SMS notifications
- [ ] 📊 Advanced analytics dashboard
- [ ] 🌍 Multi-city support
- [ ] 🔗 IoT device integration
- [ ] 📋 Custom report builder
- [ ] 🎯 Predictive maintenance

---

## 📄 License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Material-UI** for the amazing component library
- **MongoDB** for the powerful database
- **Socket.IO** for real-time capabilities
- **Recharts** for beautiful visualizations
- **Vite** for the lightning-fast development experience

---

## 📞 Support

- 📧 **Email:** [your.email@example.com](mailto:your.email@example.com)
- 🐛 **Issues:** [GitHub Issues](https://github.com/Sourov1617/Iot_based_obstacle_detection/issues)
- 📖 **Documentation:** [Wiki](https://github.com/Sourov1617/Iot_based_obstacle_detection/wiki)

---

<div align="center">

**Made with ❤️ for Smart Cities**

⭐ Star this repo if you find it useful!

[⬆️ Back to Top](#-smart-city-dashboard)

</div>
