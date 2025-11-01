# 🚀 Quick Fix Guide - MongoDB Setup

## The Issue
Your backend couldn't connect to MongoDB because:
1. `.env` file was missing
2. MongoDB is not installed locally

## ✅ Solution: Use MongoDB Atlas (Free Cloud Database)

### Step-by-Step Setup (5 minutes):

#### 1. Create MongoDB Atlas Account
- Go to: https://www.mongodb.com/cloud/atlas/register
- Sign up for FREE (no credit card required)
- Click "Build a Database"

#### 2. Choose FREE Tier
- Select **M0 FREE** tier
- Choose a cloud provider (AWS/Google/Azure - any works)
- Select a region closest to you
- Click "Create Cluster"

#### 3. Create Database User
- You'll see "Security Quickstart"
- **Username**: `smartcity`
- **Password**: `smartcity123` (or choose your own)
- Click "Create User"

#### 4. Add Your IP Address
- Click "Add My Current IP Address"
- Or add `0.0.0.0/0` to allow from anywhere (for development)
- Click "Finish and Close"

#### 5. Get Connection String
- Click "Connect" on your cluster
- Choose "Connect your application"
- Select "Node.js" and version "4.1 or later"
- **Copy** the connection string (looks like):
  ```
  mongodb+srv://smartcity:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
  ```

#### 6. Update Your .env File
Open `backend/.env` and replace the MONGODB_URI with your connection string:

```bash
MONGODB_URI=mongodb+srv://smartcity:smartcity123@cluster0.xxxxx.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
```

**Important**: 
- Replace `<password>` with `smartcity123` (or your password)
- Replace `cluster0.xxxxx` with your actual cluster URL
- Add `/smart-city-dashboard` before the `?` to specify database name

---

## Alternative: Install MongoDB Locally

If you prefer local installation:

### For Windows:

1. **Download MongoDB Community Server**
   - Visit: https://www.mongodb.com/try/download/community
   - Download the Windows installer (.msi)
   - Run the installer
   - Choose "Complete" installation
   - Install as a Service

2. **Start MongoDB**
   ```cmd
   net start MongoDB
   ```

3. **Update .env**
   ```bash
   MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard
   ```

---

## 🎯 After MongoDB Setup

### 1. Seed the Database
```cmd
cd backend
npm run seed
```

You should see:
```
✅ Database seeded successfully!
Created 3 users
Created 4 zones
Created 24 sensors
Created 3 alerts
```

### 2. Start Backend
```cmd
npm run dev
```

You should see:
```
✅ MongoDB Connected
✅ Socket.IO initialized
🚀 Server is running on port 5000
```

### 3. Start Frontend (in new terminal)
```cmd
cd frontend
npm run dev
```

You should see:
```
VITE ready in XXX ms
➜  Local:   http://localhost:3000/
```

### 4. Login
- Open: http://localhost:3000
- Email: `admin@smartcity.com`
- Password: `password123`

---

## 🔧 Troubleshooting

### Backend Error: "uri parameter must be a string"
- ✅ FIXED: Created `.env` file with MongoDB URI

### Frontend showing nothing
- Make sure backend is running on port 5000
- Check browser console (F12) for errors
- Verify `frontend/.env` has correct API URL

### MongoDB Connection Error
- Check your connection string is correct
- Verify IP address is whitelisted in Atlas
- Confirm username/password are correct

### Port 5000 already in use
- Change PORT in `backend/.env` to 5001
- Update `frontend/.env` VITE_API_URL to match

---

## 📋 Environment Files Created

### ✅ backend/.env
```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://smartcity:smartcity123@cluster0.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_2024
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:3000
SOCKET_CORS_ORIGIN=http://localhost:3000
```

### ✅ frontend/.env
```bash
VITE_API_URL=http://localhost:5000/api
VITE_SOCKET_URL=http://localhost:5000
```

---

## 🎉 Success Checklist

- [ ] MongoDB Atlas account created OR MongoDB installed locally
- [ ] Connection string updated in `backend/.env`
- [ ] Database seeded (`npm run seed`)
- [ ] Backend running without errors
- [ ] Frontend running on localhost:3000
- [ ] Can login with demo credentials
- [ ] Dashboard showing data

---

## 💡 Quick Commands

```cmd
# Install all dependencies
npm run install-all

# Seed database
cd backend && npm run seed

# Run backend (Terminal 1)
cd backend && npm run dev

# Run frontend (Terminal 2)
cd frontend && npm run dev
```

---

## 🆘 Still Having Issues?

Check these files exist and have correct values:
1. `backend/.env` - MongoDB URI configured
2. `frontend/.env` - API URL points to backend
3. `backend/node_modules` - Dependencies installed
4. `frontend/node_modules` - Dependencies installed

Run these commands to verify:
```cmd
# Check backend dependencies
cd backend
dir node_modules

# Check frontend dependencies
cd frontend
dir node_modules

# Test MongoDB connection
cd backend
node -e "require('dotenv').config(); console.log('MongoDB URI:', process.env.MONGODB_URI);"
```

---

Made with ❤️ for Smart City Dashboard
