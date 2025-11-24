# ✅ Xcode Setup Checklist

Follow this checklist to get your Hearth app running in Xcode iOS Simulator.

## Prerequisites

- [ ] I have a Mac computer
- [ ] Xcode is installed (from App Store)
- [ ] Node.js is installed (check: `node --version`)
- [ ] CocoaPods is installed (run: `sudo gem install cocoapods`)

## First Time Setup

### Step 1: Install Node Dependencies
```bash
npm install
```
- [ ] Command completed without errors
- [ ] `node_modules/` folder created

### Step 2: Build React App
```bash
npm run build
```
- [ ] Command completed without errors
- [ ] `dist/` folder created with files

### Step 3: Add iOS Platform
```bash
npx cap add ios
```
- [ ] Command completed without errors
- [ ] `ios/` folder created
- [ ] `ios/App/App.xcodeproj` exists

### Step 4: Install CocoaPods Dependencies
```bash
cd ios/App
pod install
cd ../..
```
- [ ] Pods installed successfully
- [ ] `ios/App/Pods/` folder created

### Step 5: Open in Xcode
```bash
npx cap open ios
```
- [ ] Xcode opened automatically
- [ ] Project loaded without errors

### Step 6: Select Simulator
In Xcode toolbar (top):
- [ ] Clicked on device dropdown
- [ ] Selected an iPhone simulator (e.g., iPhone 15 Pro)

### Step 7: Run App
- [ ] Clicked ▶️ Play button (or pressed Cmd+R)
- [ ] Build completed successfully
- [ ] Simulator launched
- [ ] Hearth app appeared in simulator
- [ ] App loads and shows landing page

## 🎉 Success!

If all checkboxes are checked, your app is running!

## Troubleshooting

### If build fails:
1. [ ] Clean build folder: Product > Clean Build Folder in Xcode
2. [ ] Try rebuilding (Cmd+B)

### If white screen appears:
```bash
npm run build
npx cap sync ios
```
- [ ] Ran commands
- [ ] Rebuilt in Xcode

### If "No such module" error:
```bash
cd ios/App
pod install
cd ../..
```
- [ ] Ran pod install
- [ ] Rebuilt in Xcode

## After Making Changes

Every time you edit React code:

```bash
npm run ios:run
```

OR manually:

```bash
npm run build
npx cap sync ios
npx cap open ios
# Then click ▶️ in Xcode
```

## Next Steps

Now that it's working:

- [ ] Test all app features
- [ ] Try different iPhone simulators
- [ ] Test landscape orientation
- [ ] Use Safari DevTools for debugging
- [ ] Try live reload (see XCODE-SETUP.md)

## Need More Help?

See detailed documentation:
- **Quick start**: README-XCODE.md
- **Full guide**: XCODE-SETUP.md

---

🚀 You're all set to develop Hearth as an iOS app!
