# ⚡ Quick Start - 5 Minutes to Xcode

The absolute fastest way to get Hearth running in Xcode iOS Simulator.

## Prerequisites Check

Do you have these? Check ✅ or ❌

- [ ] Mac computer with macOS
- [ ] Xcode installed (from App Store)
- [ ] Node.js installed (run: `node --version`)

**Missing something?**
- No Mac? See [PLATFORM-GUIDE.md](./PLATFORM-GUIDE.md) for alternatives
- No Xcode? Open App Store, search "Xcode", install (free, ~15GB)
- No Node.js? Visit [nodejs.org](https://nodejs.org/) and install

## 🚀 Super Fast Setup (Option 1)

**One command does everything:**

```bash
chmod +x setup-ios.sh && ./setup-ios.sh
```

That's it! The script will:
- ✅ Install dependencies
- ✅ Build your app
- ✅ Set up iOS
- ✅ Open Xcode

Then just click ▶️ in Xcode!

---

## 📝 Manual Setup (Option 2)

**If you prefer to run commands yourself:**

```bash
# 1. Install
npm install

# 2. Build
npm run build

# 3. Add iOS
npx cap add ios

# 4. Install pods
cd ios/App && pod install && cd ../..

# 5. Open Xcode
npx cap open ios
```

Then click ▶️ in Xcode!

---

## 🎯 What Happens Next

### In Terminal:
```
✓ Installing dependencies...
✓ Building React app...
✓ Creating iOS project...
✓ Installing iOS dependencies...
✓ Opening Xcode...
```

### In Xcode:
1. **Window opens** with your project
2. **Select simulator** (top toolbar - any iPhone)
3. **Click ▶️ Play** (or press Cmd+R)
4. **Simulator launches** (takes ~30 seconds first time)
5. **App appears!** Your Hearth app is running!

---

## ✅ Success Looks Like

You should see:
- 🖥️ Xcode open with "App.xcodeproj"
- 📱 iOS Simulator running
- 🏠 Hearth landing page in the simulator
- 🎨 Terracotta colors (#D96F4E)
- ✨ Smooth animations

---

## ❌ Troubleshooting

### "Command not found: npm"
→ Install Node.js from [nodejs.org](https://nodejs.org/)

### "Command not found: pod"
→ Run: `sudo gem install cocoapods`

### "xcode-select: error"
→ Open Xcode at least once, accept license

### "Build failed" in Xcode
→ Product > Clean Build Folder, then rebuild

### White screen in simulator
→ Run: `npm run build && npx cap sync ios`

---

## 🔄 After Making Changes

Changed your React code? Rebuild:

```bash
npm run ios:run
```

Or step by step:
```bash
npm run build
npx cap sync ios
npx cap open ios
# Click ▶️ in Xcode
```

---

## 📚 Want More Details?

Quick guides:
- 📄 [README-XCODE.md](./README-XCODE.md) - Overview
- 📋 [SETUP-CHECKLIST.md](./SETUP-CHECKLIST.md) - Step-by-step
- 📖 [XCODE-SETUP.md](./XCODE-SETUP.md) - Full documentation
- 🌍 [PLATFORM-GUIDE.md](./PLATFORM-GUIDE.md) - Platform info
- 📱 [CAPACITOR-SUMMARY.md](./CAPACITOR-SUMMARY.md) - How it works

---

## 🎉 That's It!

You're now running Hearth in Xcode iOS Simulator without writing any Swift code!

**Time taken:** 5-10 minutes
**Code changes:** None
**Result:** Native iOS app experience

---

## 💡 Pro Tips

**Tip 1:** Keep simulator open between builds
**Tip 2:** Use `npm run dev` to test in browser first (faster)
**Tip 3:** Debug with Safari: Develop > Simulator > Your App
**Tip 4:** Try different iPhone models in Xcode
**Tip 5:** Use Cmd+K in simulator to toggle keyboard

---

## Next Steps

Now that it's working:

1. **Test all features:**
   - [ ] Landing page
   - [ ] Sign up / Login
   - [ ] Preference questionnaire
   - [ ] User directory
   - [ ] Match details
   - [ ] Messaging
   - [ ] Profile
   - [ ] Settings

2. **Try different simulators:**
   - [ ] iPhone SE (small)
   - [ ] iPhone 15 Pro (standard)
   - [ ] iPhone 15 Pro Max (large)

3. **Test interactions:**
   - [ ] Touch/tap
   - [ ] Swipe
   - [ ] Scroll
   - [ ] Keyboard input
   - [ ] Landscape mode

4. **Check integrations:**
   - [ ] Supabase backend
   - [ ] Authentication
   - [ ] Sample data
   - [ ] Verification system
   - [ ] Blocking/reporting

---

Happy testing! 🚀
