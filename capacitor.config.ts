import type { CapacitorConfig } from '@capacitor/cli';

/**
 * Bundled Native App configuration for PikPok (Android / Play Store).
 *
 * IMPORTANT:
 * - `server.url` is intentionally NOT set.
 * - All HTML, CSS, JS, icons, and bundled assets from `dist/` are packaged
 *   directly inside the Android APK/AAB so PikPok NEVER opens pikpok-1.ai.studio
 *   in a browser or Chrome Custom Tab (0% URL bar, X, Share, or 3 dots).
 * - App code & UI stay strictly version-locked until a new release is uploaded
 *   to Google Play Store (no silent website auto-updates).
 */
const config: CapacitorConfig = {
  appId: 'studio.ai.pikpok.app',
  appName: 'PikPok',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
    cleartext: false,
  },
  android: {
    backgroundColor: '#07060A',
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 900,
      launchAutoHide: true,
      launchFadeOutDuration: 250,
      backgroundColor: '#07060A',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashFullScreen: true,
      splashImmersive: true,
    },
    StatusBar: {
      style: 'DARK',
      backgroundColor: '#07060A',
      overlaysWebView: true,
    },
  },
};

export default config;
