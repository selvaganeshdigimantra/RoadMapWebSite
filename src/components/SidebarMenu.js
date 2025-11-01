import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Animated,
  Easing,
  Modal,
  TouchableWithoutFeedback,
  Platform,
  BackHandler,
  Image,
} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useDispatch } from 'react-redux';
import Colors from '../utils/Colors';
import SignOutFirebase from '../utils/AuthSignOutFirebase';

// ✅ PNG imports (used as images)
import RoadmapLogo from '../../assets/Icons/Frame.png';
import CrossIcon from '../../assets/Icons/Bookmark.png';
import BookmarkFilledIcon from '../../assets/Icons/User.png';
import UserProfileIcon from '../../assets/Icons/Document.png';
import ThreeDots from '../../assets/Icons/Logout.png';
import Close from '../../assets/Icons/Close.png';

const { width: screenWidth } = Dimensions.get('window');
const PANEL_WIDTH = Math.round(screenWidth * 0.7);
const RADIUS = 0;

function SidebarMenu({ isVisible, onClose, navigation }) {
  const dispatch = useDispatch();
  const insets = useSafeAreaInsets();

  const slideAnim = useRef(new Animated.Value(PANEL_WIDTH)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // Slide and fade animations
  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: isVisible ? 0 : PANEL_WIDTH,
        duration: 300,
        easing: Easing.out(Easing.cubic),
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: isVisible ? 0.5 : 0,
        duration: 250,
        useNativeDriver: true,
      }),
    ]).start();
  }, [isVisible]);

  // Handle Android back button to close sidebar
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (isVisible) {
        onClose?.();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [isVisible]);

  const handleLogout = () => {
    SignOutFirebase(dispatch);
    onClose?.();
  };

  const handleMenuPress = (screenName) => {
    if (screenName) navigation?.navigate?.(screenName);
    onClose?.();
  };

  // ✅ Use <Image /> for PNG icons
  const menuItems = [
    {
      id: 1,
      title: 'My Roadmaps',
      icon: RoadmapLogo,
      screenName: 'MyRoadmapsScreen',
    },
    {
      id: 2,
      title: 'Saved Roadmaps',
      icon: CrossIcon,
      screenName: 'SavedRoadmapsScreen',
    },
    {
      id: 3,
      title: 'Help Center',
      icon: BookmarkFilledIcon,
      screenName: 'HelpCenterScreen',
    },
    {
      id: 4,
      title: 'Privacy Policy',
      icon: UserProfileIcon,
      screenName: 'PrivacyPolicyScreen',
    },
  ];

  return (
    <Modal
      visible={isVisible}
      transparent
      statusBarTranslucent
      animationType="none"
      presentationStyle="overFullScreen"
      onRequestClose={onClose}>
      {/* Dim background */}
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View style={[styles.backdrop, { opacity: fadeAnim }]} />
      </TouchableWithoutFeedback>

      {/* Sidebar sliding panel */}
      <Animated.View
        style={[
          styles.sidebar,
          { transform: [{ translateX: slideAnim }], width: PANEL_WIDTH },
        ]}>
        {/* Header */}
        <View style={[styles.header, { paddingTop: insets.top + hp('3%') }]}>
          <Text style={styles.menuTitle}>Menu</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
             <Image
               source={Close}
               style={{ width: 24, height: 24 }}
               resizeMode="contain"
             />
          </TouchableOpacity>
        </View>

        {/* Menu items */}
        <View style={styles.menuItems}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.screenName)}
              activeOpacity={0.7}>
              <View style={styles.menuItemContent}>
                 <Image
                   source={item.icon}
                   style={{
                     width: 20,
                     height: 20,
                     marginRight: wp('4%'),
                   }}
                   resizeMode="contain"
                 />
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          ))}

          {/* Logout */}
          <TouchableOpacity
            style={[styles.menuItem]}
            onPress={handleLogout}
            activeOpacity={0.7}>
            <View style={styles.menuItemContent}>
               <Image
                 source={ThreeDots}
                 style={{
                   width: 20, 
                   height: 20,
                   marginRight: wp('4%'),
                 }}
                 resizeMode="contain"
               />
              <Text style={[styles.menuItemText, styles.logoutText]}>
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Bottom safe area spacing */}
        <View style={{ height: insets.bottom + hp('2%') }} />
      </Animated.View>
    </Modal>
  );
}

export default SidebarMenu;

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000',
  },
  sidebar: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0, 
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: RADIUS,
    borderBottomLeftRadius: RADIUS,
    paddingHorizontal: wp('7%'),
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 12,
    shadowOffset: { width: -4, height: 0 },
    elevation: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: hp('2%'),
  },
  menuTitle: {
    paddingTop: hp("5%"),
    fontSize: 20,
    fontWeight: '600', 
    color: Colors.blackShadeFontColor, 
    fontFamily: 'BeVietnamProSemiBold', 
  },
  closeButton: { paddingTop: hp("5%"), paddingRight: wp("2%") },
  menuItems: { marginTop: hp('2%') },
  menuItem: { paddingVertical: hp('1.5%') },
  menuItemContent: { flexDirection: 'row', alignItems: 'center' },
  menuItemText: {
    fontSize: 16,
    color: Colors.blackShadeFontColor, 
    fontWeight: '400', 
    fontFamily: 'BeVietnamProRegular', 
    letterSpacing: -0.32,
    lineHeight: 22,
  },
  logoutText: { color: Colors.blackShadeFontColor },
});
