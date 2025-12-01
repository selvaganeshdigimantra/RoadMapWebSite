import React from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { View, TouchableOpacity } from '../utils/webComponents';
import { wp } from '../utils/responsive';
import Colors from '../utils/Colors';
import HomeIcon from '../Icons/HomeIcon';
import ProfileIcon from '../Icons/ProfileIcon';
import PlusIcon from '../../assets/Icons/PlusIcon.svg';
import ScreenNames from '../../Constant/ScreenNames';
import './BottomTabNavigator.css';

const BottomTabNavigator = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const shouldShowTabBar = () => {
    const hidePaths = [
      `/${ScreenNames.ViewRoadmapScreen}`,
      `/${ScreenNames.LoginScreen}`,
      `/${ScreenNames.EditProfileScreen}`,
      `/${ScreenNames.AddRoadmapScreen}`,
    ];
    return !hidePaths.some(path => location.pathname.startsWith(path));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100vh' }}>
      <div style={{ flex: 1, overflow: 'auto' }}>
        <Outlet />
      </div>
      {shouldShowTabBar() && (
        <View style={styles.tabBarNavigator}>
          <TouchableOpacity
            onPress={() => navigate(`/${ScreenNames.HomeScreen}`)}
            style={styles.tabButton}>
            <View style={styles.iconContainer}>
              <HomeIcon
                viewBox="0 0 20 20"
                width="100%"
                height="100%"
                color={
                  isActive(`/${ScreenNames.HomeScreen}`)
                    ? Colors.navyBluethemeColor
                    : Colors.greyUntappedColor
                }
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigate(`/${ScreenNames.AddRoadmapScreen}`)}
            style={styles.plusButtonContainer}>
            <View style={styles.plusIconButton}>
              <View style={styles.plusIcon}>
                <PlusIcon
                  width="100%"
                  height="100%"
                  color={
                    isActive(`/${ScreenNames.AddRoadmapScreen}`)
                      ? Colors.navyBluethemeColor
                      : Colors.greyUntappedColor
                  }
                />
              </View>
              <View style={styles.plusIconShadow} />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => navigate(`/${ScreenNames.ProfileScreen}`)}
            style={styles.tabButton}>
            <View style={styles.iconContainer}>
              <ProfileIcon
                viewBox="0 0 16 20"
                width="100%"
                height="100%"
                color={
                  isActive(`/${ScreenNames.ProfileScreen}`)
                    ? Colors.navyBluethemeColor
                    : Colors.greyUntappedColor
                }
              />
            </View>
          </TouchableOpacity>
        </View>
      )}
    </div>
  );
};

export default BottomTabNavigator;

const styles = {
  tabBarNavigator: {
    position: 'fixed',
    bottom: 0,
    left: 0,
    right: 0,
    height: wp('20.533%'),
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    borderTopWidth: '1px',
    borderTopStyle: 'solid',
    borderTopColor: Colors.greyBorderColor,
    zIndex: 1000,
  },
  tabButton: {
    flex: 1,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp('2%'),
  },
  iconContainer: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButtonContainer: {
    position: 'relative',
    top: -wp('9.34%'),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusIconButton: {
    width: wp('17.067%'),
    height: wp('17.067%'),
    borderRadius: wp('9.34%'),
    position: 'relative',
  },
  plusIcon: {
    width: wp('30%'),
    height: wp('30%'),
    zIndex: 100,
    position: 'relative',
  },
  plusIconShadow: {
    position: 'absolute',
    width: wp('20%'),
    height: wp('18.2%'),
    borderRadius: wp('9.34%'),
    marginTop: -wp('25%'),
    marginLeft: wp('5%'),
    zIndex: 0,
    backgroundColor: Colors.blackShadeShadowColor,
    opacity: 0.2,
  },
};
