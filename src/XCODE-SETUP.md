# 🚀 Xcode iOS Simulator Setup Guide

This guide will help you run your Hearth app in Xcode's iOS Simulator.

## Prerequisites

Before starting, make sure you have:
- ✅ macOS (Xcode only works on Mac)
- ✅ [Xcode](https://apps.apple.com/us/app/xcode/id497799835) installed from App Store
- ✅ [Node.js](https://nodejs.org/) (v18 or higher)
- ✅ [CocoaPods](https://cocoapods.org/) - Install with: `sudo gem install cocoapods`

## 📋 Step-by-Step Setup

### 1️⃣ Install Dependencies

Open Terminal in your project folder and run:

```bash
npm install
```

This installs all React dependencies plus Capacitor packages.

### 2️⃣ Build Your React App

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder.

### 3️⃣ Initialize iOS Platform

```bash
npx cap add ios
```

This creates an `ios/` folder with a complete Xcode project. You only need to do this once.

### 4️⃣ Sync Web Assets to iOS

```bash
npx cap sync ios
```

This copies your built React app into the iOS project.

### 5️⃣ Open in Xcode

```bash
npx cap open ios
```

This automatically opens Xcode with your iOS project.

## 🎯 Running in iOS Simulator

Once Xcode opens:

1. **Select a Simulator**
   - At the top of Xcode, click the device dropdown
   - Choose any iPhone simulator (e.g., "iPhone 15 Pro")
   
2. **Run the App**
   - Click the ▶️ Play button (or press Cmd+R)
   - Xcode will build and launch the simulator
   - Your Hearth app will open in the simulator!

## 🔄 Development Workflow

### Making Changes to Your App

After editing React code:

```bash
# Method 1: Full rebuild (safest)
npm run ios:run

# Method 2: Individual steps
npm run build          # Build React app
npx cap sync ios       # Copy to iOS
npx cap open ios       # Open Xcode
# Then click ▶️ in Xcode
```

### Quick Command Reference

```bash
# One-time setup
npm install
npx cap add ios

# Every time you make changes
npm run build
npx cap sync ios
npx cap open ios

# Or use the shortcut
npm run ios:run
```

## 🔧 Development with Live Reload (Optional)

For faster development, you can use your dev server:

1. **Update capacitor.config.ts**

```typescript
server: {
  url: 'http://YOUR_LOCAL_IP:5173',  // e.g., 'http://192.168.1.100:5173'
  cleartext: true
}
```

2. **Find Your Local IP**

```bash
# macOS
ipconfig getifaddr en0

# Or check System Preferences > Network
```

3. **Start Dev Server**

```bash
npm run dev
```

4. **Sync and Open**

```bash
npx cap sync ios
npx cap open ios
```

Now the simulator will load from your dev server and auto-refresh on changes!

## 📱 Testing Features

### What Works in Simulator:
- ✅ All UI/UX
- ✅ Touch interactions
- ✅ Gestures (swipe, pinch, etc.)
- ✅ Different screen sizes
- ✅ Landscape/portrait rotation
- ✅ Supabase backend
- ✅ Network requests
- ✅ Local storage
- ✅ Keyboard

### What Doesn't Work in Simulator:
- ❌ Camera (use real device)
- ❌ Push notifications (use real device)
- ❌ Some sensors

## 🐛 Troubleshooting

### Issue: "No such module" errors in Xcode

```bash
cd ios/App
pod install
cd ../..
```

### Issue: Build fails in Xcode

1. In Xcode, go to Product > Clean Build Folder (Shift+Cmd+K)
2. Close Xcode
3. Run:
```bash
npm run build
npx cap sync ios
npx cap open ios
```

### Issue: White screen in simulator

1. Check Console in Xcode (View > Debug Area > Activate Console)
2. Look for JavaScript errors
3. Make sure you ran `npm run build` before `npx cap sync`

### Issue: Changes not appearing

```bash
# Force a clean sync
rm -rf ios/App/App/public
npm run build
npx cap sync ios
```

Then rebuild in Xcode (Cmd+B)

### Issue: Simulator not showing up in Xcode

1. Open Xcode
2. Go to Xcode > Settings > Platforms
3. Download iOS simulator if needed

## 📂 Project Structure

```
your-project/
├── src/                    # React source code
├── components/             # React components
├── styles/                 # CSS files
├── public/                 # Static assets
├── dist/                   # Built React app (created by npm run build)
├── ios/                    # iOS native project (created by cap add ios)
│   └── App/
│       ├── App/
│       │   ├── public/     # Your React app lives here
│       │   └── App.xcodeproj/
│       └── Podfile
├── capacitor.config.ts     # Capacitor configuration
└── package.json
```

## 🎨 iOS-Specific Features

Your app is already configured with:
- ✅ Terracotta status bar (#D96F4E)
- ✅ Splash screen with Hearth branding
- ✅ Proper safe area handling (notch, Dynamic Island)
- ✅ iOS-optimized scrolling
- ✅ Haptic feedback support

## 📱 Testing Different Devices

In Xcode, test on various simulators:
- iPhone SE (small screen)
- iPhone 15 Pro (standard)
- iPhone 15 Pro Max (large screen)
- iPad (tablet layout)

## 🚢 Next Steps

After testing in simulator:

1. **Test on Real Device**
   - Connect iPhone via USB
   - Select your device in Xcode
   - May need Apple Developer account for code signing

2. **App Store Preparation**
   - Update app icons in `ios/App/App/Assets.xcassets`
   - Update app name/bundle ID in Xcode
   - Configure app signing

3. **Add Native Features**
   ```bash
   npm install @capacitor/camera
   npm install @capacitor/geolocation
   ```

## 💡 Tips

1. **Keep Simulator Open**: The simulator can stay open between builds. Just click ▶️ in Xcode to reinstall.

2. **Simulator Shortcuts**:
   - Cmd+1, Cmd+2, Cmd+3: Change simulator scale
   - Cmd+Left/Right: Rotate device
   - Cmd+Shift+H: Home button
   - Cmd+K: Toggle keyboard

3. **Debugging**:
   - Safari > Develop > Simulator > [Your App] to use Safari DevTools
   - Xcode console shows native iOS logs
   - Console.log appears in both places

## 📞 Common Commands Cheat Sheet

```bash
# First time setup
npm install && npx cap add ios

# Standard workflow
npm run build && npx cap sync ios && npx cap open ios

# Update native dependencies
cd ios/App && pod install && cd ../..

# Clean everything and start fresh
rm -rf ios
rm -rf node_modules
npm install
npm run build
npx cap add ios
npx cap open ios
```

## ✅ You're Ready!

Your Hearth app is now set up to run in Xcode's iOS Simulator. The app will look and feel like a native iOS app while using your existing React code.

Happy testing! 🎉
