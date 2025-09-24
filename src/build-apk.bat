@echo off
title Store Manager APK Builder

echo ========================================
echo      STORE MANAGER APK BUILDER
echo ========================================
echo.

echo [1/5] Installing dependencies...
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

echo.
echo [2/5] Building React application...
call npm run build
if errorlevel 1 (
    echo ERROR: Failed to build React app
    pause
    exit /b 1
)

echo.
echo [3/5] Adding Android platform...
call npx cap add android
if errorlevel 1 (
    echo Android platform already exists, syncing...
)

echo.
echo [4/5] Syncing to Android...
call npx cap sync android
if errorlevel 1 (
    echo ERROR: Failed to sync to Android
    pause
    exit /b 1
)

echo.
echo [5/5] Building APK...
cd android
call gradlew assembleDebug
if errorlevel 1 (
    echo ERROR: Failed to build APK
    pause
    exit /b 1
)

echo.
echo ========================================
echo           BUILD SUCCESSFUL!
echo ========================================
echo.
echo APK Location: android\app\build\outputs\apk\debug\app-debug.apk
echo.
echo You can now:
echo 1. Install the APK on your Android device
echo 2. Share the APK file with others
echo 3. Upload to app stores
echo.
echo Opening APK folder...
start explorer "app\build\outputs\apk\debug\"

pause