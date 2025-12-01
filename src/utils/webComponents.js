// Web-compatible component replacements for React Native components
import React from 'react';

/**
 * Web-compatible View component (replaces react-native View)
 */
export const View = ({ style, children, ...props }) => {
  return (
    <div style={style} {...props}>
      {children}
    </div>
  );
};

/**
 * Web-compatible Text component (replaces react-native Text)
 */
export const Text = ({ style, children, ...props }) => {
  return (
    <span style={style} {...props}>
      {children}
    </span>
  );
};

/**
 * Web-compatible TouchableOpacity component (replaces react-native TouchableOpacity)
 */
export const TouchableOpacity = ({ style, onPress, children, activeOpacity = 0.7, ...props }) => {
  const [isPressed, setIsPressed] = React.useState(false);

  const handleMouseDown = () => setIsPressed(true);
  const handleMouseUp = () => setIsPressed(false);
  const handleMouseLeave = () => setIsPressed(false);

  return (
    <div
      style={{
        ...style,
        cursor: 'pointer',
        opacity: isPressed ? activeOpacity : 1,
        transition: 'opacity 0.2s',
      }}
      onClick={onPress}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Web-compatible SafeAreaView component
 */
export const SafeAreaView = ({ style, children, ...props }) => {
  return (
    <div
      style={{
        ...style,
        paddingTop: 'env(safe-area-inset-top)',
        paddingBottom: 'env(safe-area-inset-bottom)',
        paddingLeft: 'env(safe-area-inset-left)',
        paddingRight: 'env(safe-area-inset-right)',
      }}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Web-compatible ScrollView component
 */
export const ScrollView = ({ style, children, ...props }) => {
  return (
    <div
      style={{
        ...style,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
      {...props}
    >
      {children}
    </div>
  );
};

/**
 * Web-compatible TextInput component
 */
export const TextInput = React.forwardRef(({ style, ...props }, ref) => {
  return <input ref={ref} style={style} {...props} />;
});

TextInput.displayName = 'TextInput';

/**
 * Web-compatible Alert
 */
export const Alert = {
  alert: (title, message, buttons) => {
    if (window.confirm(`${title}\n\n${message || ''}`)) {
      if (buttons && buttons[0] && buttons[0].onPress) {
        buttons[0].onPress();
      }
    } else if (buttons && buttons[1] && buttons[1].onPress) {
      buttons[1].onPress();
    }
  },
  confirm: (title, message) => {
    return window.confirm(`${title}\n\n${message || ''}`);
  },
};

/**
 * Web-compatible Image component
 */
export const Image = ({ source, style, resizeMode = 'cover', ...props }) => {
  const imageSource = typeof source === 'string' ? source : source?.uri || source;
  
  return (
    <img
      src={imageSource}
      style={{
        ...style,
        objectFit: resizeMode === 'contain' ? 'contain' : resizeMode === 'stretch' ? 'fill' : 'cover',
      }}
      {...props}
    />
  );
};

/**
 * Platform detection
 */
export const Platform = {
  OS: 'web',
  select: (obj) => obj.web || obj.default,
};

