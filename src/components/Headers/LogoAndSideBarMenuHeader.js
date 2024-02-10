import React from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { useDispatch } from 'react-redux';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import RoadmapLogo from '../../../assets/Icons/RoadmapLogoIcon.svg';
import SideBarMenuIcon from '../../../assets/Icons/SideBarMenuIcon.svg';
import { TouchableOpacity } from 'react-native-gesture-handler';
import SignOutFirebase from '../../utils/AuthSignOutFirebase';

//TODO For below signout functionality : This functionality is temparory,just to check the sign out functionality. In production sign out will trigger after clicking on signout button.
function LogoAndSideBarMenuHeader(props) {
  const dispatch = useDispatch();
  return (
    <SafeAreaView>
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <StatusBar 
            backgroundColor={Colors.whiteBackgroundColor}
            barStyle="dark-content"
          />
          <View style={styles.contentContainer}>
            <View style={styles.roadmapLogo}>
              <RoadmapLogo 
                width={'100%'}
                height={'100%'}
              />
            </View>
            <TouchableOpacity onPress={() => SignOutFirebase(dispatch)}>
              <View style={styles.sideBarMenuIcon}>
                <SideBarMenuIcon
                  width={'100%'}
                  height={'100%'}
                />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default LogoAndSideBarMenuHeader;

const styles = StyleSheet.create({
    //TODO - check ShadowOffset height in iPhone, already checked in iPad 
    shadowContainer: {  
        blackShadeShadowColor: Colors.blackShadowColor,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        backgroundColor: Colors.blackShadowColor,
        elevation: 12,
        shadowRadius: 5,
        zIndex: 1000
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
    }
    
});

