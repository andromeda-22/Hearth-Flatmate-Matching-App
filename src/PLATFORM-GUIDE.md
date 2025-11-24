# 🖥️ Platform Guide for Running Hearth

## Can I Run This on My Computer?

### ✅ For Xcode iOS Simulator

**You NEED:**
- macOS (Mac computer)
- Xcode (only available on macOS)

**This will NOT work on:**
- ❌ Windows
- ❌ Linux

**Why?** Xcode and iOS Simulator are Apple-exclusive tools that only run on macOS.

---

## Alternative Testing Options

### Option 1: Web Browser (Works Everywhere) ✅

Your Hearth app works as a PWA in any browser:

```bash
npm install
npm run dev
```

Then open: `http://localhost:5173`

**Works on:**
- ✅ macOS
- ✅ Windows
- ✅ Linux
- ✅ Any device with a web browser

**Test mobile view:**
- Chrome DevTools (F12) > Toggle Device Toolbar
- Responsive mode in any browser
- Actual phone browser

### Option 2: Real iOS Device (iPhone/iPad) ✅

If you have a Mac + real iPhone:

1. Follow Xcode setup
2. Connect iPhone via USB
3. Select your device in Xcode
4. Run on real device

**Benefits:**
- Test on actual hardware
- Test camera, sensors, etc.
- Most realistic testing

### Option 3: Android Testing (Works on Windows/Mac/Linux) ✅

If you want native mobile but don't have Mac:

```bash
npm install
npm run build
npx cap add android
npx cap open android
```

**Requirements:**
- Android Studio (free, works on all OS)
- Java JDK

**Runs on:**
- ✅ Windows
- ✅ macOS
- ✅ Linux

### Option 4: Cloud-Based iOS Testing 💰

Use cloud services to test iOS without a Mac:

**Paid Services:**
- [BrowserStack](https://www.browserstack.com/) - Remote iOS devices
- [Sauce Labs](https://saucelabs.com/) - Cloud testing
- [AWS Device Farm](https://aws.amazon.com/device-farm/) - Real devices in cloud

**Free Trials Available** - Usually 14-30 days

---

## Recommended Testing Strategy

### If you have macOS:
1. ✅ Use Xcode Simulator (this guide)
2. ✅ Test in Safari browser too
3. ✅ Test on real iPhone if available

### If you have Windows/Linux:
1. ✅ Test in web browser with mobile view
2. ✅ Use Android Studio for native testing
3. ✅ Ask friend with Mac to test iOS
4. ✅ Use cloud service for iOS testing

### For best results:
- Test web version first (fastest iteration)
- Test native when ready to ship
- Test on real devices before launch

---

## What This Repository Supports

### ✅ Currently Configured For:
- **Web/PWA**: Works on all platforms
- **iOS/Xcode**: macOS only (this guide)

### 🔧 Can Be Added:
- **Android**: Works on all platforms
  ```bash
  npx cap add android
  ```

- **Desktop**: Can use Electron
  ```bash
  npm install electron
  ```

---

## Platform-Specific Features

### What Works Everywhere:
- ✅ All UI/UX
- ✅ Supabase backend
- ✅ User authentication
- ✅ Matching algorithm
- ✅ Messaging
- ✅ Profile management

### What Needs Native (iOS/Android):
- 📱 Push notifications
- 📷 Camera access
- 📍 GPS/Location services
- 📳 Haptic feedback
- 🔒 Biometric auth (Face ID, Touch ID)

---

## Quick Decision Guide

**"I just want to test the app"**
→ Use web browser on any computer

**"I want to see it on iPhone simulator"**
→ Need macOS + Xcode (this guide)

**"I want to test on Android"**
→ Use Android Studio (any OS)

**"I want to deploy to real users"**
→ Need both iOS (Mac) and Android (any OS) setups

**"I don't have a Mac but need iOS testing"**
→ Use cloud testing service or find a Mac user

---

## System Requirements

### For This Guide (Xcode iOS):
- macOS 13.0 or later
- Xcode 15.0 or later
- 20GB free disk space
- 8GB RAM minimum (16GB recommended)

### For Web Development (Any OS):
- Node.js 18+
- 2GB free disk space
- 4GB RAM minimum
- Any modern browser

### For Android (Any OS):
- Android Studio
- Java JDK 11+
- 10GB free disk space
- 8GB RAM minimum

---

## Cost Breakdown

### Free Options:
- ✅ Web browser testing
- ✅ Xcode (if you have Mac)
- ✅ Android Studio
- ✅ iOS Simulator (with Mac)

### Paid Requirements:
- 💰 Mac computer (if you don't have one)
  - MacBook Air: ~$1000
  - Mac Mini: ~$600
  - Used Mac: ~$300-500

- 💰 Apple Developer account (for App Store)
  - $99/year (not needed for simulator)

- 💰 Cloud testing services
  - $30-100/month

---

## FAQ

**Q: Can I use a virtual machine?**
A: Running macOS in a VM (hackintosh) violates Apple's license and is unreliable.

**Q: Can I borrow a Mac?**
A: Yes! You can set up everything in an hour, test, then return it.

**Q: Is the web version good enough?**
A: For prototyping and testing, absolutely! It has all features.

**Q: Will this work on M1/M2/M3 Macs?**
A: Yes! Actually runs faster on Apple Silicon.

**Q: Can I test iOS without Xcode?**
A: On Mac, you can test in Safari. For simulator, you need Xcode.

---

## Summary

| Platform | Hearth Works? | Xcode Access? | This Guide? |
|----------|---------------|---------------|-------------|
| macOS    | ✅ Yes        | ✅ Yes        | ✅ Yes      |
| Windows  | ✅ Web only   | ❌ No         | ❌ No       |
| Linux    | ✅ Web only   | ❌ No         | ❌ No       |
| iPhone   | ✅ Safari     | N/A           | 📱 Deploy  |
| Android  | ✅ All        | N/A           | 🤖 Add cap |

---

✅ Bottom line: To follow this Xcode guide, you need a Mac. But Hearth works great on all platforms via web browser!
