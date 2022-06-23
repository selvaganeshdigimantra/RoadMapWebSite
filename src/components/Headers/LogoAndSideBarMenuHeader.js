import React from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import RoadmapLogo from '../../Icons/RoadmapLogo';
import SideBarMenuIcon from '../../Icons/SideBarMenuIcon';

function LogoAndSideBarMenuHeader() {
  return (
    <SafeAreaView>
        <View style={styles.container}>
            <StatusBar 
                backgroundColor={Colors.whiteBackground}
                barStyle="dark-content" 
            />
            <View style={styles.contentContainer}>
                <View style={styles.roadmapLogo}>
                    <RoadmapLogo 
                        width={'100%'}
                        height={'100%'}
                    />
                </View>
                <View style={styles.sideBarMenuIcon}>
                    <SideBarMenuIcon
                        width={'100%'}
                        height={'100%'} 
                    />
                </View>
            </View>
        </View>
    </SafeAreaView>
  );
}

export default LogoAndSideBarMenuHeader;

const styles = StyleSheet.create({
    container: {
        height: wp('14.4%'),
        width: wp('100%'),
        backgroundColor: Colors.whiteBackground,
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

