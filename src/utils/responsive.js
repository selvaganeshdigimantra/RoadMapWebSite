// Web responsive utilities to replace react-native-responsive-screen

/**
 * Convert percentage to viewport width
 * Similar to widthPercentageToDP from react-native-responsive-screen
 */
export const wp = (percent) => {
  if (typeof window === 'undefined') return 0;
  const width = window.innerWidth;
  return (width * percent) / 100;
};

/**
 * Convert percentage to viewport height
 * Similar to heightPercentageToDP from react-native-responsive-screen
 */
export const hp = (percent) => {
  if (typeof window === 'undefined') return 0;
  const height = window.innerHeight;
  return (height * percent) / 100;
};

/**
 * Get responsive font size
 */
export const fontSize = (size) => {
  if (typeof window === 'undefined') return size;
  const width = window.innerWidth;
  // Base font size scaling
  const scale = width / 375; // iPhone X width as base
  return size * scale;
};

