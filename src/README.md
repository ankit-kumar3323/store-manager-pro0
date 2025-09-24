# Store Manager Pro - Mobile Inventory Management App

A complete mobile store management system for tracking merchandise and managing inventory with barcode scanning, offline functionality, and real-time location tracking.

![Store Manager Pro](https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800&h=400&fit=crop)

## 📱 Features

### Core Functionality
- **🔍 Product Search**: Search by name, SKU, or barcode
- **📊 Inventory Management**: Real-time stock tracking and updates
- **📍 Location Tracking**: Precise floor, section, and subsection mapping
- **📱 Barcode Scanning**: Native camera integration for instant product lookup
- **🔄 Offline Support**: Full functionality without internet connection
- **📦 Section Management**: Track capacity and availability across store sections

### Mobile-First Design
- **📲 Installable App**: Generate APK for direct Android installation
- **🎯 Touch-Optimized**: Designed specifically for mobile devices
- **⚡ Fast Performance**: Optimized for retail environment usage
- **🔒 Secure Storage**: Local data encryption and secure access

### Advanced Features
- **📊 Real-Time Analytics**: Track inventory levels and section utilization
- **🔄 Auto-Sync**: Seamless data synchronization when online
- **🏪 Multi-Floor Support**: Navigate complex store layouts
- **📈 Capacity Management**: Monitor and optimize section space usage

## 🚀 Quick Start

### Option 1: Build APK (Recommended for Direct Installation)

**For Windows:**
```bash
# Double-click to run
build-apk.bat
```

**For macOS/Linux:**
```bash
# Make executable and run
chmod +x build-apk.sh
./build-apk.sh
```

**Manual Build:**
```bash
# Install dependencies
npm install

# Build the app
npm run build

# Add Android platform
npx cap add android

# Generate APK
npx cap sync android
cd android
./gradlew assembleDebug
```

APK will be created at: `android/app/build/outputs/apk/debug/app-debug.apk`

### Option 2: Web App (Instant Access)
```bash
# Start development server
npm install
npm run dev

# Open in browser and install as PWA
# Supports offline functionality
```

## 📲 Installation

### Android APK Installation
1. **Build APK** using instructions above
2. **Transfer APK** to your Android device
3. **Enable Unknown Sources** in Android settings
4. **Install APK** by tapping the file
5. **Launch** Store Manager Pro from app drawer

### PWA Installation (All Platforms)
1. **Deploy** to web hosting (Vercel, Netlify, etc.)
2. **Visit** the website on mobile device
3. **Install** when prompted by browser
4. **Use** like a native app with offline support

## 🛠️ Technical Stack

- **Frontend**: React 18 + TypeScript
- **Mobile**: Capacitor 6 (Native Android)
- **UI**: Tailwind CSS 4 + shadcn/ui
- **Storage**: LocalStorage + Capacitor Storage
- **Camera**: Capacitor Camera API
- **Build**: Vite + ESBuild
- **PWA**: Service Worker + Web Manifest

## 📋 Prerequisites

### For APK Building
- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Android Studio** ([Download](https://developer.android.com/studio))
- **JDK 17** ([Download](https://adoptium.net/))

### For Web Development
- **Node.js** 18+ only

## 🎯 Usage Guide

### Adding Products
1. Tap **"Add New Product"**
2. Fill in product details
3. **Scan barcode** or enter manually
4. Select **location** (floor/section/subsection)
5. Set **stock levels** and capacity

### Scanning Barcodes
1. Tap **"Quick Scanner"** 
2. **Grant camera permissions**
3. **Point camera** at barcode
4. **View product details** and location instantly

### Managing Inventory
1. **Search** for product
2. Tap **"Manage Inventory"**
3. **Update stock levels**
4. **Move products** between sections
5. **Track changes** automatically

### Offline Usage
- All data **cached locally**
- **Full functionality** without internet
- **Automatic sync** when back online
- **Pending changes** tracked and applied

## 📁 Project Structure

```
store-manager-pro/
├── 📱 Native App Files
│   ├── capacitor.config.ts        # Capacitor configuration
│   ├── build-apk.bat             # Windows APK builder
│   └── build-apk.sh              # macOS/Linux APK builder
├── 🌐 Web App Files
│   ├── public/                   # PWA assets
│   ├── src/main.tsx             # App entry point
│   └── index.html               # HTML template
├── ⚛️ React Components
│   ├── components/               # UI components
│   ├── App.tsx                  # Main app component
│   └── styles/globals.css       # Global styles
└── 📚 Documentation
    ├── README.md                # This file
    ├── BUILD_APK_INSTRUCTIONS.md # Detailed build guide
    └── PWA_DEPLOYMENT_GUIDE.md  # PWA deployment guide
```

## 🔧 Configuration

### App Settings
Edit `capacitor.config.ts`:
```typescript
const config: CapacitorConfig = {
  appId: 'com.storemanager.app',      // Your app ID
  appName: 'Store Manager Pro',        // App display name
  webDir: 'dist',                     // Build output directory
};
```

### Environment Variables
```bash
# Android SDK path
export ANDROID_HOME=/path/to/android/sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

## 📊 Features Overview

| Feature | Web App | Native App |
|---------|---------|------------|
| Product Search | ✅ | ✅ |
| Inventory Management | ✅ | ✅ |
| Offline Storage | ✅ | ✅ |
| Barcode Scanning | 🌐 Browser | 📱 Native Camera |
| App Installation | 📲 PWA | 📱 APK |
| Push Notifications | ❌ | ✅ |
| Background Sync | 🔄 Limited | ✅ Full |

## 🚀 Deployment Options

### 1. Native Android App (APK)
- **Build**: Use provided build scripts
- **Distribute**: Share APK file directly
- **Benefits**: Full native features, offline first

### 2. Progressive Web App
- **Deploy**: Vercel, Netlify, or any web host
- **Install**: Browser install prompts
- **Benefits**: Cross-platform, instant updates

### 3. App Stores
- **Google Play**: Upload APK bundle
- **Enterprise**: MDM deployment
- **Benefits**: Official distribution, automatic updates

## 🔒 Security & Privacy

- **Local Storage**: All data stored on device
- **No Cloud**: No external data transmission
- **Secure**: Local encryption for sensitive data
- **Private**: No tracking or analytics

## 🆘 Troubleshooting

### APK Build Issues
```bash
# Clean and rebuild
./gradlew clean
npm cache clean --force
npm install
npm run build
npx cap sync android
```

### Camera Not Working
- Ensure **camera permissions** granted
- Check **Android version** (API 24+)
- Verify **app installation** from trusted source

### Offline Issues
- Check **storage permissions**
- Clear **app cache** if corrupted
- Reinstall app if persistent issues

## 🤝 Contributing

1. **Fork** the repository
2. **Create** feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** changes (`git commit -m 'Add amazing feature'`)
4. **Push** to branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/your-repo/store-manager/issues)
- **Documentation**: Check the `/docs` folder
- **Email**: support@storemanager.app

---

**Store Manager Pro** - Streamlining inventory management for modern retail environments. 📦📱