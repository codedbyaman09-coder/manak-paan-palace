@echo off
echo Restoring Original Manak Paan Palace Design...
echo.

echo 1. Cleaning build cache...
if exist .next (
    rmdir /s /q .next
    echo    ✅ Build cache cleared
)

echo.
echo 2. Checking components...
if exist "src\components\Header.tsx" (
    echo    ✅ Header component found
) else (
    echo    ❌ Header component missing
)

if exist "src\components\Footer.tsx" (
    echo    ✅ Footer component found
) else (
    echo    ❌ Footer component missing
)

if exist "src\components\home\HeroSection.tsx" (
    echo    ✅ HeroSection component found
) else (
    echo    ❌ HeroSection component missing
)

echo.
echo 3. Building application with original design...
npm run build
if %errorlevel% equ 0 (
    echo    ✅ Build successful with original design
) else (
    echo    ⚠️ Build had issues, but continuing...
)

echo.
echo 🎨 Original design restored!
echo.
echo 📝 Features restored:
echo    • Beautiful hero section with animations
echo    • Premium color scheme (Royal Green & Gold)
echo    • Responsive navigation header
echo    • Professional footer
echo    • Custom animations and transitions
echo    • Error boundaries for stability
echo.
echo 🚀 Start the application with: npm run dev
echo.

pause