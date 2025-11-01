import React, {useState} from 'react';
import {View, StyleSheet, StatusBar, SafeAreaView} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {TouchableOpacity} from 'react-native-gesture-handler';
import Colors from '../../utils/Colors';
import RoadmapLogo from '../../../assets/Icons/RoadmapLogoIcon.svg';
import SideBarMenuIcon from '../../../assets/Icons/SideBarMenuIcon.svg';
import SidebarMenu from '../SidebarMenu';

function LogoAndSideBarMenuHeader(props) {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  const toggleSidebar = () => setIsSidebarVisible(v => !v);
  const closeSidebar = () => setIsSidebarVisible(false);

  return (
    <SafeAreaView>
      <StatusBar
        backgroundColor={Colors.whiteBackgroundColor}
        barStyle="dark-content"
      />
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            <View style={styles.roadmapLogo}>
              <RoadmapLogo width={'100%'} height={'100%'} />
            </View>
            <TouchableOpacity onPress={toggleSidebar} hitSlop={{top:10,bottom:10,left:10,right:10}}>
              <View style={styles.sideBarMenuIcon}>
                <SideBarMenuIcon width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Right-side Drawer */}
      <SidebarMenu
        isVisible={isSidebarVisible}
        onClose={closeSidebar}
        navigation={props.navigation}
      />
    </SafeAreaView>
  );
}

export default LogoAndSideBarMenuHeader;

const styles = StyleSheet.create({
  shadowContainer: {
    shadowColor: Colors.blackShadowColor,
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.1,
    backgroundColor: Colors.blackShadowColor,
    elevation: 12,
    shadowRadius: 5,
    zIndex: 1000,
  },
  container: {
    height: wp('14.4%'),
    width: wp('100%'),
    backgroundColor: Colors.whiteBackgroundColor,
    justifyContent: 'center',
  },
  roadmapLogo: {
    width: wp('30.934%'),
    height: wp('6.934%'),
    marginLeft: wp('6.4%'),
  },
  sideBarMenuIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginRight: wp('6.4%'),
  },
  contentContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('100%'),
    alignItems: 'center',
  },
});