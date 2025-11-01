@echo off
echo ========================================
echo MongoDB Local Installation Helper
echo ========================================
echo.
echo This script will help you install MongoDB Community Server locally.
echo.
echo OPTION 1: Download MongoDB Community Server
echo -------------------------------------------
echo 1. Opening MongoDB download page...
start https://www.mongodb.com/try/download/community
echo.
echo 2. Select:
echo    - Version: 8.0.0 (or latest)
echo    - Platform: Windows
echo    - Package: MSI
echo.
echo 3. Click "Download" and run the installer
echo 4. Choose "Complete" installation
echo 5. Install MongoDB as a Service
echo.
echo After installation, come back and press any key...
pause
echo.
echo ========================================
echo Testing MongoDB Installation...
echo ========================================
echo.
mongod --version
if %ERRORLEVEL% EQU 0 (
    echo.
    echo ✅ MongoDB is installed successfully!
    echo.
    echo Starting MongoDB service...
    net start MongoDB
    echo.
    echo ========================================
    echo Updating .env file...
    echo ========================================
    echo.
    cd /d "%~dp0backend"
    powershell -Command "(Get-Content .env) -replace 'MONGODB_URI=.*', 'MONGODB_URI=mongodb://localhost:27017/smart-city-dashboard' | Set-Content .env"
    echo ✅ .env file updated!
    echo.
    echo ========================================
    echo Testing Connection...
    echo ========================================
    node test-connection.js
    echo.
    echo ========================================
    echo Next Steps:
    echo ========================================
    echo 1. Run: npm run seed
    echo 2. Run: npm run dev
    echo 3. Open new terminal and run: cd frontend && npm run dev
    echo 4. Open browser: http://localhost:3000
    echo.
) else (
    echo.
    echo ❌ MongoDB is not installed yet.
    echo    Please complete the installation and run this script again.
    echo.
)
pause
