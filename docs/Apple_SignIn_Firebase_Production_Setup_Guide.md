# Apple Sign-In with Firebase - Production Setup Guide

**Project:** Roadmap Frontend Application  
**Document Version:** 1.0  
**Date:** Nov 2025  

---

## Table of Contents

1. [Executive Summary](#executive-summary)
2. [Prerequisites](#prerequisites)
3. [Firebase Configuration](#firebase-configuration)
4. [Apple Developer Configuration](#apple-developer-configuration)
5. [iOS App Configuration](#ios-app-configuration)
6. [React Native Implementation](#react-native-implementation)
7. [Testing & Verification](#testing--verification)
8. [Cost Analysis](#cost-analysis)
9. [Troubleshooting](#troubleshooting)
10. [Appendix](#appendix)

---

## Executive Summary

This document provides complete step-by-step instructions for configuring **Apple Sign-In (Sign in with Apple)** with **Firebase Authentication** for production deployment in the Roadmap React Native application.

### Key Highlights:
- ✅ **Platform Support:** iOS only (Apple Sign-In is iOS-exclusive)
- ✅ **Firebase Integration:** Seamless authentication flow
- ✅ **Production Ready:** Complete configuration for live deployment
- ✅ **Cost Effective:** Free tier available with Firebase Spark Plan

### Implementation Status:
- ✅ React Native code implementation completed
- ✅ Apple Sign-In UI components integrated
- ✅ Firebase Authentication configured
- ⚠️ **Production setup required** (as per this guide)

---

## Prerequisites

### 1. Required Accounts

#### Apple Developer Account
- **Cost:** $99/year (Individual) or $299/year (Enterprise)
- **Required for:** Apple Sign-In configuration
- **Link:** [developer.apple.com](https://developer.apple.com)

#### Firebase Account
- **Cost:** Free (Spark Plan) - See [Cost Analysis](#cost-analysis)
- **Required for:** Authentication backend
- **Link:** [console.firebase.google.com](https://console.firebase.google.com)

#### Google Cloud Account
- **Cost:** Free (linked to Firebase)
- **Required for:** OAuth client configuration
- **Link:** [console.cloud.google.com](https://console.cloud.google.com)

### 2. Development Requirements

#### Hardware
- ✅ Mac computer (for iOS development and testing)
- ✅ iPhone/iPad device (iOS 13.0+ for Apple Sign-In)
- ⚠️ **Note:** Apple Sign-In cannot be tested on Android devices or simulators

#### Software
- ✅ Xcode 12.0 or later
- ✅ CocoaPods installed
- ✅ Node.js 18+ and npm
- ✅ React Native 0.73.1
- ✅ React Native CLI

### 3. Application Requirements

#### iOS Bundle Identifier
- **Current:** `com.roadmap.Roadmap` (as per `GoogleService-Info.plist`)
- **Action Required:** Verify and match in Firebase Console

#### Firebase Project
- **Current Project ID:** `roadmap-464bc`
- **Current Project Number:** `947241293509`

---

## Firebase Configuration

### Step 1: Create/Verify Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Select existing project: **roadmap-464bc** OR create new production project
3. Navigate to **Project Settings** → **General**

### Step 2: Add iOS App to Firebase

1. In Firebase Console, click **"Add app"** → Select **iOS**
2. Enter iOS Bundle ID: `com.roadmap.Roadmap`
3. Enter App nickname (optional): "Roadmap iOS"
4. Enter App Store ID (optional, if published)
5. Click **"Register app"**
6. Download `GoogleService-Info.plist`
7. **Replace** existing file at: `ios/GoogleService-Info.plist`

### Step 3: Enable Apple Sign-In in Firebase

1. Navigate to **Authentication** → **Sign-in method**
2. Click on **"Apple"** provider
3. Toggle **Enable** to ON
4. Enter Service ID (from Apple Developer Console - see next section)
5. Enter Apple Team ID (10-character alphanumeric ID from Apple Developer)
6. Enter Key ID (from Apple Private Key - see Apple Developer section)
7. Enter Private Key (download .p8 file from Apple Developer)
8. Click **"Save"**

### Step 4: Firebase Authentication Configuration

#### Configure OAuth Redirect URLs
1. Go to **Authentication** → **Settings** → **Authorized domains**
2. Ensure these domains are added:
   - `your-project-id.firebaseapp.com`
   - `your-project-id.web.app`

#### Configure OAuth Consent Screen (if using Google Sign-In)
- This is already configured for Google Sign-In
- No additional action needed for Apple Sign-In

---

## Apple Developer Configuration

### Step 1: Create App ID

1. Go to [Apple Developer Portal](https://developer.apple.com/account/)
2. Navigate to **Certificates, Identifiers & Profiles**
3. Click **Identifiers** → **+** button
4. Select **App IDs** → **Continue**
5. Select **App** → **Continue**
6. Enter Description: "Roadmap App"
7. Enter Bundle ID: `com.roadmap.Roadmap` (must match Firebase)
8. Under **Capabilities**, enable:
   - ✅ **Sign in with Apple** (Required)
9. Click **Continue** → **Register**

### Step 2: Create Service ID (for Firebase)

1. In Apple Developer Portal, go to **Identifiers** → **+**
2. Select **Services IDs** → **Continue**
3. Enter Description: "Roadmap Firebase Auth"
4. Enter Identifier: `com.roadmap.Roadmap.firebase` (recommended format)
5. Click **Continue** → **Register**
6. Click on the created Service ID
7. Check **"Sign in with Apple"** → **Configure**
8. Select Primary App ID: `com.roadmap.Roadmap`
9. Add **Return URLs:**
   - `https://roadmap-464bc.firebaseapp.com/__/auth/handler`
   - `https://roadmap-464bc.web.app/__/auth/handler`
   - Replace `roadmap-464bc` with your actual Firebase project ID
10. Click **Save** → **Continue** → **Register**

### Step 3: Create Private Key for Apple Sign-In

1. Go to **Keys** section in Apple Developer Portal
2. Click **+** to create new key
3. Enter Key Name: "Roadmap Apple Sign-In Key"
4. Enable **"Sign in with Apple"** checkbox
5. Click **Configure** → Select Primary App ID: `com.roadmap.Roadmap`
6. Click **Save** → **Continue** → **Register**
7. **IMPORTANT:** Download the `.p8` key file immediately (cannot download again)
8. Note the **Key ID** (10-character alphanumeric)
9. Note your **Team ID** (found at top-right of Apple Developer Portal)

### Step 4: Enable Sign in with Apple Capability in Xcode

1. Open `ios/roadmap.xcworkspace` in Xcode
2. Select project in Navigator → Select **roadmap** target
3. Go to **Signing & Capabilities** tab
4. Click **+ Capability**
5. Add **"Sign in with Apple"**
6. Ensure **Bundle Identifier** matches: `com.roadmap.Roadmap`

---

## iOS App Configuration

### Step 1: Install React Native Apple Authentication

```bash
cd ios
pod install
cd ..
```

**Note:** The package `react-native-apple-authentication` should already be in dependencies. If not:

```bash
npm install react-native-apple-authentication --save
```

### Step 2: Update Info.plist

Ensure `ios/roadmap/Info.plist` contains:

```xml
<key>CFBundleIdentifier</key>
<string>com.roadmap.Roadmap</string>
```

### Step 3: Update AppDelegate

Verify `ios/roadmap/AppDelegate.mm` has Firebase initialization:

```objc
#import <Firebase.h>

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  if ([FIRApp defaultApp] == nil) {
    [FIRApp configure];
  }
  // ... rest of code
}
```

### Step 4: Minimum iOS Version

Ensure `ios/Podfile` has:

```ruby
platform :ios, '13.0'  # Apple Sign-In requires iOS 13.0+
```

---

## React Native Implementation

### Current Implementation Status

✅ **Already Implemented:**

1. **Apple Authentication Wrapper** (`src/utils/AppleAuthWrapper.js`)
   - Platform-specific handling (iOS only)
   - Mock functions for Android

2. **Login Screen Integration** (`src/screens/LoginScreen.js`)
   - `handleLoginWithAppleSign()` function
   - Firebase credential creation
   - Error handling

3. **Signup Screen Integration** (`src/screens/SignupScreen.js`)
   - `handleLoginWithAppleSign()` function
   - Same Firebase flow as login

### Code Verification Checklist

✅ Verify these files exist and are correctly implemented:

- [x] `src/utils/AppleAuthWrapper.js` - Apple Auth wrapper
- [x] `src/screens/LoginScreen.js` - Login with Apple button
- [x] `src/screens/SignupScreen.js` - Sign up with Apple button
- [x] `ios/GoogleService-Info.plist` - Firebase config (update from console)
- [x] `ios/roadmap/Info.plist` - Bundle identifier

### Production Configuration Values

Update the following in your code after Firebase/Apple setup:

#### 1. Firebase Project ID
- Location: `ios/GoogleService-Info.plist`
- Key: `PROJECT_ID`
- Value: `roadmap-464bc` (or your production project ID)

#### 2. Apple Service ID
- Location: Firebase Console → Authentication → Sign-in method → Apple
- Value: `com.roadmap.Roadmap.firebase` (from Apple Developer Portal)

#### 3. Bundle Identifier
- Location: `ios/roadmap.xcodeproj` → Target → General
- Value: `com.roadmap.Roadmap`

---

## Testing & Verification

### Pre-Production Testing Checklist

#### 1. Development Testing (Required Mac + iPhone)

- [ ] Build iOS app on physical device (not simulator)
- [ ] Test Apple Sign-In on Login screen
- [ ] Test Apple Sign-In on Signup screen
- [ ] Verify Firebase user creation
- [ ] Test user authentication persistence
- [ ] Test error handling (user cancellation)

#### 2. Firebase Console Verification

- [ ] Go to Firebase Console → Authentication → Users
- [ ] Verify new users appear after Apple Sign-In
- [ ] Check user metadata (provider: apple.com)

#### 3. Apple Developer Portal Verification

- [ ] Service ID configuration matches Firebase
- [ ] Return URLs are correct
- [ ] Private key is downloaded and stored securely

### Testing Commands

```bash
# Clean build
cd ios
rm -rf Pods Podfile.lock
pod install
cd ..

# Build for device
npx react-native run-ios --device "Your iPhone Name"

# Or build from Xcode
open ios/roadmap.xcworkspace
```

### Expected Behavior

1. User taps "Sign in with Apple" button
2. Apple authentication sheet appears
3. User authenticates with Face ID/Touch ID/Password
4. User grants permission for email/name (first time only)
5. Firebase creates/authenticates user
6. User is redirected to Home screen
7. User data persists in Firebase

### Error Scenarios to Test

- ✅ User cancels Apple Sign-In → No error (silent fail)
- ✅ Network error → Show error message
- ✅ Invalid configuration → Console error logs

---

## Cost Analysis

### Firebase Pricing (Authentication)

#### Spark Plan (Free Tier)
- ✅ **50,000 MAU (Monthly Active Users)** - FREE
- ✅ Unlimited authentication methods
- ✅ Unlimited API calls
- ✅ 99.95% uptime SLA

#### Blaze Plan (Pay-as-you-go)
- **Cost:** $0.0055 per verification
- **Cost:** $0.0055 per user creation
- **Free Tier:** First 50,000 MAU still free
- **Additional:** $0.0055 per user beyond 50,000

#### Estimated Monthly Cost (Example)

| Monthly Active Users | Spark Plan Cost | Blaze Plan Cost |
|---------------------|-----------------|-----------------|
| 10,000 | $0 | $0 |
| 50,000 | $0 | $0 |
| 100,000 | N/A | $275 |
| 500,000 | N/A | $2,475 |

**Recommendation:** Start with **Spark Plan (Free)**. Upgrade to Blaze Plan only when exceeding 50,000 MAU.

### Apple Developer Program Cost

- **Individual/Organization:** $99/year
- **Enterprise:** $299/year
- **Required for:** Apple Sign-In capability

### Total First-Year Cost Estimate

| Item | Cost |
|------|------|
| Firebase Spark Plan | $0 |
| Apple Developer Program | $99/year |
| **Total** | **$99/year** |

**Ongoing Costs:**
- Firebase: $0 (if under 50,000 MAU)
- Apple Developer: $99/year (recurring)

---

## Troubleshooting

### Common Issues & Solutions

#### Issue 1: "Apple Sign In is not supported on this device"
**Cause:** Testing on Android device or iOS Simulator  
**Solution:** Apple Sign-In only works on physical iOS devices (iOS 13.0+)

#### Issue 2: "Invalid client configuration"
**Cause:** Service ID or Return URLs mismatch  
**Solution:** 
- Verify Service ID in Firebase Console matches Apple Developer Portal
- Ensure Return URLs in Apple Developer Portal match Firebase domain

#### Issue 3: "Missing required entitlement"
**Cause:** Sign in with Apple capability not enabled in Xcode  
**Solution:**
- Open Xcode → Select target → Signing & Capabilities
- Add "Sign in with Apple" capability

#### Issue 4: "No identity token"
**Cause:** Apple authentication failed  
**Solution:**
- Check Apple Developer Portal configuration
- Verify bundle identifier matches
- Test on physical iOS device

#### Issue 5: Firebase Authentication Error
**Cause:** Firebase Apple provider not configured  
**Solution:**
- Go to Firebase Console → Authentication → Sign-in method
- Enable Apple provider
- Enter Service ID, Team ID, Key ID, and Private Key

### Debug Commands

```bash
# Check Firebase configuration
cat ios/GoogleService-Info.plist

# Verify bundle identifier
grep -r "PRODUCT_BUNDLE_IDENTIFIER" ios/

# Check CocoaPods installation
cd ios && pod install && cd ..

# View Xcode logs
# Open Xcode → Window → Devices and Simulators → Select device → View logs
```

### Support Resources

- [Firebase Apple Auth Documentation](https://firebase.google.com/docs/auth/ios/apple)
- [Apple Sign in with Apple Documentation](https://developer.apple.com/sign-in-with-apple/)
- [React Native Apple Authentication](https://github.com/invertase/react-native-apple-authentication)

---

## Appendix

### A. Current Firebase Configuration

**Project ID:** `roadmap-464bc`  
**Project Number:** `947241293509`  
**Storage Bucket:** `roadmap-464bc.appspot.com`

**Android Package:** `com.roadmap.roadmap`  
**iOS Bundle ID:** `com.roadmap.Roadmap` (verify in production)

### B. Required Files Checklist

- [ ] `ios/GoogleService-Info.plist` (download from Firebase Console)
- [ ] `.p8` private key file (from Apple Developer Portal - store securely)
- [ ] Key ID (10 characters)
- [ ] Team ID (10 characters)
- [ ] Service ID (e.g., `com.roadmap.Roadmap.firebase`)

### C. Configuration Values Summary

| Configuration | Location | Value |
|--------------|----------|-------|
| Firebase Project ID | Firebase Console | `roadmap-464bc` |
| iOS Bundle ID | Xcode / Info.plist | `com.roadmap.Roadmap` |
| Apple Service ID | Apple Developer Portal | `com.roadmap.Roadmap.firebase` |
| Apple Team ID | Apple Developer Portal | (10 characters) |
| Apple Key ID | Apple Developer Portal | (10 characters) |
| Private Key | Apple Developer Portal | (Downloaded .p8 file) |

### D. Security Best Practices

1. **Never commit** `.p8` private key to version control
2. **Store** Apple private key in secure password manager
3. **Restrict** Firebase API keys (if possible) to specific domains
4. **Enable** Firebase App Check for production (recommended)
5. **Monitor** Firebase Authentication logs for suspicious activity

### E. Production Deployment Checklist

#### Before Going Live:
- [ ] All configuration values verified
- [ ] Apple Sign-In tested on physical iOS device
- [ ] Firebase Console → Authentication → Users tested
- [ ] Error handling tested (cancellation, network errors)
- [ ] Privacy policy updated (if required by Apple)
- [ ] Terms of service updated
- [ ] Firebase billing alert set up (if using Blaze Plan)

#### Post-Deployment Monitoring:
- [ ] Monitor Firebase Console → Authentication → Users (daily)
- [ ] Check Firebase Console → Analytics → Events
- [ ] Review error logs in Firebase Console
- [ ] Monitor Apple Developer Portal → App Store Connect (if published)

---

## Document Information

**Author:** Development Team  
**Last Updated:** December 2024  
**Version:** 1.0  
**Status:** Production Ready

---

## Contact & Support

For technical support or questions regarding this implementation:

- **Firebase Support:** [Firebase Support](https://firebase.google.com/support)
- **Apple Developer Support:** [Apple Developer Support](https://developer.apple.com/support/)
- **React Native Apple Auth Issues:** [GitHub Issues](https://github.com/invertase/react-native-apple-authentication/issues)

---

**END OF DOCUMENT**
