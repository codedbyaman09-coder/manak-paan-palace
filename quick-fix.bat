@echo off
echo ========================================
echo   MANAK PAAN PALACE - QUICK FIX
echo ========================================
echo.

echo [1/4] Stopping any running processes...
taskkill /f /im node.exe 2>nul
echo ✅ Processes stopped

echo.
echo [2/4] Cleaning build cache...
if exist .next rmdir /s /q .next
if exist node_modules\.cache rmdir /s /q node_modules\.cache
echo ✅ Cache cleaned

echo.
echo [3/4] Rebuilding application...
call npm run build
if %errorlevel% neq 0 (
    echo ❌ Build failed
    pause
    exit /b 1
)
echo ✅ Build successful

echo.
echo [4/4] Starting development server...
echo.
echo 🎉 QUICK FIX COMPLETED!
echo.
echo 🌐 Starting server at http://localhost:3000
echo    Press Ctrl+C to stop the server
echo.

call npm run dev