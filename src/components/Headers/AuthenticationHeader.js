import React from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import BackArrow from '../../../assets/Icons/BlueBackArrowIcon.svg';
import RoadmapLogo from '../../../assets/Icons/RoadmapLogoIcon.svg';

function AuthenticationHeader(props) {
  return (
    <View 
      style={[styles.container, 
      props.screenName === 'Signin' ? { height: wp('32%') } : { height: wp('22.40%') }]}
    >
      <StatusBar
        backgroundColor={Colors.lightBlueButtonColor}
        barStyle='dark-content'
      />
      { 
        props.backArrowVisible ?
          <View style={styles.contentContainer}> 
            <BackArrow 
                width={wp('6.4%')}
                height={wp('6.4%')}
            />
            <RoadmapLogo 
                width={wp('41.6%')}
                height={wp('9.6%')}
            />
            <View style={styles.emptyView} />
          </View>
        :
          <View style={[styles.contentContainer, { justifyContent: 'center' }]}>
            <RoadmapLogo 
                width={wp('41.6%')}
                height={wp('9.6%')}
            />
          </View>
      }  
    </View>
    
  );
}

export default AuthenticationHeader;

const styles = StyleSheet.create({
 
    container: {  
        height: wp('32%'),
        backgroundColor: Colors.lightBlueButtonColor,
        justifyContent: 'center'
    },
    contentContainer: {
        flexDirection: 'row',
        marginLeft: wp('6.4%'),
        marginRight: wp('6.4%'),
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    backArrowIcon: {
        width: wp('6.4%'),
        height: wp('6.4%')
    },
    roadmapLogoIcon: {
        width: wp('41.6%'),
        height: wp('9.6%')
    },
    emptyView: {
        width: wp('6.4%'),
        height: wp('6.4%')
    }
    
});
