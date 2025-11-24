# 👋 START HERE - Your Hearth iOS Setup Guide

## Welcome! 🏠

You want to run your Hearth app in Xcode iOS Simulator. Here's everything you need to know in 2 minutes.

---

## ✅ Do You Have These?

Check off each item:

- [ ] **Mac computer** (MacBook, iMac, Mac Mini, etc.)
- [ ] **macOS** (any recent version)
- [ ] **Xcode** (free from App Store)
- [ ] **Node.js** (from nodejs.org)

**Missing something?**
- ❌ No Mac → See alternatives in [PLATFORM-GUIDE.md](./PLATFORM-GUIDE.md)
- ❌ No Xcode → Open App Store, search "Xcode", download (it's free!)
- ❌ No Node.js → Visit [nodejs.org](https://nodejs.org) and download

**Have everything?** → Continue below! 👇

---

## 🚀 Two Ways to Set Up

### Option A: Super Easy (Recommended)

**One command does everything:**

```bash
chmod +x setup-ios.sh && ./setup-ios.sh
```

That's it! The script will:
1. Install dependencies
2. Build your app
3. Set up iOS
4. Open Xcode

Then click ▶️ and you're done!

**Time:** 5 minutes

---

### Option B: Manual (Step-by-Step)

**If you prefer to run each step yourself:**

```bash
# 1. Install stuff (2 min)
npm install

# 2. Build your app (1 min)
npm run build

# 3. Add iOS (1 min)
npx cap add ios

# 4. Install iOS dependencies (2 min)
cd ios/App && pod install && cd ../..

# 5. Open Xcode (instantly)
npx cap open ios
```

Then click ▶️ in Xcode!

**Time:** 6-7 minutes

---

## 🎯 What Happens Next?

### In Your Terminal:
```
✓ Installing dependencies...
✓ Building React app...
✓ Creating iOS project...
✓ Installing iOS dependencies...
✓ Opening Xcode...
```

### In Xcode:
1. **Window opens** with your project
2. **Top toolbar** - Select any iPhone simulator
3. **Big play button ▶️** - Click it
4. **Wait ~30 seconds** - First build takes time
5. **Simulator launches** - iPhone appears on screen
6. **Your app opens** - Hearth landing page!

### Success Looks Like:
- 📱 iOS Simulator running
- 🏠 Hearth app with terracotta colors
- ✨ Smooth animations
- 👆 Touch interactions work

---

## 📚 Need More Info?

### Choose Your Learning Style:

**"Just get it working!"**
→ Run `./setup-ios.sh` then click ▶️

**"I want step-by-step instructions"**
→ Read [SETUP-CHECKLIST.md](./SETUP-CHECKLIST.md)

**"I need detailed explanations"**
→ Read [XCODE-SETUP.md](./XCODE-SETUP.md)

**"How does this even work?"**
→ Read [ARCHITECTURE.md](./ARCHITECTURE.md)

**"I want to know everything"**
→ Read [CAPACITOR-SUMMARY.md](./CAPACITOR-SUMMARY.md)

**"Show me the docs index"**
→ See [DOCUMENTATION-INDEX.md](./DOCUMENTATION-INDEX.md)

---

## ❓ Quick FAQ

### Q: Will this change my React code?
**A:** No! Your React code stays exactly the same.

### Q: Do I need to learn Swift?
**A:** No! This wraps your React app without Swift conversion.

### Q: Can I still use it as a web app?
**A:** Yes! It works both as web and iOS app.

### Q: Does it work on Windows?
**A:** No, Xcode only works on Mac. See [PLATFORM-GUIDE.md](./PLATFORM-GUIDE.md) for alternatives.

### Q: Is this "native"?
**A:** Hybrid. Your React code runs in a native iOS shell via Capacitor.

### Q: Does Supabase still work?
**A:** Yes! Everything works identically.

### Q: How do I add native features?
**A:** See [NATIVE-FEATURES-EXAMPLES.md](./NATIVE-FEATURES-EXAMPLES.md)

---

## 🐛 Something Wrong?

### Common problems and instant fixes:

**"chmod: command not found"**
→ You're not in the right folder. `cd` to your project folder first.

**"setup-ios.sh: Permission denied"**
→ Run: `chmod +x setup-ios.sh` first

**"npm: command not found"**
→ Install Node.js from [nodejs.org](https://nodejs.org)

**"pod: command not found"**
→ Run: `sudo gem install cocoapods`

**"xcodebuild: error"**
→ Open Xcode once to accept license

**"Build failed" in Xcode**
→ In Xcode: Product → Clean Build Folder, then rebuild

**"White screen in simulator"**
→ Run: `npm run build && npx cap sync ios`

---

## 🎯 The Absolute Fastest Path

```bash
# Prerequisites: Mac + Xcode + Node.js installed

# 1. Run this (5 min)
./setup-ios.sh

# 2. Click this in Xcode
# ▶️ Play button

# 3. Done! ✅
```

**That's it. Seriously.**

---

## 📊 Quick Comparison

| Approach | Time | Difficulty | Result |
|----------|------|------------|--------|
| **Automated Script** | 5 min | ⭐ Easy | ✅ Works |
| **Manual Steps** | 7 min | ⭐⭐ Medium | ✅ Works |
| **Read Everything First** | 30 min | ⭐⭐⭐ Deep | ✅✅ Understands |

Pick your approach based on your style!

---

## 🗺️ Your Journey

```
START HERE
    ↓
Do you have Mac + Xcode + Node.js?
    ↓
  YES → Run ./setup-ios.sh
    ↓
Xcode opens
    ↓
Click ▶️
    ↓
App runs in simulator
    ↓
SUCCESS! 🎉
```

---

## 💡 Pro Tips

1. **Read QUICK-START.md first** (2 minutes well spent)
2. **Use the automated script** (easiest path)
3. **Keep simulator open** (faster for multiple runs)
4. **Test in browser first** (`npm run dev` is faster)
5. **Check all docs in DOCUMENTATION-INDEX.md** (if you need more info)

---

## ✅ Ready Checklist

Before you start, verify:

- [ ] I'm on a Mac
- [ ] Xcode is installed
- [ ] Node.js is installed (check: `node --version`)
- [ ] I'm in my project folder
- [ ] I have 15 minutes
- [ ] I've read this page

**All checked?** → Run `./setup-ios.sh`

---

## 🎉 What You'll Get

After 5-10 minutes of setup:

✅ Your React app running in iOS Simulator
✅ Full Xcode project
✅ Native iOS experience
✅ No code changes needed
✅ Can test on different iPhone models
✅ Optional native features available
✅ Comprehensive documentation

---

## 🚀 Final Words

**This is easier than you think!**

1. You don't need to know Swift
2. You don't need to change your code
3. You don't need to learn Xcode deeply
4. You just run one command

**Ready?**

```bash
./setup-ios.sh
```

**Then click ▶️ in Xcode.**

**That's it!**

---

## 📞 If You Get Stuck

1. Check [QUICK-START.md](./QUICK-START.md) troubleshooting
2. Check [SETUP-CHECKLIST.md](./SETUP-CHECKLIST.md) step-by-step
3. Check [XCODE-SETUP.md](./XCODE-SETUP.md) detailed guide
4. All docs listed in [DOCUMENTATION-INDEX.md](./DOCUMENTATION-INDEX.md)

---

## 🎯 Next File to Read

**Choose one:**

- ⚡ **QUICK-START.md** - If you want to start now
- 📋 **SETUP-CHECKLIST.md** - If you like checklists
- 📖 **XCODE-SETUP.md** - If you want full details
- 📱 **SETUP-COMPLETE.md** - What was set up for you

Or just run:
```bash
./setup-ios.sh
```

---

Happy coding! 🏠✨

**Remember:** You're one command away from running Hearth in iOS Simulator!

```bash
./setup-ios.sh
```

**GO! 🚀**
