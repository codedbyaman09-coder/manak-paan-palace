@echo off
REM Color support for Windows
setlocal enabledelayedexpansion

echo.
echo 🚀 Starting Manak Paan Palace Setup...
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Node.js is not installed. Please install Node.js 18+
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js found: %NODE_VERSION%

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% NEQ 0 (
    echo ❌ npm is not installed.
    exit /b 1
)

for /f "tokens=*" %%i in ('npm -v') do set NPM_VERSION=%%i
echo ✅ npm found: %NPM_VERSION%
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %ERRORLEVEL% NEQ 0 (
    echo ❌ Failed to install dependencies
    exit /b 1
)
echo ✅ Dependencies installed successfully
echo.

REM Check environment setup
if not exist .env.local (
    echo ⚠️  .env.local not found. Creating from .env.example...
    copy .env.example .env.local
    echo ✅ .env.local created. Please edit it with your configuration.
    echo.
)

REM Run verification script
echo 🔍 Verifying project setup...
echo.
node verify-setup.js

echo ✨ Setup complete! Start the development server with:
echo npm run dev
echo.

pause
