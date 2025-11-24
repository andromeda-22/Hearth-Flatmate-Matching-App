# 🏗️ Hearth App Architecture with Capacitor

## Overview

This document explains how your Hearth app is structured to run on iOS via Xcode without converting to Swift.

---

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER DEVICE                              │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │                    iOS SIMULATOR / iPhone                   │ │
│  │  ┌──────────────────────────────────────────────────────┐  │ │
│  │  │              Native iOS Shell (Swift/ObjC)           │  │ │
│  │  │  ┌────────────────────────────────────────────────┐  │  │ │
│  │  │  │        WKWebView (Safari Engine)              │  │  │ │
│  │  │  │  ┌──────────────────────────────────────────┐ │  │  │ │
│  │  │  │  │        Your React App                    │ │  │  │ │
│  │  │  │  │  ┌────────────────────────────────────┐  │ │  │  │ │
│  │  │  │  │  │  Components (TSX)                  │  │ │  │  │ │
│  │  │  │  │  │  - LandingPage.tsx                 │  │ │  │  │ │
│  │  │  │  │  │  - MatchesPage.tsx                 │  │ │  │  │ │
│  │  │  │  │  │  - MessagingPage.tsx               │  │ │  │  │ │
│  │  │  │  │  │  - etc...                          │  │ │  │  │ │
│  │  │  │  │  └────────────────────────────────────┘  │ │  │  │ │
│  │  │  │  │  ┌────────────────────────────────────┐  │ │  │  │ │
│  │  │  │  │  │  Styles (Tailwind CSS)            │  │ │  │  │ │
│  │  │  │  │  │  - globals.css                     │  │ │  │  │ │
│  │  │  │  │  │  - Tailwind utilities              │  │ │  │  │ │
│  │  │  │  │  └────────────────────────────────────┘  │ │  │  │ │
│  │  │  │  │  ┌────────────────────────────────────┐  │ │  │  │ │
│  │  │  │  │  │  State & Logic                     │  │ │  │  │ │
│  │  │  │  │  │  - AuthContext                     │  │ │  │  │ │
│  │  │  │  │  │  - Match calculator                │  │ │  │  │ │
│  │  │  │  │  │  - React hooks                     │  │ │  │  │ │
│  │  │  │  │  └────────────────────────────────────┘  │ │  │  │ │
│  │  │  │  └──────────────────────────────────────────┘ │  │  │ │
│  │  │  │             ↕ Capacitor Bridge                 │  │  │ │
│  │  │  └────────────────────────────────────────────────┘  │  │ │
│  │  │                                                        │  │ │
│  │  │  Native iOS Features Available:                       │  │ │
│  │  │  - Status Bar, Splash Screen, Haptics               │  │ │
│  │  │  - Camera, Geolocation, Push Notifications          │  │ │
│  │  └──────────────────────────────────────────────────────┘  │ │
│  └────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────┘
                              ↕ HTTPS
┌─────────────────────────────────────────────────────────────────┐
│                      SUPABASE BACKEND                            │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐    │
│  │  PostgreSQL    │  │  Auth Service  │  │  Storage       │    │
│  │  Database      │  │  (Users)       │  │  (Files)       │    │
│  └────────────────┘  └────────────────┘  └────────────────┘    │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐    │
│  │  Edge Functions│  │  Real-time     │  │  REST API      │    │
│  │  (Server)      │  │  Subscriptions │  │                │    │
│  └────────────────┘  └────────────────┘  └────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

---

## Layer Breakdown

### Layer 1: Native iOS Shell

**What:** Xcode project in `ios/` folder
**Language:** Swift / Objective-C
**Purpose:** Provides native iOS container
**You edit:** Almost never (Capacitor manages this)

**Contains:**
- App icon and splash screen
- iOS permissions (Camera, Location, etc.)
- Native module bindings
- WKWebView configuration

### Layer 2: WKWebView

**What:** Safari's web engine
**Purpose:** Runs JavaScript and renders HTML
**Performance:** Near-native (same as Safari)

**Contains:**
- JavaScript runtime
- CSS rendering engine
- DOM APIs
- Web APIs (localStorage, fetch, etc.)

### Layer 3: Capacitor Bridge

**What:** Communication layer between web and native
**Purpose:** Lets JavaScript call native iOS features

**Example:**
```typescript
// JavaScript side
import { Camera } from '@capacitor/camera';
const photo = await Camera.getPhoto();

// ↓ Capacitor Bridge ↓

// Native iOS side (automatic)
// Opens native camera, returns result
```

### Layer 4: Your React App

**What:** All your .tsx components and logic
**Language:** TypeScript/JavaScript + React
**You edit:** This is where you work!

**Contains:**
- UI components (unchanged from web)
- Business logic (match calculator, etc.)
- State management (React hooks, Context)
- Styling (Tailwind classes)
- API calls (Supabase)

---

## Data Flow Examples

### Example 1: User Signs Up

```
┌─────────────────────────────────────────────────────────────┐
│ 1. User taps "Sign Up" button in React component           │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. React calls Supabase auth.signUp()                      │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. WKWebView makes HTTPS request                           │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Supabase processes signup                               │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. Response returns to React                               │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. React updates UI, stores token                          │
└─────────────────────────────────────────────────────────────┘
```

### Example 2: Using Native Camera (Optional)

```
┌─────────────────────────────────────────────────────────────┐
│ 1. User taps "Take Photo" in React                         │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. React calls Camera.getPhoto()                           │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. Capacitor Bridge intercepts call                        │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. Native iOS camera opens (Swift code, automatic)        │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. User takes photo                                        │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. Native returns photo data to Bridge                     │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. Bridge returns data to React (base64 or file path)     │
└──────────────────────┬──────────────────────────────────────┘
                       ↓
┌─────────────────────────────────────────────────────────────┐
│ 8. React displays photo                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## File Structure Explained

### Your Source Code (You Edit):
```
src/
├── main.tsx              # Entry point, mounts React
components/
├── LandingPage.tsx       # Your React components
├── MatchesPage.tsx       # (No changes needed!)
├── MessagingPage.tsx
└── ...
styles/
└── globals.css           # Your styles
utils/
├── supabase/
│   └── client.ts         # Supabase connection
└── matchCalculator.tsx   # Business logic
```

### Build Output (Generated):
```
dist/
├── index.html            # Built HTML
├── assets/
│   ├── index-[hash].js   # Bundled JavaScript
│   └── index-[hash].css  # Bundled CSS
└── ...                   # Images, fonts, etc.
```

### iOS Native (Auto-generated):
```
ios/
└── App/
    ├── App.xcodeproj/         # Xcode project
    ├── App/
    │   ├── public/            # YOUR BUILD (from dist/)
    │   │   ├── index.html
    │   │   └── assets/
    │   ├── Assets.xcassets/   # App icons
    │   ├── Info.plist         # iOS config
    │   └── ...
    └── Pods/                  # Native dependencies
```

---

## Build Process

### What happens when you run `npm run build`:

```
1. TypeScript Compilation
   ├─→ .tsx files → .js files
   └─→ Type checking

2. React Bundling (Vite)
   ├─→ Combine all components
   ├─→ Tree-shake unused code
   ├─→ Minify JavaScript
   └─→ Output to dist/

3. CSS Processing
   ├─→ Process Tailwind classes
   ├─→ Minify CSS
   └─→ Output to dist/assets/

4. Asset Optimization
   ├─→ Compress images
   ├─→ Hash filenames
   └─→ Copy to dist/
```

### What happens when you run `npx cap sync ios`:

```
1. Copy Web Assets
   ├─→ Copy dist/ to ios/App/App/public/
   └─→ Include index.html, JS, CSS, images

2. Update Native Config
   ├─→ Read capacitor.config.ts
   ├─→ Update Info.plist
   └─→ Update Xcode settings

3. Install Native Plugins
   ├─→ Update Podfile
   ├─→ Run pod install
   └─→ Link native modules
```

---

## Runtime Comparison

### Web Browser (Before):
```
User → Browser → Your React App → Supabase
       (Chrome/Safari)
```

### Capacitor iOS (Now):
```
User → iOS App → WKWebView → Your React App → Supabase
       (Native)   (Safari)    (Unchanged!)
```

### Key Differences:
- ✅ Full screen (no browser chrome)
- ✅ App icon on home screen
- ✅ iOS status bar integration
- ✅ Native features available
- ✅ Better performance
- ✅ Offline capabilities
- ❌ Still JavaScript (not compiled native)
- ❌ Slight overhead from bridge

---

## Performance Characteristics

### JavaScript Execution:
- **Engine:** JavaScriptCore (same as Safari)
- **Speed:** ~95% of Safari
- **JIT Compilation:** Yes
- **Memory:** ~50-100MB typical

### UI Rendering:
- **Engine:** WebKit (Safari's renderer)
- **Frame Rate:** 60 FPS capable
- **Scrolling:** Native momentum
- **Animations:** Hardware accelerated

### Bridge Overhead:
- **Native calls:** ~1-5ms
- **Data transfer:** Fast for small data
- **Image handling:** Base64 or file paths
- **Impact:** Negligible for most apps

---

## When to Use What

### Use Capacitor (This Setup) When:
- ✅ You have existing React web app
- ✅ Want quick iOS deployment
- ✅ Need both web and mobile from one codebase
- ✅ Don't need bleeding-edge performance
- ✅ Want to iterate quickly
- ✅ Team knows React, not Swift

### Use Native Swift When:
- 🔄 Need absolute best performance
- 🔄 Heavy graphics (games, AR, etc.)
- 🔄 Complex native integrations
- 🔄 iOS-only app (no web version)
- 🔄 Have Swift developers
- 🔄 Large budget and timeline

### Use PWA Only When:
- 🌐 Don't need App Store presence
- 🌐 Web features are sufficient
- 🌐 Want zero native setup
- 🌐 Fastest iteration speed

---

## Component Communication

### React to Supabase (No Change):
```typescript
// Exactly the same as web!
import { supabase } from './utils/supabase/client';

const { data, error } = await supabase
  .from('users')
  .select('*');
```

### React to Capacitor Native:
```typescript
// New capability!
import { Camera } from '@capacitor/camera';

const photo = await Camera.getPhoto({
  quality: 90,
  allowEditing: true
});
```

### Checking Platform:
```typescript
import { Capacitor } from '@capacitor/core';

if (Capacitor.isNativePlatform()) {
  // Running in iOS/Android
  console.log('Native iOS app');
} else {
  // Running in web browser
  console.log('Web browser');
}

if (Capacitor.getPlatform() === 'ios') {
  // iOS-specific code
}
```

---

## Security Model

### Web Security (Applied):
- ✅ HTTPS only
- ✅ CORS policies
- ✅ Content Security Policy
- ✅ Same-origin policy

### iOS Security (Added):
- ✅ App sandboxing
- ✅ Keychain storage
- ✅ Secure enclave
- ✅ App Transport Security

### Best Practices:
1. Store tokens in secure storage
2. Use HTTPS for all API calls
3. Validate all user input
4. Don't expose API keys in code
5. Use environment variables

---

## Summary

Your Hearth app uses a **hybrid architecture**:
- **Frontend:** React (unchanged)
- **Container:** Native iOS shell
- **Bridge:** Capacitor (automatic)
- **Backend:** Supabase (unchanged)

**Result:** Native iOS app without Swift conversion!

**Trade-offs:**
- 🟢 Fast development
- 🟢 One codebase
- 🟢 Good performance
- 🟡 Slight overhead
- 🔴 Not "true native"

**Best for:** MVPs, prototypes, apps that need web + mobile!
