# 🚨 MONGODB CONNECTION GUIDE - STEP BY STEP

## Current Issue
❌ Cannot connect to MongoDB - No active MongoDB database available

## ✅ SOLUTION: Create Your Own FREE MongoDB Atlas Database (5 minutes)

### Step 1: Create MongoDB Atlas Account
1. Open your browser and go to: **https://www.mongodb.com/cloud/atlas/register**
2. Click "Sign up for free"
3. You can sign up with:
   - Google account (fastest)
   - Email address
   - GitHub account

### Step 2: Create a FREE Cluster
1. After signing in, click **"Build a Database"**
2. Choose **M0 FREE** tier (it's completely free forever!)
3. Select:
   - Cloud Provider: **AWS** (or any)
   - Region: Choose closest to your location
   - Cluster Name: Leave as default or name it `SmartCityCluster`
4. Click **"Create"** (wait 3-5 minutes for cluster creation)

### Step 3: Create Database User
1. You'll see "Security Quickstart" screen
2. Under "How would you like to authenticate your connection?"
3. Choose **"Username and Password"**
4. Set credentials:
   ```
   Username: smartcityadmin
   Password: SmartCity2024!
   ```
   (You can use any username/password you want, just remember it!)
5. Click **"Create User"**

### Step 4: Set Network Access
1. Still on "Security Quickstart" screen
2. Under "Where would you like to connect from?"
3. Click **"Add My Current IP Address"**
4. OR for easier development, click **"Allow Access from Anywhere"**
   - Add IP: `0.0.0.0/0`
   - Description: `Allow all (development only)`
5. Click **"Add Entry"**
6. Click **"Finish and Close"**

### Step 5: Get Your Connection String
1. Click **"Connect"** button on your cluster
2. Choose **"Connect your application"**
3. Select:
   - Driver: **Node.js**
   - Version: **4.1 or later**
4. Copy the connection string (looks like this):
   ```
   mongodb+srv://smartcityadmin:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your .env File
1. Open `backend\.env` file
2. Replace the MONGODB_URI line with your connection string
3. **IMPORTANT**: Replace `<password>` with your actual password
4. **IMPORTANT**: Add database name before the `?`

**Example:**
```
MONGODB_URI=mongodb+srv://smartcityadmin:SmartCity2024!@cluster0.abc12.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
```

**Your actual connection string:**
```
MONGODB_URI=mongodb+srv://<your-username>:<your-password>@<your-cluster>.mongodb.net/smart-city-dashboard?retryWrites=true&w=majority
```

Replace:
- `<your-username>` with your username (e.g., smartcityadmin)
- `<your-password>` with your password (e.g., SmartCity2024!)
- `<your-cluster>` with your cluster URL (e.g., cluster0.abc12)

---

## 🧪 Test Your Connection

After updating `.env`, run:

```cmd
cd backend
node test-connection.js
```

You should see:
```
✅ MongoDB Connected Successfully!
📍 Host: cluster0-shard-00-01.xxxxx.mongodb.net
🗄️  Database: smart-city-dashboard
```

---

## 🎯 Once Connected, Run These Commands:

### Terminal 1 - Backend:
```cmd
cd backend
npm run seed
npm run dev
```

Expected output:
```
✅ Database seeded successfully!
✅ MongoDB Connected
🚀 Server is running on port 5000
```

### Terminal 2 - Frontend:
```cmd
cd frontend
npm run dev
```

Expected output:
```
VITE ready in XXX ms
➜  Local:   http://localhost:3000/
```

### Open Browser:
- Go to: http://localhost:3000
- Login with:
  - Email: `admin@smartcity.com`
  - Password: `password123`

---

## 🔧 Troubleshooting

### Error: "querySrv ENOTFOUND"
✅ **Fix**: The cluster URL is wrong
- Make sure you copied the FULL connection string from MongoDB Atlas
- Check that the cluster is active (not paused)
- Verify your internet connection

### Error: "Authentication failed"
✅ **Fix**: Wrong username or password
- Double-check username and password
- Special characters in password? URL-encode them:
  - @ → %40
  - # → %23
  - ! → %21
  - $ → %24

### Error: "IP not whitelisted"
✅ **Fix**: Add your IP to MongoDB Atlas
- Go to MongoDB Atlas → Network Access
- Click "Add IP Address"
- Add `0.0.0.0/0` for development

### Connection is very slow
✅ **Fix**: Choose closer region
- When creating cluster, select region closest to you

---

## 📱 MongoDB Atlas Mobile App

You can also manage your database from your phone:
1. Install "MongoDB Atlas" app from Play Store or App Store
2. Login with your account
3. Monitor database activity

---

## 💾 Alternative: Install MongoDB Locally (Advanced)

If you prefer local installation:

### For Windows:
1. Download: https://www.mongodb.com/try/download/community
2. Run installer → Choose "Complete"
3. Install as Windows Service
4. Start MongoDB:
   ```cmd
   net start MongoDB
   ```
5. Update `.env`:
   ```
   MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard
   ```

### Verify Local MongoDB:
```cmd
mongo --version
```

---

## 📊 What's Next?

Once MongoDB is connected:

1. ✅ Seed the database: `npm run seed`
2. ✅ Start backend: `npm run dev`
3. ✅ Start frontend: `npm run dev` (in new terminal)
4. ✅ Login to dashboard
5. ✅ Explore all features!

---

## 🆘 Still Having Issues?

### Check These:
1. `.env` file exists in backend folder
2. MONGODB_URI has your actual credentials
3. No spaces or quotes around the URI
4. Password special characters are encoded
5. Cluster is not paused in MongoDB Atlas

### Get Your Connection String Again:
1. Go to MongoDB Atlas
2. Click "Connect" on your cluster
3. Choose "Connect your application"
4. Copy connection string
5. Replace `<password>` with actual password
6. Add `/smart-city-dashboard` before the `?`

---

**Need Help?** Common connection string format:
```
mongodb+srv://USERNAME:PASSWORD@CLUSTER-URL/DATABASE-NAME?retryWrites=true&w=majority
```

Example:
```
mongodb+srv://john:Pass123@cluster0.ab12c.mongodb.net/smartcity?retryWrites=true&w=majority
```

---

Made with ❤️ for Smart City Dashboard | Free MongoDB Atlas M0 Tier
