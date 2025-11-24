# Hearth - Progressive Web App Setup Guide

Your Hearth app has been enhanced with Progressive Web App (PWA) capabilities! This means users can install it on their iOS devices and use it like a native app.

## 🎉 What's New

### PWA Features Added:
- ✅ **Installable on iOS Home Screen** - Works like a native app
- ✅ **Offline Support** - App works even without internet connection
- ✅ **Service Worker** - Intelligent caching for faster load times
- ✅ **App Icons & Splash Screens** - Professional iOS app experience
- ✅ **Install Prompt** - Smart installation suggestions for users
- ✅ **Offline Indicator** - Users know when they're offline
- ✅ **iOS Safe Area Support** - Proper handling of notches and home indicators

## 📱 How Users Can Install on iPhone

### Automatic Prompt
Users will see an install prompt after using the app for a few seconds. They can:
1. Tap "Install App" on Android/Chrome
2. Follow iOS-specific instructions on iPhone/iPad

### Manual Installation on iOS
1. Open the app in Safari
2. Tap the Share button (📤) at the bottom
3. Scroll down and tap "Add to Home Screen"
4. Tap "Add" in the top right
5. The Hearth app icon will appear on the home screen!

## 🎨 App Icons - IMPORTANT SETUP STEP

You need to generate app icons for your PWA to work properly:

### Step 1: Generate Icons
1. Open your deployed app URL and navigate to `/icon-generator.html`
2. Click "Generate All Icons"
3. Download each icon with the exact filename shown:
   - `icon-16.png`
   - `icon-32.png`
   - `icon-144.png`
   - `icon-152.png`
   - `icon-167.png`
   - `icon-180.png`
   - `icon-192.png`
   - `icon-512.png`
   - `splash-750.png`
   - `splash-1125.png`
   - `splash-1242.png`
   - `splash-1536.png`
   - `splash-1668.png`
   - `splash-2048.png`

### Step 2: Upload Icons
Place all downloaded icon files in your `/public` folder (they should be at the root level of your public directory).

### Alternative: Use Custom Icons
If you have custom app icons:
1. Create PNG files with the exact dimensions listed above
2. Use transparent backgrounds or solid #D96F4E (Hearth terracotta) background
3. Place them in the `/public` folder with the exact filenames

## 🚀 Deployment Checklist

Before deploying your PWA to production:

- [ ] Generate and upload all app icons (14 total files)
- [ ] Test the service worker is registering (check browser console)
- [ ] Test offline functionality
- [ ] Test installation flow on iOS Safari
- [ ] Test installation flow on Android Chrome
- [ ] Verify app icons appear correctly when installed
- [ ] Test app in standalone mode (after installation)
- [ ] Verify offline indicator shows when disconnected

## 🔧 Technical Details

### Files Added:
- `/public/manifest.json` - PWA manifest configuration
- `/public/service-worker.js` - Service worker for offline support
- `/public/offline.html` - Offline fallback page
- `/public/icon-generator.html` - Icon generator utility
- `/index.html` - Updated with PWA meta tags
- `/components/PWAInstallPrompt.tsx` - Install prompt component
- `/components/OfflineIndicator.tsx` - Offline status indicator
- Updated `/App.tsx` - Added PWA components
- Updated `/styles/globals.css` - Added mobile optimizations

### Browser Support:
- ✅ iOS Safari 11.3+ (Add to Home Screen)
- ✅ Android Chrome 40+ (Full PWA support)
- ✅ Desktop Chrome/Edge (Full PWA support)
- ⚠️ iOS Safari doesn't support all PWA features (no install prompt API)

### Caching Strategy:
- **Network First** - Always try network, fall back to cache
- **Cache on Success** - Successful requests are cached automatically
- **Offline Fallback** - Show offline page when network unavailable

## 📊 How It Works

### Service Worker Registration
The service worker is automatically registered when the app loads:
```javascript
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/service-worker.js')
}
```

### Install Prompt (Android/Chrome)
Users will see an install banner after:
- Visiting the site 2+ times
- After 3 seconds on the page
- If they haven't dismissed it in the last 7 days

### iOS Installation
iOS doesn't support the install prompt API, so:
- Users see manual installation instructions
- Instructions appear 5 seconds after page load
- Can be dismissed for 7 days

## 🎯 User Experience Improvements

### What Users Notice:
1. **Faster Loading** - Cached resources load instantly
2. **Works Offline** - Can view cached content without internet
3. **App Icon** - Professional icon on home screen
4. **No Browser UI** - Full-screen app experience
5. **Splash Screen** - Branded loading screen on iOS
6. **Native Feel** - Feels like a real mobile app

### Mobile Optimizations:
- Disabled bounce scroll on iOS
- Removed tap highlight colors
- Added safe area support for notches
- Touch action optimization
- Smooth scrolling enabled

## 🐛 Troubleshooting

### Icons Not Showing
- Ensure all 14 icon files are in `/public` folder
- Clear browser cache and reinstall
- Check browser console for 404 errors

### Service Worker Not Updating
- Hard refresh (Cmd+Shift+R on Mac, Ctrl+Shift+R on Windows)
- Unregister service worker in DevTools > Application > Service Workers
- Clear all site data and reload

### Install Prompt Not Appearing
- On iOS: Manual installation only (no automatic prompt)
- On Android: May need 2+ visits to trigger
- Check if already installed (look for app icon on home screen)

### Offline Mode Not Working
- Check service worker is active (DevTools > Application)
- Ensure you've visited pages at least once (they need to be cached)
- Check browser console for service worker errors

## 🎨 Customization

### Change Theme Color
Edit `/public/manifest.json`:
```json
{
  "theme_color": "#D96F4E",  // Change this color
  "background_color": "#FFFBF7"  // And this one
}
```

### Change App Name
Edit `/public/manifest.json`:
```json
{
  "name": "Hearth - Flatmate Matching",  // Full name
  "short_name": "Hearth"  // Home screen name
}
```

### Modify Cache Strategy
Edit `/public/service-worker.js` to change how content is cached.

## 📱 Testing

### Local Testing:
1. Run `npm run dev` or deploy to staging
2. Open in mobile browser (use ngrok for HTTPS if needed)
3. Try installing to home screen
4. Test offline by disconnecting wifi
5. Verify all features work

### Production Testing:
1. Deploy to your hosting platform
2. PWA requires HTTPS (not http://)
3. Test on real iOS and Android devices
4. Use Chrome DevTools Lighthouse for PWA audit

## 🌟 Next Steps

Your app is now a full PWA! Consider:
- Adding push notifications (requires backend setup)
- Implementing background sync
- Adding more sophisticated caching strategies
- Creating app store presence (via Capacitor/Ionic)

## ❓ Support

If you encounter issues:
1. Check browser console for errors
2. Use Chrome DevTools > Application > Manifest to debug
3. Test in incognito mode to rule out cache issues
4. Ensure all files are uploaded correctly

---

**Congratulations! 🎉** Your Hearth app is now installable on iOS devices and works offline. Users can add it to their home screen and use it just like a native app!
