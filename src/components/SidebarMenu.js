import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Platform,
  Image,
} from '../utils/webComponents';
import {
  wp,
  hp,
} from '../utils/responsive';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import Colors from '../utils/Colors';
import SignOutFirebase from '../utils/AuthSignOutFirebase';
import ScreenNames from '../../Constant/ScreenNames';
import './SidebarMenu.css';

// Web Modal Component
const Modal = ({ transparent, visible, animationType, onRequestClose, children }) => {
  if (!visible) return null;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: transparent ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.8)',
        zIndex: 1000,
      }}
      onClick={onRequestClose}
    >
      <div onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

const screenWidth = typeof window !== 'undefined' ? window.innerWidth : 375;
const PANEL_WIDTH = Math.round(screenWidth * 0.7);
const RADIUS = 0;

function SidebarMenu({ isVisible, onClose }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [slidePosition, setSlidePosition] = useState(PANEL_WIDTH);
  const [fadeOpacity, setFadeOpacity] = useState(0);

  useEffect(() => {
    if (isVisible) {
      setSlidePosition(0);
      setFadeOpacity(0.5);
    } else {
      setSlidePosition(PANEL_WIDTH);
      setFadeOpacity(0);
    }
  }, [isVisible]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isVisible) {
        onClose?.();
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isVisible, onClose]);

  const handleLogout = () => {
    SignOutFirebase(dispatch);
    onClose?.();
    navigate(`/${ScreenNames.LoginScreen}`);
  };

  const handleMenuPress = (screenName) => {
    if (screenName) {
      if (screenName === 'MyRoadmapsScreen') {
        navigate('/MyRoadmapsScreen');
      } else if (screenName === 'SavedRoadmapsScreen') {
        navigate('/SavedRoadmapsScreen');
      } else if (screenName === 'HelpCenterScreen') {
        navigate('/HelpCenterScreen');
      } else if (screenName === 'PrivacyPolicyScreen') {
        navigate('/PrivacyPolicyScreen');
      }
    }
    onClose?.();
  };

  const menuItems = [
    {
      id: 1,
      title: 'My Roadmaps',
      icon: require('../../assets/Icons/Frame.png'),
      screenName: 'MyRoadmapsScreen',
    },
    {
      id: 2,
      title: 'Saved Roadmaps',
      icon: require('../../assets/Icons/Bookmark.png'),
      screenName: 'SavedRoadmapsScreen',
    },
    {
      id: 3,
      title: 'Help Center',
      icon: require('../../assets/Icons/User.png'),
      screenName: 'HelpCenterScreen',
    },
    {
      id: 4,
      title: 'Privacy Policy',
      icon: require('../../assets/Icons/Document.png'),
      screenName: 'PrivacyPolicyScreen',
    },
  ];

  return (
    <Modal
      visible={isVisible}
      transparent
      animationType="none"
      onRequestClose={onClose}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0)',
          opacity: fadeOpacity,
          transition: 'opacity 0.25s',
        }}
        onClick={onClose}
      />

      <div
        style={{
          position: 'absolute',
          top: 0,
          right: 0,
          bottom: 0,
          width: PANEL_WIDTH,
          backgroundColor: Colors.whiteBackgroundColor,
          borderTopLeftRadius: RADIUS,
          borderBottomLeftRadius: RADIUS,
          paddingLeft: wp('7%'),
          paddingRight: wp('7%'),
          boxShadow: '-4px 0 12px rgba(0,0,0,0.12)',
          transform: `translateX(${slidePosition}px)`,
          transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column',
        }}>
        <View style={[styles.header, { paddingTop: hp('3%') }]}>
          <Text style={styles.menuTitle}>Menu</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <img
              src={require('../../assets/Icons/Close.png')}
              alt="Close"
              style={{ width: 24, height: 24 }}
            />
          </TouchableOpacity>
        </View>

        <View style={styles.menuItems}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.menuItem}
              onPress={() => handleMenuPress(item.screenName)}>
              <View style={styles.menuItemContent}>
                <img
                  src={item.icon}
                  alt={item.title}
                  style={{
                    width: 20,
                    height: 20,
                    marginRight: wp('4%'),
                  }}
                />
                <Text style={styles.menuItemText}>{item.title}</Text>
              </View>
            </TouchableOpacity>
          ))}

          <TouchableOpacity
            style={[styles.menuItem]}
            onPress={handleLogout}>
            <View style={styles.menuItemContent}>
              <img
                src={require('../../assets/Icons/Logout.png')}
                alt="Logout"
                style={{
                  width: 20,
                  height: 20,
                  marginRight: wp('4%'),
                }}
              />
              <Text style={[styles.menuItemText, styles.logoutText]}>
                Logout
              </Text>
            </View>
          </TouchableOpacity>
        </View>

        <View style={{ height: hp('2%') }} />
      </div>
    </Modal>
  );
}

export default SidebarMenu;

const styles = {
  header: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: hp('2%'),
  },
  menuTitle: {
    paddingTop: hp('5%'),
    fontSize: 20,
    fontWeight: '600',
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
  },
  closeButton: {
    paddingTop: hp('5%'),
    paddingRight: wp('2%'),
  },
  menuItems: {
    marginTop: hp('2%'),
  },
  menuItem: {
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
  },
  menuItemContent: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  menuItemText: {
    fontSize: 16,
    color: Colors.blackShadeFontColor,
    fontWeight: '400',
    fontFamily: 'BeVietnamProRegular',
    letterSpacing: -0.32,
    lineHeight: 22,
  },
  logoutText: {
    color: Colors.blackShadeFontColor,
  },
};
