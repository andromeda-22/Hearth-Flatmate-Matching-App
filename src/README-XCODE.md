# 📱 Running Hearth in Xcode iOS Simulator

## Quick Start (First Time)

```bash
# 1. Install dependencies
npm install

# 2. Build the React app
npm run build

# 3. Add iOS platform
npx cap add ios

# 4. Open in Xcode
npx cap open ios
```

In Xcode:
- Select an iPhone simulator (top toolbar)
- Click ▶️ Play button
- Wait for build and simulator launch

## Quick Start (After Changes)

```bash
# One command to rebuild and open
npm run ios:run
```

Or individually:
```bash
npm run build
npx cap sync ios
npx cap open ios
```

## What You Get

- ✅ Full Hearth app running in iOS Simulator
- ✅ All React code unchanged
- ✅ Native iOS feel
- ✅ Supabase backend works
- ✅ Test on different iPhone models
- ✅ No Swift conversion needed!

## Need Help?

See [XCODE-SETUP.md](./XCODE-SETUP.md) for detailed instructions and troubleshooting.

## File Structure

```
/
├── src/main.tsx           # Entry point with Capacitor setup
├── capacitor.config.ts    # iOS configuration
├── vite.config.ts         # Build configuration
├── package.json           # Dependencies & scripts
└── ios/                   # iOS project (after npx cap add ios)
```

## Requirements

- macOS with Xcode installed
- Node.js (v18+)
- CocoaPods: `sudo gem install cocoapods`

## Testing Checklist

Once running in simulator:

- [ ] Test landing page
- [ ] Test sign up flow
- [ ] Test preference questionnaire (all 12 steps)
- [ ] Test user directory and matching
- [ ] Test compatibility scores
- [ ] Test messaging interface
- [ ] Test profile editing
- [ ] Test verification badges
- [ ] Test blocking/reporting
- [ ] Test different iPhone sizes
- [ ] Test landscape orientation
- [ ] Test touch interactions

## Common Issues

**White screen?**
```bash
npm run build
npx cap sync ios
```

**Module errors?**
```bash
cd ios/App
pod install
cd ../..
```

**Need to start fresh?**
```bash
rm -rf ios node_modules
npm install
npm run build
npx cap add ios
npx cap open ios
```

## Development Tips

1. **Use Live Reload**: Update `capacitor.config.ts` with your local IP to load from dev server

2. **Debug with Safari**: Safari > Develop > Simulator > Your App

3. **Keep Simulator Open**: Just rebuild in Xcode (Cmd+R) instead of closing

4. **Test Multiple Devices**: Try iPhone SE, 15 Pro, and 15 Pro Max

---

🎉 Your Hearth app is ready to run in Xcode!
