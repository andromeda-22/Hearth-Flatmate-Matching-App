# 📱 Native iOS Features Examples

This guide shows you how to use native iOS features in your Hearth app using Capacitor plugins.

---

## Already Configured

These features are already set up in your app:

### ✅ Status Bar

```typescript
// Already configured in src/main.tsx
import { StatusBar, Style } from '@capacitor/status-bar';

// Set status bar color
await StatusBar.setBackgroundColor({ color: '#D96F4E' });

// Set status bar style
await StatusBar.setStyle({ style: Style.Light });

// Hide/show status bar
await StatusBar.hide();
await StatusBar.show();
```

### ✅ Splash Screen

```typescript
// Already configured in src/main.tsx
import { SplashScreen } from '@capacitor/splash-screen';

// Hide splash screen
await SplashScreen.hide();

// Show splash screen
await SplashScreen.show({
  showDuration: 2000,
  autoHide: true,
});
```

### ✅ Haptic Feedback

```typescript
import { Haptics, ImpactStyle, NotificationType } from '@capacitor/haptics';

// Light tap feedback
await Haptics.impact({ style: ImpactStyle.Light });

// Medium tap feedback
await Haptics.impact({ style: ImpactStyle.Medium });

// Heavy tap feedback
await Haptics.impact({ style: ImpactStyle.Heavy });

// Success notification
await Haptics.notification({ type: NotificationType.Success });

// Warning notification
await Haptics.notification({ type: NotificationType.Warning });

// Error notification
await Haptics.notification({ type: NotificationType.Error });

// Selection changed (like picker)
await Haptics.selectionChanged();

// Vibrate
await Haptics.vibrate();
```

### ✅ Keyboard

```typescript
import { Keyboard } from '@capacitor/keyboard';

// Show keyboard
await Keyboard.show();

// Hide keyboard
await Keyboard.hide();

// Listen for keyboard events
Keyboard.addListener('keyboardWillShow', info => {
  console.log('Keyboard height:', info.keyboardHeight);
});

Keyboard.addListener('keyboardWillHide', () => {
  console.log('Keyboard hiding');
});

// Set keyboard style (light/dark)
await Keyboard.setStyle({ style: 'dark' });

// Configure behavior
await Keyboard.setResizeMode({ mode: 'native' });
```

---

## Optional Features (Add As Needed)

### 📷 Camera

**Install:**
```bash
npm install @capacitor/camera
npx cap sync ios
```

**Usage in Hearth - Profile Photo:**
```typescript
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';

// In MyProfilePage or SignUpPage
const handleChangePhoto = async () => {
  try {
    const photo = await Camera.getPhoto({
      quality: 90,
      allowEditing: true,
      resultType: CameraResultType.DataUrl, // or Uri
      source: CameraSource.Prompt, // Shows "Camera" or "Photos" options
    });

    // photo.dataUrl contains base64 image
    const imageUrl = photo.dataUrl;
    
    // Upload to Supabase
    const { data, error } = await supabase.storage
      .from('profile-photos')
      .upload(`${userId}.jpg`, imageUrl);

    if (!error) {
      console.log('Photo uploaded!');
    }
  } catch (error) {
    console.log('User cancelled or error:', error);
  }
};

// For photo verification
const handlePhotoVerification = async () => {
  const photo = await Camera.getPhoto({
    quality: 95,
    allowEditing: false,
    resultType: CameraResultType.DataUrl,
    source: CameraSource.Camera, // Force camera
  });
  
  // Send to verification endpoint
  await submitPhotoVerification(photo.dataUrl);
};
```

---

### 📍 Geolocation

**Install:**
```bash
npm install @capacitor/geolocation
npx cap sync ios
```

**Add to Info.plist** (ios/App/App/Info.plist):
```xml
<key>NSLocationWhenInUseUsageDescription</key>
<string>Hearth needs your location to show nearby flatmates</string>
```

**Usage in Hearth - Location-based Matching:**
```typescript
import { Geolocation } from '@capacitor/geolocation';

// In MatchesPage or PreferenceForm
const getCurrentLocation = async () => {
  try {
    const position = await Geolocation.getCurrentPosition();
    
    return {
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    };
  } catch (error) {
    console.log('Location permission denied');
    return null;
  }
};

// Filter matches by distance
const filterByLocation = async () => {
  const userLocation = await getCurrentLocation();
  
  if (userLocation) {
    const { data } = await supabase.rpc('nearby_users', {
      lat: userLocation.lat,
      lng: userLocation.lng,
      radius_km: 10,
    });
    
    return data;
  }
};

// Watch position for real-time updates
const watchId = await Geolocation.watchPosition({}, (position, err) => {
  if (position) {
    console.log('New position:', position.coords);
  }
});

// Stop watching
await Geolocation.clearWatch({ id: watchId });
```

---

### 🔔 Push Notifications

**Install:**
```bash
npm install @capacitor/push-notifications
npx cap sync ios
```

**Usage in Hearth - Message Notifications:**
```typescript
import { PushNotifications } from '@capacitor/push-notifications';

// Initialize notifications
const initPushNotifications = async () => {
  // Request permission
  const permission = await PushNotifications.requestPermissions();
  
  if (permission.receive === 'granted') {
    // Register with Apple Push Notification service
    await PushNotifications.register();
  }
  
  // On successful registration
  PushNotifications.addListener('registration', (token) => {
    console.log('Push token:', token.value);
    
    // Save token to Supabase for this user
    await supabase
      .from('users')
      .update({ push_token: token.value })
      .eq('id', userId);
  });
  
  // When notification is received
  PushNotifications.addListener('pushNotificationReceived', (notification) => {
    console.log('Notification received:', notification);
    
    // Show in-app notification
    toast(`New message from ${notification.data.senderName}`);
  });
  
  // When notification is tapped
  PushNotifications.addListener('pushNotificationActionPerformed', (notification) => {
    console.log('Notification tapped:', notification);
    
    // Navigate to chat
    const conversationId = notification.notification.data.conversationId;
    navigateToChat(conversationId);
  });
};

// Send notification from backend
// (Supabase Edge Function)
const sendMessageNotification = async (recipientId: string, message: string) => {
  const { data: recipient } = await supabase
    .from('users')
    .select('push_token')
    .eq('id', recipientId)
    .single();
    
  if (recipient?.push_token) {
    // Send via Apple Push Notification Service
    await sendAPNS({
      token: recipient.push_token,
      title: 'New Message',
      body: message,
      data: { conversationId: 'abc123' },
    });
  }
};
```

---

### 📤 Share

**Install:**
```bash
npm install @capacitor/share
npx cap sync ios
```

**Usage in Hearth - Share Profile:**
```typescript
import { Share } from '@capacitor/share';

// In MatchDetailPage
const handleShareProfile = async (matchId: string, matchName: string) => {
  try {
    await Share.share({
      title: `Check out ${matchName} on Hearth`,
      text: `I found a potential flatmate on Hearth! Compatibility: 85%`,
      url: `https://hearth.app/match/${matchId}`,
      dialogTitle: 'Share this match',
    });
  } catch (error) {
    console.log('User cancelled share');
  }
};

// Share app
const handleShareApp = async () => {
  await Share.share({
    title: 'Hearth - Find Your Perfect Flatmate',
    text: 'Join me on Hearth to find compatible roommates!',
    url: 'https://hearth.app',
  });
};
```

---

### 🔒 Biometric Authentication

**Install:**
```bash
npm install @capacitor-community/biometric
npx cap sync ios
```

**Usage in Hearth - Secure Login:**
```typescript
import { BiometricAuth } from '@capacitor-community/biometric';

// Check if biometrics available
const checkBiometrics = async () => {
  const result = await BiometricAuth.checkBiometry();
  
  if (result.isAvailable) {
    console.log('Type:', result.biometryType); // 'touchId' or 'faceId'
  }
};

// Authenticate with Face ID / Touch ID
const authenticateWithBiometrics = async () => {
  try {
    await BiometricAuth.authenticate({
      reason: 'Unlock Hearth',
      title: 'Biometric Authentication',
      subtitle: 'Use Face ID to access your account',
      description: 'Place your face within the frame',
    });
    
    // Success - user authenticated
    console.log('Authenticated!');
    
    // Auto-login user
    await loginUser();
    
  } catch (error) {
    console.log('Authentication failed');
  }
};

// In LoginPage - offer biometric login
const LoginPage = () => {
  const [biometricsAvailable, setBiometricsAvailable] = useState(false);
  
  useEffect(() => {
    checkBiometrics().then(result => {
      setBiometricsAvailable(result.isAvailable);
    });
  }, []);
  
  return (
    <div>
      {/* Regular login */}
      <Button onClick={handleEmailLogin}>Login with Email</Button>
      
      {/* Biometric login */}
      {biometricsAvailable && (
        <Button onClick={authenticateWithBiometrics}>
          Login with Face ID
        </Button>
      )}
    </div>
  );
};
```

---

### 📁 File System

**Install:**
```bash
npm install @capacitor/filesystem
npx cap sync ios
```

**Usage in Hearth - Cache Data:**
```typescript
import { Filesystem, Directory } from '@capacitor/filesystem';

// Save user preferences locally
const savePreferencesLocally = async (preferences: any) => {
  await Filesystem.writeFile({
    path: 'preferences.json',
    data: JSON.stringify(preferences),
    directory: Directory.Data,
  });
};

// Load preferences
const loadPreferencesLocally = async () => {
  try {
    const file = await Filesystem.readFile({
      path: 'preferences.json',
      directory: Directory.Data,
    });
    
    return JSON.parse(file.data as string);
  } catch (error) {
    return null;
  }
};

// Download match data for offline
const cacheMatchData = async (matches: any[]) => {
  await Filesystem.writeFile({
    path: 'cached-matches.json',
    data: JSON.stringify(matches),
    directory: Directory.Cache,
  });
};

// Save image from camera
const saveImage = async (base64Image: string) => {
  const fileName = `photo-${Date.now()}.jpg`;
  
  await Filesystem.writeFile({
    path: fileName,
    data: base64Image,
    directory: Directory.Documents,
  });
  
  return fileName;
};
```

---

### 📱 App Info

**Install:**
```bash
npm install @capacitor/app
npx cap sync ios
```

**Usage in Hearth - Settings Page:**
```typescript
import { App } from '@capacitor/app';

// In SettingsPage
const getAppInfo = async () => {
  const info = await App.getInfo();
  
  return {
    version: info.version,
    build: info.build,
    id: info.id,
  };
};

// Listen for app state changes
App.addListener('appStateChange', ({ isActive }) => {
  console.log('App state changed. Is active?', isActive);
  
  if (isActive) {
    // App came to foreground - refresh data
    refreshMatches();
  }
});

// Handle deep links
App.addListener('appUrlOpen', data => {
  console.log('App opened with URL:', data.url);
  
  // Handle Hearth deep links
  // e.g., hearth://match/123
  if (data.url.includes('match/')) {
    const matchId = data.url.split('match/')[1];
    navigateToMatch(matchId);
  }
});

// Exit app (use sparingly)
const exitApp = async () => {
  await App.exitApp();
};
```

---

### 🌐 Network Status

**Install:**
```bash
npm install @capacitor/network
npx cap sync ios
```

**Usage in Hearth - Offline Mode:**
```typescript
import { Network } from '@capacitor/network';

// Check current status
const checkNetworkStatus = async () => {
  const status = await Network.getStatus();
  
  console.log('Connected:', status.connected);
  console.log('Connection type:', status.connectionType); // wifi, cellular, none
};

// Listen for network changes
Network.addListener('networkStatusChange', status => {
  console.log('Network status changed:', status.connected);
  
  if (!status.connected) {
    // Show offline indicator
    showOfflineMessage();
    
    // Load cached data
    loadCachedMatches();
  } else {
    // Back online - sync data
    syncWithBackend();
  }
});

// In OfflineIndicator component
const OfflineIndicator = () => {
  const [isOnline, setIsOnline] = useState(true);
  
  useEffect(() => {
    Network.getStatus().then(status => {
      setIsOnline(status.connected);
    });
    
    Network.addListener('networkStatusChange', status => {
      setIsOnline(status.connected);
    });
  }, []);
  
  if (isOnline) return null;
  
  return (
    <div className="offline-banner">
      You're offline. Using cached data.
    </div>
  );
};
```

---

## Example: Complete Profile Photo Feature

Here's a complete example using multiple native features:

```typescript
// components/ProfilePhotoUpload.tsx
import React, { useState } from 'react';
import { Camera, CameraResultType, CameraSource } from '@capacitor/camera';
import { Haptics, ImpactStyle } from '@capacitor/haptics';
import { Share } from '@capacitor/share';
import { supabase } from '../utils/supabase/client';
import { Button } from './hearth/Button';

export const ProfilePhotoUpload = ({ userId }: { userId: string }) => {
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const takePhoto = async () => {
    try {
      // Haptic feedback when button pressed
      await Haptics.impact({ style: ImpactStyle.Light });

      // Open camera
      const photo = await Camera.getPhoto({
        quality: 90,
        allowEditing: true,
        resultType: CameraResultType.DataUrl,
        source: CameraSource.Prompt, // Camera or Photos
      });

      if (photo.dataUrl) {
        setUploading(true);
        
        // Convert base64 to blob
        const response = await fetch(photo.dataUrl);
        const blob = await response.blob();

        // Upload to Supabase Storage
        const fileName = `${userId}-${Date.now()}.jpg`;
        const { data, error } = await supabase.storage
          .from('profile-photos')
          .upload(fileName, blob);

        if (error) throw error;

        // Get public URL
        const { data: urlData } = supabase.storage
          .from('profile-photos')
          .getPublicUrl(fileName);

        // Update user profile
        await supabase
          .from('users')
          .update({ photo_url: urlData.publicUrl })
          .eq('id', userId);

        setPhotoUrl(urlData.publicUrl);
        
        // Success haptic
        await Haptics.notification({ type: 'SUCCESS' });
        
        setUploading(false);
      }
    } catch (error) {
      console.error('Photo upload failed:', error);
      // Error haptic
      await Haptics.notification({ type: 'ERROR' });
      setUploading(false);
    }
  };

  const shareProfile = async () => {
    if (!photoUrl) return;
    
    await Haptics.impact({ style: ImpactStyle.Light });
    
    await Share.share({
      title: 'My Hearth Profile',
      text: 'Check out my profile on Hearth!',
      url: `https://hearth.app/profile/${userId}`,
    });
  };

  return (
    <div className="space-y-4">
      {photoUrl && (
        <img src={photoUrl} alt="Profile" className="w-32 h-32 rounded-full" />
      )}
      
      <Button onClick={takePhoto} disabled={uploading}>
        {uploading ? 'Uploading...' : 'Take Photo'}
      </Button>
      
      {photoUrl && (
        <Button onClick={shareProfile} variant="outline">
          Share Profile
        </Button>
      )}
    </div>
  );
};
```

---

## Platform Detection

Check if running as native app or web:

```typescript
import { Capacitor } from '@capacitor/core';

// Check if native
if (Capacitor.isNativePlatform()) {
  // Running in iOS or Android
  console.log('Native app');
} else {
  // Running in web browser
  console.log('Web app');
}

// Get specific platform
const platform = Capacitor.getPlatform();
console.log('Platform:', platform); // 'ios', 'android', or 'web'

// Platform-specific code
if (platform === 'ios') {
  // iOS-specific features
  setupFaceID();
} else if (platform === 'web') {
  // Web-specific features
  setupPWA();
}

// Check plugin availability
if (Capacitor.isPluginAvailable('Camera')) {
  // Camera plugin is installed
  console.log('Camera available');
}
```

---

## Best Practices

### 1. Always Check Permissions

```typescript
import { Camera } from '@capacitor/camera';

const requestCameraPermission = async () => {
  const permission = await Camera.requestPermissions();
  
  if (permission.camera === 'granted') {
    return true;
  } else {
    alert('Camera permission denied');
    return false;
  }
};
```

### 2. Handle Errors Gracefully

```typescript
try {
  const photo = await Camera.getPhoto({...});
} catch (error) {
  if (error.message === 'User cancelled') {
    // User hit cancel - don't show error
    return;
  }
  // Show error to user
  toast.error('Failed to take photo');
}
```

### 3. Provide Fallbacks

```typescript
const takePhoto = async () => {
  if (Capacitor.isNativePlatform()) {
    // Use native camera
    return await Camera.getPhoto({...});
  } else {
    // Use web file input
    return await webFilePicker();
  }
};
```

### 4. Test on Real Device

Simulator limitations:
- ❌ No camera
- ❌ No push notifications
- ✅ Most other features work

---

## Resources

- [Capacitor Plugins](https://capacitorjs.com/docs/plugins) - Official plugin docs
- [Community Plugins](https://github.com/capacitor-community) - More plugins
- [Plugin Development](https://capacitorjs.com/docs/plugins/creating-plugins) - Build your own

---

Ready to add native features to your Hearth app! 🚀
