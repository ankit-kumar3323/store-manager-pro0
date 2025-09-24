# Build APK Instructions

## Prerequisites

1. **Install Node.js** (v18 or later)
   - Download from: https://nodejs.org/

2. **Install Android Studio**
   - Download from: https://developer.android.com/studio
   - During installation, make sure to install:
     - Android SDK
     - Android SDK Platform-Tools
     - Android SDK Build-Tools
     - Android Emulator (optional)

3. **Install Java Development Kit (JDK) 17**
   - Download from: https://adoptium.net/

## Step-by-Step Build Process

### 1. Install Dependencies
```bash
# Navigate to your project directory
cd store-manager-pro

# Install npm dependencies
npm install

# Install Capacitor CLI globally
npm install -g @capacitor/cli
```

### 2. Build the Web App
```bash
# Build the React application
npm run build
```

### 3. Initialize Capacitor Android
```bash
# Add Android platform
npx cap add android

# Sync web assets to Android
npx cap sync android
```

### 4. Generate APK

#### Option A: Using Android Studio (Recommended)
```bash
# Open Android project in Android Studio
npx cap open android
```

In Android Studio:
1. Wait for Gradle sync to complete
2. Go to **Build > Generate Signed Bundle / APK**
3. Choose **APK**
4. Click **Next**
5. Create a new keystore or use existing one:
   - **Key store path**: Create new keystore file
   - **Password**: Choose a strong password
   - **Key alias**: `storemanager`
   - **Key password**: Same as keystore password
   - **Validity**: 25 years
   - Fill in certificate information
6. Click **Next**
7. Choose **release** build variant
8. Check **V1 (Jar Signature)** and **V2 (Full APK Signature)**
9. Click **Finish**

APK will be generated in: `android/app/release/app-release.apk`

#### Option B: Using Command Line
```bash
# Navigate to android directory
cd android

# Build debug APK (for testing)
./gradlew assembleDebug

# Build release APK (for distribution)
./gradlew assembleRelease
```

Debug APK location: `android/app/build/outputs/apk/debug/app-debug.apk`
Release APK location: `android/app/build/outputs/apk/release/app-release-unsigned.apk`

### 5. Install APK on Device

#### Via ADB (Android Debug Bridge)
```bash
# Enable USB debugging on your Android device
# Connect device via USB

# Install APK
adb install app-release.apk
```

#### Via File Transfer
1. Copy APK file to your Android device
2. Open file manager on device
3. Navigate to APK file
4. Tap to install (may need to enable "Install from unknown sources")

## Automated Build Script

Create this script to automate the build process:

### Windows (build.bat)
```batch
@echo off
echo Building Store Manager APK...
call npm run build
call npx cap sync android
cd android
call gradlew assembleRelease
echo Build complete! APK location: android\app\build\outputs\apk\release\
pause
```

### macOS/Linux (build.sh)
```bash
#!/bin/bash
echo "Building Store Manager APK..."
npm run build
npx cap sync android
cd android
./gradlew assembleRelease
echo "Build complete! APK location: android/app/build/outputs/apk/release/"
```

## File Sizes
- **Debug APK**: ~8-12 MB
- **Release APK**: ~6-10 MB (optimized)

## Features in Native App
✅ **Offline Storage**: Full local data persistence
✅ **Native Camera**: Direct camera access for barcode scanning
✅ **Install on Device**: No browser required
✅ **Background App**: Runs like any native app
✅ **Status Bar Integration**: Native Android status bar
✅ **Hardware Back Button**: Native Android navigation
✅ **App Icons**: Custom launcher icons
✅ **Splash Screen**: Native loading screen

## Troubleshooting

### Common Issues

1. **Gradle Build Failed**
   - Ensure Android SDK is properly installed
   - Check Java version (should be JDK 17)
   - Run `./gradlew clean` and try again

2. **Capacitor Sync Issues**
   - Delete `android` folder and run `npx cap add android` again
   - Clear npm cache: `npm cache clean --force`

3. **APK Won't Install**
   - Enable "Install from unknown sources" in Android settings
   - Check minimum Android version (API level 24+)

### Environment Variables
Set these if build fails:
```bash
# Add to your shell profile (.bashrc, .zshrc, etc.)
export ANDROID_HOME=$HOME/Library/Android/sdk  # macOS
export ANDROID_HOME=%LOCALAPPDATA%\Android\sdk  # Windows
export PATH=$PATH:$ANDROID_HOME/tools
export PATH=$PATH:$ANDROID_HOME/tools/bin
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## Testing
1. Install APK on Android device
2. Test barcode scanning with camera
3. Verify offline functionality by turning off internet
4. Test all app features

## Distribution
- **Direct Install**: Share APK file directly
- **Play Store**: Requires Google Play Console account and app review
- **Enterprise**: Deploy via MDM or company app stores

The generated APK will be a fully functional native Android app with all the store management features working offline!