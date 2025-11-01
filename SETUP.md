# 🚀 Quick Start Guide - Smart City Dashboard

This guide will help you get the Smart City Dashboard up and running in minutes.

## 📋 Prerequisites Checklist

Before you begin, ensure you have:

- [ ] Node.js (v16 or higher) - [Download](https://nodejs.org/)
- [ ] MongoDB installed locally OR MongoDB Atlas account - [Get Atlas](https://www.mongodb.com/cloud/atlas)
- [ ] Git (optional) - [Download](https://git-scm.com/)
- [ ] Code editor (VS Code recommended) - [Download](https://code.visualstudio.com/)

## 🎯 Step-by-Step Setup

### Option 1: Using Local MongoDB

#### Step 1: Setup Backend

1. Open Command Prompt/Terminal in the `backend` folder:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file from template:
```bash
copy .env.example .env
```

4. Edit `.env` file with your settings:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard
JWT_SECRET=my_secret_key_12345
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
```

5. Start MongoDB service:
```bash
# Windows (run as Administrator)
net start MongoDB

# Or if using mongod directly
mongod
```

6. Seed the database with sample data:
```bash
npm run seed
```

7. Start the backend server:
```bash
npm run dev
```

✅ Backend should now be running on http://localhost:5000

#### Step 2: Setup Frontend

1. Open a NEW Command Prompt/Terminal in the `frontend` folder:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
copy .env.example .env
```

4. The `.env` should contain:
```env
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

5. Start the frontend server:
```bash
npm run dev
```

✅ Frontend should now be running on http://localhost:3000

#### Step 3: Access the Application

1. Open your browser and go to: **http://localhost:3000**

2. Login with demo credentials:
   - **Admin**: admin@smartcity.com / password123
   - **Officer**: officer@smartcity.com / password123
   - **Citizen**: citizen@smartcity.com / password123

---

### Option 2: Using MongoDB Atlas (Cloud)

#### Step 1: Setup MongoDB Atlas

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a free account
3. Create a new cluster (M0 Free tier)
4. Click "Connect" → "Connect your application"
5. Copy the connection string

#### Step 2: Setup Backend

1. Follow the same steps as Option 1, but in Step 4, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
```
Replace `username` and `password` with your MongoDB Atlas credentials

2. In MongoDB Atlas, whitelist your IP:
   - Go to "Network Access"
   - Click "Add IP Address"
   - Choose "Allow Access from Anywhere" (for development)

3. Continue with steps 6-7 from Option 1

#### Step 3: Setup Frontend

Follow the same steps as Option 1 - Step 2

---

## 🎨 Features to Explore

### 1. Dashboard Overview
- View real-time city metrics
- Interactive city map
- Recent alerts
- Traffic and energy charts

### 2. Role-Based Access
- **Admin**: Full access to all features including user management
- **Officer**: Can manage data and respond to alerts
- **Citizen**: Can view data and report issues

### 3. Theme Toggle
- Click the sun/moon icon in the navbar to switch between light and dark modes

### 4. Real-Time Updates
- Open two browser windows side by side
- Changes in one window will reflect in the other automatically

### 5. Explore Modules
- Traffic Monitoring
- Energy Management
- Waste Management
- Health & Environment
- Alert System
- City Zones
- Reports

---

## 🔧 Troubleshooting

### Backend won't start

**Error: "Cannot connect to MongoDB"**
- Solution: Ensure MongoDB is running
```bash
# Check MongoDB status
mongod --version

# Start MongoDB service
net start MongoDB
```

**Error: "Port 5000 already in use"**
- Solution: Change PORT in `.env` to 5001 or another available port

### Frontend won't start

**Error: "Cannot fetch data"**
- Solution: Ensure backend is running on http://localhost:5000
- Check `.env` file has correct `VITE_API_URL`

**Error: "Module not found"**
- Solution: Delete `node_modules` and reinstall
```bash
rmdir /s node_modules
npm install
```

### Login issues

**"Invalid credentials"**
- Solution: Ensure you ran `npm run seed` in the backend
- Try re-seeding: Stop backend, run `npm run seed` again, restart

### Map not showing

**Blank map**
- Solution: Check internet connection (Leaflet needs to load map tiles)
- Clear browser cache

---

## 📦 Project Structure Overview

```
smart-city-dashboard/
│
├── backend/                 # Server-side application
│   ├── config/             # Database configuration
│   ├── controllers/        # Business logic
│   ├── models/             # Database schemas
│   ├── routes/             # API endpoints
│   ├── middleware/         # Auth & error handling
│   ├── utils/              # Helper functions
│   └── server.js           # Entry point
│
├── frontend/                # Client-side application
│   ├── src/
│   │   ├── components/    # Reusable UI components
│   │   ├── pages/         # Page components
│   │   ├── store/         # Redux state management
│   │   ├── App.jsx        # Main app component
│   │   └── main.jsx       # Entry point
│   └── index.html
│
└── README.md               # Documentation
```

---

## 🚀 Development Workflow

### Making Changes

1. **Backend Changes**
   - Edit files in `backend/` folder
   - Server auto-restarts (nodemon)
   - Test at http://localhost:5000/api

2. **Frontend Changes**
   - Edit files in `frontend/src/` folder
   - Changes reflect instantly (Hot Module Replacement)
   - View at http://localhost:3000

### Adding New Features

1. **New API Endpoint**
   - Create controller in `backend/controllers/`
   - Add route in `backend/routes/`
   - Import route in `server.js`

2. **New Page**
   - Create component in `frontend/src/pages/`
   - Add route in `App.jsx`
   - Add menu item in `Sidebar.jsx`

### Testing APIs

Use tools like:
- **Postman**: [Download](https://www.postman.com/)
- **Thunder Client**: VS Code extension
- **Browser**: For GET requests

Example:
```bash
# Test login endpoint
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@smartcity.com","password":"password123"}'
```

---

## 📚 Learning Resources

### Technologies Used

- **MongoDB**: [Docs](https://docs.mongodb.com/)
- **Express.js**: [Docs](https://expressjs.com/)
- **React**: [Docs](https://react.dev/)
- **Node.js**: [Docs](https://nodejs.org/docs/)
- **Material-UI**: [Docs](https://mui.com/)
- **Redux Toolkit**: [Docs](https://redux-toolkit.js.org/)
- **Socket.IO**: [Docs](https://socket.io/docs/)

### Video Tutorials

Search YouTube for:
- "MERN Stack tutorial"
- "Material-UI React tutorial"
- "Redux Toolkit tutorial"
- "Socket.IO real-time app"

---

## 🎯 Next Steps

1. ✅ Get the application running
2. ✅ Login and explore all modules
3. ✅ Try different user roles (admin, officer, citizen)
4. ✅ Toggle dark/light theme
5. ✅ Check real-time updates
6. 📖 Read the full documentation in README.md
7. 🔧 Customize the application
8. 🚀 Deploy to production

---

## 💡 Tips

- **Keep both servers running**: Backend (port 5000) and Frontend (port 3000)
- **Check browser console**: F12 for debugging frontend issues
- **Check terminal**: For backend errors and logs
- **Use React DevTools**: Browser extension for React debugging
- **Use Redux DevTools**: Browser extension for state debugging

---

## 📞 Getting Help

If you encounter issues:

1. Check the terminal for error messages
2. Check browser console (F12)
3. Review the troubleshooting section above
4. Check backend README.md and frontend README.md
5. Create an issue on GitHub
6. Search Stack Overflow

---

## ✅ Success Checklist

- [ ] MongoDB is running
- [ ] Backend server started (port 5000)
- [ ] Frontend server started (port 3000)
- [ ] Can access login page
- [ ] Can login with demo credentials
- [ ] Dashboard loads with data
- [ ] Can navigate between pages
- [ ] Theme toggle works
- [ ] Map displays correctly

---

## 🎉 Congratulations!

You've successfully set up the Smart City Dashboard! 

Explore the features, customize the code, and build something amazing!

---

## 📝 Quick Commands Reference

### Backend
```bash
cd backend
npm install          # Install dependencies
npm run dev          # Start development server
npm run seed         # Seed database
npm start            # Start production server
```

### Frontend
```bash
cd frontend
npm install          # Install dependencies
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

---

Made with ❤️ for Smart Cities
