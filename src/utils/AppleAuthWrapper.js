/**
 * Apple Authentication Wrapper for Web
 * Apple Sign In for web requires additional OAuth setup
 * This provides a web-compatible interface
 */

// Mock functions for web (Apple Sign In web requires OAuth setup)
const mockAppleAuth = {
  isSupportedAsync: async () => false,
  signIn: async () => {
    throw new Error('Apple Sign In for web requires OAuth setup');
  },
  getCredentialStateForUser: async () => {
    throw new Error('Apple Sign In for web requires OAuth setup');
  },
  AppleAuthenticationScope: {
    EMAIL: 'EMAIL',
    FULL_NAME: 'FULL_NAME',
  },
};

// Export mock for web
export default mockAppleAuth;

// Export specific functions
export const isSupported = async () => {
  return false; // Apple Sign In web requires OAuth configuration
};

export const signIn = async (options) => {
  throw new Error('Apple Sign In for web requires OAuth setup. Please use email or Google sign in.');
};

export const getCredentialState = async (userId) => {
  throw new Error('Apple Sign In for web requires OAuth setup');
};
