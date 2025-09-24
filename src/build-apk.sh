#!/bin/bash

# Store Manager APK Builder for macOS/Linux

echo "========================================"
echo "     STORE MANAGER APK BUILDER"
echo "========================================"
echo

echo "[1/5] Installing dependencies..."
npm install
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to install dependencies"
    exit 1
fi

echo
echo "[2/5] Building React application..."
npm run build
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to build React app"
    exit 1
fi

echo
echo "[3/5] Adding Android platform..."
npx cap add android 2>/dev/null || echo "Android platform already exists, syncing..."

echo
echo "[4/5] Syncing to Android..."
npx cap sync android
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to sync to Android"
    exit 1
fi

echo
echo "[5/5] Building APK..."
cd android
./gradlew assembleDebug
if [ $? -ne 0 ]; then
    echo "ERROR: Failed to build APK"
    exit 1
fi

echo
echo "========================================"
echo "          BUILD SUCCESSFUL!"
echo "========================================"
echo
echo "APK Location: android/app/build/outputs/apk/debug/app-debug.apk"
echo
echo "You can now:"
echo "1. Install the APK on your Android device"
echo "2. Share the APK file with others"
echo "3. Upload to app stores"
echo
echo "Opening APK folder..."
if command -v open &> /dev/null; then
    open app/build/outputs/apk/debug/
elif command -v xdg-open &> /dev/null; then
    xdg-open app/build/outputs/apk/debug/
fi