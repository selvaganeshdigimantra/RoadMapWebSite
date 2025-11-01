module.exports = {
  project: {
    ios: {},
    android: {},
  },
  assets: ['./assets/fonts'],
  dependencies: {
    // Exclude Apple Authentication from Android (iOS-only library)
    'react-native-apple-authentication': {
      platforms: {
        android: null, // disable Android platform, leaving only iOS
      },
    },
    '@invertase/react-native-apple-authentication': {
      platforms: {
        android: null, // disable Android platform, leaving only iOS
      },
    },
  },
};
