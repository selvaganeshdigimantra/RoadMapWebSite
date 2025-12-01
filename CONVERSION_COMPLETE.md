# React Native to React Web Conversion - Complete Guide

## ✅ Completed Conversions

### Core Infrastructure
- ✅ Created `src/utils/webComponents.js` - All React Native component replacements
- ✅ Created `src/utils/responsive.js` - Responsive utilities
- ✅ Created `src/router/AppRouter.jsx` - React Router navigation
- ✅ Updated `src/App.js` - Uses React Router instead of React Navigation
- ✅ Updated `package.json` - Removed all React Native dependencies

### Components Converted (12/51)
- ✅ ValidatedInput
- ✅ SearchComponent
- ✅ Loader
- ✅ IconAndInfoButton
- ✅ All Tag components (TopicTag, SubtopicTag, StaticTag, FilterTag)
- ✅ MarkdownToolbar
- ✅ CategoryChip
- ✅ BottomTabNavigator (converted to React Router)

### Screens Converted (1/17)
- ✅ AddRoadmapScreen

## 🔄 Remaining Files

### Components (39 remaining)
All files in `src/components/` that still import from 'react-native'

### Screens (16 remaining)
All files in `src/screens/` that still import from 'react-native'

## 📝 Conversion Pattern for Remaining Files

### Step 1: Update Imports
```javascript
// REMOVE:
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput, SafeAreaView, Alert, Platform, Image } from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useFocusEffect, useNavigation, useRoute } from '@react-navigation/native';

// ADD:
import { View, Text, TouchableOpacity, ScrollView, TextInput, SafeAreaView, Alert, Platform, Image } from '../utils/webComponents';
import { wp, hp } from '../utils/responsive';
import { useNavigate, useLocation } from 'react-router-dom';
```

### Step 2: Replace Navigation
```javascript
// REMOVE:
const navigation = useNavigation();
const route = useRoute();
navigation.navigate('ScreenName', { param: value });
const param = route.params?.param;

// ADD:
const navigate = useNavigate();
const location = useLocation();
navigate('/ScreenName', { state: { param: value } });
const param = location.state?.param;
```

### Step 3: Replace StyleSheet
```javascript
// REMOVE:
const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 10,
    borderWidth: 1,
  },
});

// ADD:
const styles = {
  container: {
    flex: 1,
    display: 'flex',
    flexDirection: 'row',
    paddingLeft: 10,
    paddingRight: 10,
    borderWidth: '1px',
    borderStyle: 'solid',
  },
};
```

### Step 4: Update Event Handlers
```javascript
// REMOVE:
<TextInput
  onChangeText={(text) => handleChange(text)}
  onSelectionChange={(e) => {
    const {start, end} = e.nativeEvent.selection;
  }}
/>

// ADD:
<TextInput
  type="text"
  onChange={(e) => handleChange(e.target.value)}
  onSelect={(e) => {
    const start = e.target.selectionStart;
    const end = e.target.selectionEnd;
  }}
/>

// For multiline text, use <textarea> instead:
<textarea
  onChange={(e) => handleChange(e.target.value)}
  onSelect={(e) => {
    const start = e.target.selectionStart;
    const end = e.target.selectionEnd;
  }}
/>
```

### Step 5: Update Image Component
```javascript
// REMOVE:
<Image source={require('./image.png')} />
<Image source={{uri: 'https://...'}} />

// ADD:
<img src={require('./image.png')} alt="description" />
// OR
import { Image } from '../utils/webComponents';
<Image source={require('./image.png')} />
```

### Step 6: Remove React Navigation Hooks
```javascript
// REMOVE:
useFocusEffect(() => { ... });
useLayoutEffect(() => { ... }); // if only used for navigation

// ADD:
useEffect(() => { ... }, []); // if needed
```

### Step 7: Update Style Properties
- `flex: 1` → Keep, but add `display: 'flex'` if using flexDirection
- `flexDirection: 'row'` → Add `display: 'flex'`
- `paddingHorizontal: 10` → `paddingLeft: 10, paddingRight: 10`
- `paddingVertical: 10` → `paddingTop: 10, paddingBottom: 10`
- `borderWidth: 1` → `borderWidth: '1px', borderStyle: 'solid'`
- `elevation: 5` → `boxShadow: '0 2px 5px rgba(0,0,0,0.2)'`
- `numberOfLines={3}` → CSS: `overflow: 'hidden', textOverflow: 'ellipsis', display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical'`

## 🚀 Quick Conversion Script

For each file:
1. Find and replace all imports
2. Replace StyleSheet.create with object
3. Update all event handlers
4. Update navigation calls
5. Fix style properties
6. Test the component

## 📦 Dependencies Removed
- ✅ @react-navigation/*
- ✅ react-native-web
- ✅ react-native-responsive-screen
- ✅ @gorhom/bottom-sheet
- ✅ react-native-gesture-handler
- ✅ react-native-reanimated
- ✅ react-native-safe-area-context
- ✅ react-native-screens
- ✅ react-native-svg (if not using SVGs)

## ✅ Dependencies Added
- ✅ react-router-dom (for navigation)

## 🎯 Next Steps

1. Continue converting remaining components using the pattern above
2. Convert all screen files
3. Test each converted component
4. Update any remaining React Native specific code
5. Remove any unused files

## 📝 Notes

- All components now use web-compatible HTML elements
- Navigation uses React Router instead of React Navigation
- Responsive design uses viewport-based calculations
- All styles are inline objects (no StyleSheet)
- Event handlers use standard web events

