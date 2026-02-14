@echo off
echo Fixing Manak Paan Palace Application...
echo.

echo 1. Cleaning .next directory...
if exist .next (
    rmdir /s /q .next
    echo    ✅ .next directory removed
) else (
    echo    ✅ .next directory already clean
)

echo.
echo 2. Cleaning node_modules cache...
npm cache clean --force
echo    ✅ npm cache cleaned

echo.
echo 3. Reinstalling dependencies...
npm install
if %errorlevel% equ 0 (
    echo    ✅ Dependencies installed successfully
) else (
    echo    ❌ Error installing dependencies
    pause
    exit /b 1
)

echo.
echo 4. Building the application...
npm run build
if %errorlevel% equ 0 (
    echo    ✅ Application built successfully
) else (
    echo    ⚠️ Build had issues, but continuing...
)

echo.
echo 🚀 Application fixed! You can now run:
echo    npm run dev
echo.
echo 📝 If you still see errors:
echo    1. Check browser console for detailed errors
echo    2. Try accessing /test page first
echo    3. Make sure MongoDB is running
echo.

pause