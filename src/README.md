# 🏠 Hearth - Flatmate Matching Platform

> **Mobile-first Progressive Web App with iOS Simulator Support**

Hearth is a comprehensive flatmate matching platform that helps students and young professionals find compatible roommates through preference-based matching. Built with React, Tailwind CSS, and Supabase, it now includes full iOS Simulator support via Capacitor.

---

## 🚀 Quick Start

### Run in Web Browser (All Platforms)
```bash
npm install
npm run dev
```
Open `http://localhost:5173`

### Run in Xcode iOS Simulator (macOS only)
```bash
./setup-ios.sh
```
Then click ▶️ in Xcode

**Need help?** See [QUICK-START.md](./QUICK-START.md)

---

## 📱 What's New: iOS Support

Your Hearth app can now run in Xcode's iOS Simulator **without converting to Swift!**

### Features:
- ✅ Native iOS look and feel
- ✅ Test on different iPhone models
- ✅ All React code unchanged
- ✅ Supabase backend works identically
- ✅ Optional native features (camera, haptics, etc.)

### Requirements:
- macOS with Xcode
- Node.js 18+
- CocoaPods

### Documentation:
- 📖 [Complete Setup Guide](./XCODE-SETUP.md)
- ⚡ [Quick Start (5 min)](./QUICK-START.md)
- 📋 [Step-by-Step Checklist](./SETUP-CHECKLIST.md)
- 🏗️ [Architecture Explained](./ARCHITECTURE.md)
- 📱 [Full Capacitor Details](./CAPACITOR-SUMMARY.md)
- 🌍 [Platform Guide](./PLATFORM-GUIDE.md)
- 📚 [Documentation Index](./DOCUMENTATION-INDEX.md)
- 🔧 [Native Features Examples](./NATIVE-FEATURES-EXAMPLES.md)

---

## ✨ Features

### User Experience
- 🎨 **Beautiful UI** - Warm terracotta design system (#D96F4E)
- 📱 **Mobile-First** - Optimized for 375px width
- ⚡ **Fast & Responsive** - Smooth animations, PWA support
- 🌙 **Modern Design** - Plus Jakarta Sans typography

### Functionality
- 🔐 **Authentication** - Sign up, login, guest browsing
- 📝 **12-Step Questionnaire** - Comprehensive preference matching
- 🎯 **Smart Matching** - Compatibility scoring algorithm
- 💬 **Messaging** - Real-time chat interface
- 👤 **Profiles** - Detailed user profiles with photos
- 🔍 **Filtering** - Search and filter by preferences
- ✅ **Verification** - Email and photo verification
- 🛡️ **Safety** - Blocking, reporting, safety guidelines

### Technical
- ⚛️ **React + TypeScript** - Type-safe component architecture
- 🎨 **Tailwind CSS v4** - Utility-first styling
- 🗄️ **Supabase Backend** - Auth, database, storage
- 📦 **100 Sample Users** - Realistic test data
- 📴 **Offline Support** - PWA with service worker
- 🍎 **iOS Ready** - Capacitor integration

---

## 🗂️ Project Structure

```
hearth-app/
├── components/              # React components
│   ├── LandingPage.tsx     # Landing page
│   ├── MatchesPage.tsx     # User directory
│   ├── MessagingPage.tsx   # Chat interface
│   ├── MyProfilePage.tsx   # Profile management
│   └── ...                 # Other components
├── src/
│   └── main.tsx            # Entry point (Capacitor setup)
├── styles/
│   └── globals.css         # Global styles & design tokens
├── utils/
│   ├── supabase/           # Supabase client & config
│   ├── matchCalculator.tsx # Compatibility algorithm
│   └── ...
├── data/
│   └── sampleProfiles.ts   # 100 sample users
├── public/                 # Static assets & PWA files
├── ios/                    # Native iOS project (after setup)
├── App.tsx                 # Main app component
└── index.html              # HTML entry point
```

---

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling
- **Vite** - Build tool
- **Capacitor** - Native iOS wrapper

### Backend
- **Supabase** - Backend-as-a-Service
  - PostgreSQL database
  - Authentication
  - File storage
  - Edge functions
  - Real-time subscriptions

### Development
- **ESLint** - Code linting
- **Service Worker** - Offline support
- **Xcode** - iOS development

---

## 📖 Complete Feature List

### Authentication & Onboarding
- [x] Landing page with brand identity
- [x] Sign up with email
- [x] Login with credentials
- [x] Guest browsing mode
- [x] Password reset flow

### Preference Questionnaire (12 Steps)
- [x] Basic information (name, age, gender)
- [x] Housing status & timeline
- [x] Cleanliness habits
- [x] Schedule preferences
- [x] Social preferences
- [x] Kitchen & food habits
- [x] Hobbies & interests
- [x] Pets & substances
- [x] Budget & location
- [x] Room preferences
- [x] Deal breakers
- [x] About me

### Matching & Discovery
- [x] User directory with cards
- [x] Compatibility score (0-100%)
- [x] Filter by preferences
- [x] Search functionality
- [x] Match detail pages
- [x] Shared preferences display
- [x] Different preferences highlight

### Messaging
- [x] Conversations list
- [x] Real-time chat interface
- [x] Message timestamps
- [x] Unread indicators
- [x] User avatars
- [x] Message input with send

### Profile Management
- [x] View own profile
- [x] Edit preferences
- [x] Update profile photo
- [x] Verification status display

### Safety & Security
- [x] Email verification
- [x] Photo verification
- [x] Report user functionality
- [x] Block user functionality
- [x] Safety guidelines page
- [x] Verification badges

### Settings
- [x] Account settings
- [x] Notification preferences
- [x] Privacy controls
- [x] Data management
- [x] Logout
- [x] Delete account

### Progressive Web App
- [x] Offline support
- [x] Service worker
- [x] Install prompt
- [x] App manifest
- [x] Splash screens
- [x] iOS icons

### iOS Native (via Capacitor)
- [x] Xcode project setup
- [x] iOS Simulator support
- [x] Status bar integration
- [x] Splash screen
- [x] Haptic feedback support
- [x] Native keyboard handling
- [ ] Camera integration (optional)
- [ ] Push notifications (optional)
- [ ] Biometric auth (optional)

---

## 🎨 Design System

### Colors
- **Primary:** Terracotta (#D96F4E)
- **Background:** Cream (#FFFBF7)
- **Accent:** Sage (#8FA57B)
- **Text:** Warm Black (#2C2416)
- **Secondary:** Dusty Rose (#C89F9C)

### Typography
- **Font:** Plus Jakarta Sans
- **Weights:** 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Spacing
- **Grid:** 8px base unit
- **Card radius:** 16px
- **Button radius:** 24px

---

## 🚀 Development

### Commands

```bash
# Web development
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:5173)
npm run build        # Build for production

# iOS development
npm run ios:setup    # First-time iOS setup
npm run ios:run      # Build and open in Xcode
npm run ios:sync     # Sync changes to iOS
npm run ios:open     # Open Xcode
```

### Workflow

1. **Develop in browser** (fastest iteration)
   ```bash
   npm run dev
   ```

2. **Test on iOS Simulator** (when ready)
   ```bash
   npm run ios:run
   ```

3. **Deploy web version** (upload `dist/` folder)
   ```bash
   npm run build
   ```

---

## 🧪 Sample Data

The app includes 100 realistic, diverse user profiles for testing:

- ✅ 50 males, 50 females
- ✅ Ages 18-35
- ✅ Diverse preferences
- ✅ Varied compatibility scores
- ✅ Realistic avatars (DiceBear)
- ✅ Complete profile data

See [README-SAMPLE-DATA.md](./README-SAMPLE-DATA.md) for details.

---

## 🔧 Configuration

### Supabase Setup

1. Create Supabase project
2. Add environment variables:
   ```
   SUPABASE_URL=your-project-url
   SUPABASE_ANON_KEY=your-anon-key
   ```
3. Set up KV store table (provided)

### iOS Setup

1. Install Xcode from App Store
2. Install CocoaPods: `sudo gem install cocoapods`
3. Run setup: `./setup-ios.sh`
4. Open in Xcode and run

See [XCODE-SETUP.md](./XCODE-SETUP.md) for complete instructions.

---

## 📱 Testing

### Web Testing
- ✅ Chrome DevTools mobile view
- ✅ Responsive design testing
- ✅ PWA install testing
- ✅ Offline mode testing

### iOS Testing
- ✅ Xcode iOS Simulator
- ✅ Different iPhone models
- ✅ Landscape/portrait
- ✅ Touch interactions
- ✅ Native features
- ✅ Real device testing (requires Apple Developer account)

### Recommended Test Scenarios
1. Complete sign up flow
2. Fill out all 12 preference steps
3. Browse user directory
4. Filter matches by preferences
5. View match details
6. Send messages
7. Edit profile
8. Verify account
9. Block/report user
10. Review safety guidelines

---

## 🌐 Browser Support

### Web
- ✅ Chrome (recommended)
- ✅ Safari (iOS, macOS)
- ✅ Firefox
- ✅ Edge

### iOS
- ✅ iOS 15+
- ✅ iPhone SE - iPhone 15 Pro Max
- ✅ iPad (responsive)

---

## 📚 Documentation

### Getting Started
- [Quick Start](./QUICK-START.md) - 5-minute setup
- [Setup Checklist](./SETUP-CHECKLIST.md) - Step-by-step
- [Platform Guide](./PLATFORM-GUIDE.md) - Requirements

### iOS Development
- [Xcode Setup Guide](./XCODE-SETUP.md) - Complete walkthrough
- [Capacitor Summary](./CAPACITOR-SUMMARY.md) - How it works
- [Architecture](./ARCHITECTURE.md) - Technical details
- [Native Features](./NATIVE-FEATURES-EXAMPLES.md) - Code examples

### App Features
- [PWA Documentation](./README-PWA.md) - Progressive Web App
- [Sample Data](./README-SAMPLE-DATA.md) - Test profiles

### Reference
- [Documentation Index](./DOCUMENTATION-INDEX.md) - All docs

---

## 🎯 Roadmap

### Current Version (v1.0)
- ✅ Complete web application
- ✅ iOS Simulator support
- ✅ 100 sample profiles
- ✅ Verification system
- ✅ Safety features

### Planned Features
- [ ] Real-time messaging with typing indicators
- [ ] Video chat integration
- [ ] Advanced search filters
- [ ] Roommate groups (3-4 people)
- [ ] Lease co-signing
- [ ] Background checks
- [ ] In-app notifications
- [ ] Email notifications
- [ ] Push notifications (iOS)
- [ ] Android support
- [ ] Desktop app

---

## 🤝 Contributing

This is a demonstration project. For production use:

1. Replace sample data with real users
2. Implement real authentication
3. Set up Supabase production database
4. Configure push notifications
5. Add analytics
6. Implement error tracking
7. Set up CI/CD
8. Add automated tests

---

## 📄 License

This project is for demonstration and educational purposes.

---

## 🆘 Support

### Getting Help
- 📖 Check documentation in [DOCUMENTATION-INDEX.md](./DOCUMENTATION-INDEX.md)
- 🐛 Review troubleshooting in [XCODE-SETUP.md](./XCODE-SETUP.md)
- 💬 Ask in [Capacitor Discord](https://discord.gg/UPYYRhtyzp)

### Common Issues
- **Build fails:** See [QUICK-START.md](./QUICK-START.md) troubleshooting
- **White screen:** Run `npm run build && npx cap sync ios`
- **Can't run iOS:** Check [PLATFORM-GUIDE.md](./PLATFORM-GUIDE.md) requirements

---

## 🎉 Quick Commands

```bash
# First time
./setup-ios.sh

# After changes
npm run ios:run

# Web only
npm run dev
```

---

## 📸 Screenshots

(Your Hearth app includes these screens)

- 🏠 Landing Page
- ✍️ Sign Up / Login
- 📝 12-Step Questionnaire
- 🔍 User Directory
- 💯 Match Details with Compatibility
- 💬 Messaging Interface
- 👤 Profile Page
- ⚙️ Settings
- 🛡️ Safety Guidelines

---

## 🌟 Features Highlight

**What makes Hearth special:**

1. **Smart Matching** - 12-factor compatibility algorithm
2. **Safety First** - Verification, blocking, reporting
3. **Beautiful Design** - Warm, welcoming UI
4. **Mobile Native** - Runs as iOS app
5. **Comprehensive** - Complete flatmate finding solution
6. **Modern Stack** - React, TypeScript, Supabase
7. **Offline Ready** - PWA with offline support
8. **Well Documented** - Extensive documentation

---

Built with ❤️ for finding compatible flatmates

**Ready to start?** → [QUICK-START.md](./QUICK-START.md)

**Want iOS?** → `./setup-ios.sh`

**Need help?** → [DOCUMENTATION-INDEX.md](./DOCUMENTATION-INDEX.md)
