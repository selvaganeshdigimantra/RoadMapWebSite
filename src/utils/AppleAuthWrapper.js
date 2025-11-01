/**
 * Apple Authentication Wrapper
 * This wrapper safely handles Apple Sign-In for iOS only
 * On Android, it returns mock functions to prevent crashes
 */

import { Platform } from 'react-native';

let AppleAuth = null;

// Try to import Apple Authentication only on iOS
if (Platform.OS === 'ios') {
  try {
    // Note: This will only work on iOS with react-native-apple-authentication installed
    // For Android testing, this will gracefully fail and use mock functions
    AppleAuth = require('react-native-apple-authentication');
  } catch (error) {
    console.log('Apple Authentication not available:', error.message);
  }
}

// Mock functions for Android (always available)
const mockAppleAuth = {
  isSupportedAsync: async () => false,
  signIn: async () => {
    throw new Error('Apple Sign In is only available on iOS devices');
  },
  getCredentialStateForUser: async () => {
    throw new Error('Apple Sign In is only available on iOS devices');
  },
  // Add mock scope constants
  AppleAuthenticationScope: {
    EMAIL: 'EMAIL',
    FULL_NAME: 'FULL_NAME',
  },
};

// Export the real module or mock
export default AppleAuth || mockAppleAuth;

// Export specific functions for convenience
export const isSupported = async () => {
  const module = AppleAuth || mockAppleAuth;
  return module.isSupportedAsync();
};

export const signIn = async (options) => {
  const module = AppleAuth || mockAppleAuth;
  return module.signIn(options);
};

export const getCredentialState = async (userId) => {
  const module = AppleAuth || mockAppleAuth;
  return module.getCredentialStateForUser(userId);
};

