import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import { createServer } from 'http';
import { Server } from 'socket.io';
import connectDB from './config/db.js';
import errorHandler from './middleware/errorHandler.js';

// Import routes
import authRoutes from './routes/auth.js';
import userRoutes from './routes/users.js';
import trafficRoutes from './routes/traffic.js';
import energyRoutes from './routes/energy.js';
import wasteRoutes from './routes/waste.js';
import healthRoutes from './routes/health.js';
import alertRoutes from './routes/alerts.js';
import zoneRoutes from './routes/zones.js';
import dashboardRoutes from './routes/dashboard.js';

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Initialize express app
const app = express();
const httpServer = createServer(app);

// Initialize Socket.IO
const io = new Server(httpServer, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST'],
    credentials: true
  }
});

// Middleware
app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }
}));
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(compression());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/traffic', trafficRoutes);
app.use('/api/energy', energyRoutes);
app.use('/api/waste', wasteRoutes);
app.use('/api/health', healthRoutes);
app.use('/api/alerts', alertRoutes);
app.use('/api/zones', zoneRoutes);
app.use('/api/dashboard', dashboardRoutes);

// Health check endpoint
app.get('/api/health-check', (req, res) => {
  res.json({
    success: true,
    message: 'Smart City Dashboard API is running',
    timestamp: new Date().toISOString()
  });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Smart City Dashboard API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      users: '/api/users',
      traffic: '/api/traffic',
      energy: '/api/energy',
      waste: '/api/waste',
      health: '/api/health',
      alerts: '/api/alerts',
      zones: '/api/zones',
      dashboard: '/api/dashboard'
    }
  });
});

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log(`✅ Client connected: ${socket.id}`);

  // Join room for real-time updates
  socket.on('join-dashboard', (userId) => {
    socket.join('dashboard');
    console.log(`User ${userId} joined dashboard room`);
  });

  socket.on('join-zone', (zoneId) => {
    socket.join(`zone-${zoneId}`);
    console.log(`Client joined zone: ${zoneId}`);
  });

  // Handle disconnect
  socket.on('disconnect', () => {
    console.log(`❌ Client disconnected: ${socket.id}`);
  });
});

// Function to emit real-time updates
export const emitUpdate = (event, data) => {
  io.to('dashboard').emit(event, data);
};

// Function to emit zone-specific updates
export const emitZoneUpdate = (zoneId, event, data) => {
  io.to(`zone-${zoneId}`).emit(event, data);
};

// Simulate real-time data updates (for demo purposes)
const simulateRealtimeData = () => {
  setInterval(() => {
    // Simulate sensor updates
    const sensorUpdate = {
      timestamp: new Date(),
      sensorId: `SENSOR-${Math.floor(Math.random() * 100)}`,
      type: ['traffic', 'pollution', 'waste', 'energy'][Math.floor(Math.random() * 4)],
      value: Math.floor(Math.random() * 100)
    };
    
    io.to('dashboard').emit('sensor-update', sensorUpdate);
  }, 10000); // Every 10 seconds

  // Simulate alert updates
  setInterval(() => {
    const alertUpdate = {
      timestamp: new Date(),
      type: ['traffic', 'pollution', 'waste', 'energy'][Math.floor(Math.random() * 4)],
      severity: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      message: 'New alert detected in the system'
    };
    
    io.to('dashboard').emit('new-alert', alertUpdate);
  }, 30000); // Every 30 seconds
};

// Start real-time simulation in development
if (process.env.NODE_ENV === 'development') {
  simulateRealtimeData();
}

// Error handler middleware (must be last)
app.use(errorHandler);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

const PORT = process.env.PORT || 5000;

httpServer.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════════════╗
║                                                       ║
║     🏙️  Smart City Dashboard API Server            ║
║                                                       ║
║     Server running on port: ${PORT}                    ║
║     Environment: ${process.env.NODE_ENV || 'development'}                     ║
║     Socket.IO: Enabled                                ║
║                                                       ║
║     API Endpoints:                                    ║
║     • http://localhost:${PORT}/api/auth              ║
║     • http://localhost:${PORT}/api/dashboard         ║
║     • http://localhost:${PORT}/api/traffic           ║
║     • http://localhost:${PORT}/api/energy            ║
║     • http://localhost:${PORT}/api/waste             ║
║     • http://localhost:${PORT}/api/health            ║
║     • http://localhost:${PORT}/api/alerts            ║
║     • http://localhost:${PORT}/api/zones             ║
║                                                       ║
╚═══════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.log('❌ UNHANDLED REJECTION! Shutting down...');
  console.log(err.name, err.message);
  httpServer.close(() => {
    process.exit(1);
  });
});

export { io };
