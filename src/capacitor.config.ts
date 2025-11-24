import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hearth.app',
  appName: 'Hearth',
  webDir: 'dist',
  server: {
    // For development with live reload, uncomment these:
    // url: 'http://localhost:5173',
    // cleartext: true
  },
  ios: {
    contentInset: 'always',
    scrollEnabled: true,
    // Use WKWebView for better performance
    preferredContentMode: 'mobile',
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 2000,
      backgroundColor: '#FFFBF7',
      showSpinner: true,
      spinnerColor: '#D96F4E',
    },
    StatusBar: {
      style: 'light',
      backgroundColor: '#D96F4E',
    },
  },
};

export default config;
