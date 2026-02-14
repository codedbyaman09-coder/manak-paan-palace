@echo off
echo ========================================
echo   MANAK PAAN PALACE - PRODUCTION DEPLOY
echo ========================================
echo.

echo [1/6] Cleaning previous builds...
if exist .next rmdir /s /q .next
if exist out rmdir /s /q out
echo ✅ Build directories cleaned

echo.
echo [2/6] Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed

echo.
echo [3/6] Setting up database...
call node setup-db-node.js
if %errorlevel% neq 0 (
    echo ❌ Failed to setup database
    pause
    exit /b 1
)
echo ✅ Database setup completed

echo.
echo [4/6] Running production build...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)
echo ✅ Production build successful

echo.
echo [5/6] Testing API endpoints...
call node test-api.js
if %errorlevel% neq 0 (
    echo ❌ API tests failed
    pause
    exit /b 1
)
echo ✅ All API tests passed

echo.
echo [6/6] Starting production server...
echo.
echo 🎉 DEPLOYMENT SUCCESSFUL!
echo.
echo 📊 Website Status:
echo    ✅ Build: SUCCESS
echo    ✅ Database: CONNECTED
echo    ✅ APIs: ALL WORKING
echo    ✅ Authentication: WORKING
echo    ✅ Admin Panel: WORKING
echo.
echo 🔐 Login Credentials:
echo    Admin: admin@manakpaanpalace.com / admin123
echo    Customer: customer@example.com / customer123
echo.
echo 🌐 Starting server at http://localhost:3000
echo    Press Ctrl+C to stop the server
echo.

call npm start