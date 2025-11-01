@echo off
color 0A
title Smart City Dashboard - Quick Setup
cls

echo ╔═══════════════════════════════════════════════════════════╗
echo ║                                                           ║
echo ║     🏙️  SMART CITY DASHBOARD - QUICK SETUP            ║
echo ║                                                           ║
echo ╚═══════════════════════════════════════════════════════════╝
echo.
echo ✅ CODE FIXES APPLIED:
echo    - Fixed CityZone model error
echo    - Removed deprecated MongoDB options
echo    - Created test scripts
echo.
echo ❌ REMAINING: MongoDB Not Connected
echo.
echo ═══════════════════════════════════════════════════════════
echo   CHOOSE YOUR MONGODB SETUP METHOD:
echo ═══════════════════════════════════════════════════════════
echo.
echo   [1] MongoDB Atlas (Cloud - FREE)
echo       ↳ Fastest! No installation needed
echo       ↳ Takes 5 minutes
echo       ↳ Opens setup guide
echo.
echo   [2] Install MongoDB Locally
echo       ↳ Downloads MongoDB installer
echo       ↳ Runs on your computer
echo       ↳ Automated setup script
echo.
echo   [3] Test MongoDB Connection
echo       ↳ Check if MongoDB is already set up
echo       ↳ Verify connection works
echo.
echo   [4] View All Documentation
echo       ↳ Open all setup guides
echo       ↳ Detailed instructions
echo.
echo   [5] Start Application (if MongoDB ready)
echo       ↳ Seed database
echo       ↳ Start backend
echo       ↳ Start frontend
echo.
echo   [0] Exit
echo.
echo ═══════════════════════════════════════════════════════════
echo.
set /p choice="Enter your choice (0-5): "

if "%choice%"=="1" goto atlas
if "%choice%"=="2" goto local
if "%choice%"=="3" goto test
if "%choice%"=="4" goto docs
if "%choice%"=="5" goto start
if "%choice%"=="0" goto end
goto menu

:atlas
cls
echo ═══════════════════════════════════════════════════════════
echo   MONGODB ATLAS CLOUD SETUP
echo ═══════════════════════════════════════════════════════════
echo.
echo 📌 Opening MongoDB Atlas signup page...
start https://www.mongodb.com/cloud/atlas/register
echo.
echo 📌 Opening visual setup guide...
start MongoDB-Setup-Guide.html
echo.
echo 📌 Opening text guide...
start ALL_FIXES_APPLIED.md
echo.
echo ✅ Follow these steps:
echo.
echo    1. Sign up at MongoDB Atlas (FREE)
echo    2. Create FREE M0 cluster
echo    3. Create database user
echo    4. Whitelist IP: 0.0.0.0/0
echo    5. Get connection string
echo    6. Update backend\.env file
echo    7. Come back and choose option [3] to test
echo.
pause
goto menu

:local
cls
echo ═══════════════════════════════════════════════════════════
echo   INSTALL MONGODB LOCALLY
echo ═══════════════════════════════════════════════════════════
echo.
echo 📌 Opening MongoDB download page...
start https://www.mongodb.com/try/download/community
echo.
echo 📋 Installation Steps:
echo.
echo    1. Download MongoDB Community Server
echo    2. Run the .msi installer
echo    3. Choose "Complete" installation
echo    4. Check "Install MongoDB as a Service"
echo    5. Keep default settings
echo    6. Wait for installation to complete
echo.
echo Press any key after installation completes...
pause >nul
echo.
echo ═══════════════════════════════════════════════════════════
echo Testing MongoDB installation...
echo ═══════════════════════════════════════════════════════════
echo.
mongod --version
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ MongoDB installed successfully!
    echo.
    echo Starting MongoDB service...
    net start MongoDB
    if %ERRORLEVEL% EQU 0 (
        echo ✅ MongoDB service started!
    ) else (
        echo ⚠️  Service might already be running
    )
    echo.
    echo Updating .env file...
    cd /d "%~dp0backend"
    powershell -Command "(Get-Content .env) -replace 'MONGODB_URI=.*', 'MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard' | Set-Content .env"
    echo ✅ Configuration updated!
    echo.
    echo Testing connection...
    node test-connection.js
    echo.
) else (
    echo ❌ MongoDB not detected. Please complete installation first.
)
pause
goto menu

:test
cls
echo ═══════════════════════════════════════════════════════════
echo   TEST MONGODB CONNECTION
echo ═══════════════════════════════════════════════════════════
echo.
cd /d "%~dp0backend"
node test-connection.js
echo.
if %ERRORLEVEL% EQU 0 (
    echo ═══════════════════════════════════════════════════════════
    echo ✅ CONNECTION SUCCESSFUL!
    echo ═══════════════════════════════════════════════════════════
    echo.
    echo Your MongoDB is properly configured!
    echo.
    echo Next steps:
    echo    1. Choose option [5] to start the application
    echo    2. Or manually run:
    echo       - npm run seed  ^(in backend folder^)
    echo       - npm run dev   ^(in backend folder^)
    echo       - npm run dev   ^(in frontend folder, new terminal^)
    echo.
) else (
    echo ═══════════════════════════════════════════════════════════
    echo ❌ CONNECTION FAILED
    echo ═══════════════════════════════════════════════════════════
    echo.
    echo Please set up MongoDB first:
    echo    - Option [1] for MongoDB Atlas ^(Cloud^)
    echo    - Option [2] to Install Locally
    echo.
    echo Check your backend\.env file has correct MONGODB_URI
    echo.
)
pause
goto menu

:docs
cls
echo ═══════════════════════════════════════════════════════════
echo   OPENING DOCUMENTATION
echo ═══════════════════════════════════════════════════════════
echo.
echo 📖 Opening all setup guides...
echo.
start ALL_FIXES_APPLIED.md
start MONGODB_SETUP.md
start QUICK_FIX.md
start MongoDB-Setup-Guide.html
start README.md
echo.
echo ✅ All documentation opened!
echo.
pause
goto menu

:start
cls
echo ═══════════════════════════════════════════════════════════
echo   STARTING SMART CITY DASHBOARD
echo ═══════════════════════════════════════════════════════════
echo.
echo ⏳ Testing MongoDB connection first...
cd /d "%~dp0backend"
node test-connection.js
if %ERRORLEVEL% NEQ 0 (
    echo.
    echo ❌ MongoDB not connected!
    echo    Please set up MongoDB first ^(Option 1 or 2^)
    echo.
    pause
    goto menu
)
echo.
echo ✅ MongoDB connected!
echo.
echo ═══════════════════════════════════════════════════════════
echo Step 1: Seeding Database
echo ═══════════════════════════════════════════════════════════
echo.
call npm run seed
echo.
echo ═══════════════════════════════════════════════════════════
echo Step 2: Starting Backend Server
echo ═══════════════════════════════════════════════════════════
echo.
echo Backend will start in a new window...
start "Smart City Backend" cmd /k "cd /d "%~dp0backend" && npm run dev"
timeout /t 3 >nul
echo.
echo ═══════════════════════════════════════════════════════════
echo Step 3: Starting Frontend Server
echo ═══════════════════════════════════════════════════════════
echo.
echo Frontend will start in a new window...
start "Smart City Frontend" cmd /k "cd /d "%~dp0frontend" && npm run dev"
timeout /t 3 >nul
echo.
echo ═══════════════════════════════════════════════════════════
echo ✅ APPLICATION STARTED!
echo ═══════════════════════════════════════════════════════════
echo.
echo 🌐 Opening browser...
timeout /t 5 >nul
start http://localhost:3000
echo.
echo 📌 Login Credentials:
echo    Email:    admin@smartcity.com
echo    Password: password123
echo.
echo 💡 Two terminal windows opened:
echo    - Backend Server  ^(Port 5000^)
echo    - Frontend Server ^(Port 3000^)
echo.
echo To stop servers: Close the terminal windows or press Ctrl+C
echo.
pause
goto end

:menu
cls
goto start

:end
cls
echo.
echo Thank you for using Smart City Dashboard! 🏙️
echo.
timeout /t 2 >nul
exit
