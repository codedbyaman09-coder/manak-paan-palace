@echo off
echo Setting up MongoDB database for Manak Paan Palace...
echo.

REM Check if MongoDB is running
echo Checking MongoDB connection...
mongosh --eval "db.runCommand('ping')" --quiet
if %errorlevel% neq 0 (
    echo Error: MongoDB is not running or not accessible.
    echo Please start MongoDB service first.
    pause
    exit /b 1
)

echo MongoDB is running. Setting up database...
echo.

REM Run the database setup script
mongosh --file setup-database.js

if %errorlevel% equ 0 (
    echo.
    echo ✅ Database setup completed successfully!
    echo.
    echo Database: manak-paan-palace
    echo Admin Login: admin@manakpaanpalace.com / admin123
    echo Customer Login: customer@example.com / customer123
    echo.
) else (
    echo.
    echo ❌ Database setup failed!
    echo Please check the error messages above.
    echo.
)

pause