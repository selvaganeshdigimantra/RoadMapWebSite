import React, {useState} from 'react';
import {View, SafeAreaView, TouchableOpacity} from '../../utils/webComponents';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import RoadmapLogo from '../../../assets/Icons/RoadmapLogoIcon.svg';
import SideBarMenuIcon from '../../../assets/Icons/SideBarMenuIcon.svg';
import SidebarMenu from '../SidebarMenu';
import './Header.css';

function LogoAndSideBarMenuHeader() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  const toggleSidebar = () => setIsSidebarVisible(v => !v);
  const closeSidebar = () => setIsSidebarVisible(false);

  return (
    <SafeAreaView>
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            <View style={styles.roadmapLogo}>
              <RoadmapLogo width={'100%'} height={'100%'} />
            </View>
            <TouchableOpacity onPress={toggleSidebar}>
              <View style={styles.sideBarMenuIcon}>
                <SideBarMenuIcon width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>

      <SidebarMenu
        isVisible={isSidebarVisible}
        onClose={closeSidebar}
      />
    </SafeAreaView>
  );
}

export default LogoAndSideBarMenuHeader;

const styles = {
  shadowContainer: {
    backgroundColor: Colors.whiteBackgroundColor,
    boxShadow: '0 5px 10px rgba(0,0,0,0.1)',
    zIndex: 1000,
  },
  container: {
    height: wp('14.4%'),
    width: wp('100%'),
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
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
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('100%'),
    alignItems: 'center',
  },
};
