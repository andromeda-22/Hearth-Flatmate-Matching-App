# 📱 iOS + React Development Environment Setup & Debugging Guide

This README documents the exact steps required to set up the development environment for macOS, install all required tools, and debug common issues. It is designed so that a TA or teammate can **run the app successfully on their own machine** with zero prior setup.

---

# ✅ 1. Install Homebrew
Homebrew is required for most developer tooling.

```bash
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
```

Verify installation:

```bash
brew --version
```

---

# ✅ 2. Install Node.js & npm

```bash
brew install node
```

Verify installation:

```bash
node -v
npm -v
```

If npm is not found, add Homebrew to your PATH:

```bash
echo 'export PATH="/opt/homebrew/bin:$PATH"' >> ~/.zshrc
source ~/.zshrc
```

---

# ✅ 3. Install Xcode & Command Line Tools
Open the App Store → search for **Xcode** → install it.

Then install the command-line tools:

```bash
xcode-select --install
```

To ensure Xcode path is properly set:

```bash
sudo xcode-select --switch /Applications/Xcode.app
```

---

# ✅ 4. Install CocoaPods
Required for iOS builds.

```bash
sudo gem install cocoapods
```

Verify:

```bash
pod --version
```

If `pod` is still not found:

```bash
sudo gem install -n /usr/local/bin cocoapods
```

If using Apple Silicon and ffi causes issues:

```bash
sudo arch -x86_64 gem install ffi
```

---

# ✅ 5. Install npm Dependencies
Inside the project folder:

```bash
npm install
```

If you see missing modules errors:

```bash
npm cache clean --force
npm install
```

---

# ✅ 6. Install iOS Pods

Navigate to the `ios/` folder:

```bash
cd ios
pod install
```

If pods fail:

```bash
pod repo update
pod install
```

---

# ✅ 7. Open the Xcode Workspace
Always open the workspace file:

```bash
xed .
```

Or manually open:

```
ios/YourApp.xcworkspace
```

> ⚠️ **Do NOT open `YourApp.xcodeproj`** — pods will not link correctly.

---

# ✅ 8. Running the App on the iOS Simulator
In Xcode:
1. Select a simulator model (e.g., iPhone 15)
2. Press **Run ▶**

---

# ✅ 9. Running on a Physical iPhone
1. Connect your device  
2. Approve “Trust this computer”  
3. Enable **Developer Mode** on device  
4. In Xcode → Select your device  
5. Fix signing errors:  
   - Click project name in Xcode sidebar  
   - Go to **Signing & Capabilities**  
   - Select your Apple ID team  
6. Press **Run**

---

# 🛠️ Debugging: Common Issues & Fixes

## ❌ 1. `pod: command not found`
Fix:

```bash
sudo gem install -n /usr/local/bin cocoapods
```

Or reinstall:

```bash
sudo gem install cocoapods
```

---

## ❌ 2. Xcode build errors (red screen)
Fix Derived Data issues:

```bash
rm -rf ~/Library/Developer/Xcode/DerivedData
```

Then inside Xcode:

**Product → Clean Build Folder**

---

## ❌ 3. App crashes immediately on launch
Usually caused by an incomplete pod install.

Fix:

```bash
cd ios
pod deintegrate
pod install
```

---

## ❌ 4. `Cannot find module` or missing npm packages
Fix:

```bash
rm -rf node_modules
npm install
```

---

## ❌ 5. Simulator not booting or stuck
Reset CoreSimulator:

```bash
sudo killall -9 com.apple.CoreSimulator.CoreSimulatorService
```

Then relaunch Xcode.

---

## ❌ 6. `pod install` fails with ffi errors (Apple Silicon)
Fix:

```bash
sudo arch -x86_64 gem install ffi
pod install
```

---

# 🎉 Everything Should Work Now
Following the steps above ensures:

- The environment is correctly set up  
- Pods and npm packages are installed  
- Xcode builds the project  
- Simulator or device runs the app  
- Common bugs are resolved  

This README enables any TA or teammate to run and grade the project without issues.

---

If you want, I can also generate:

- A **Troubleshooting FAQ**  
- A **Project-specific run script**  
- A **Quick Start version** of this README  
