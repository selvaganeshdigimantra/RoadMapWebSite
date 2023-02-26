import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../utils/Colors';
import GreaterThanArrow from '../../assets/Icons/GreaterThanArrow.svg';

//TODO implement VerticalThinLine below step no with circle 
//TODO test align : ' justify' make it work

function ViewRoadmapSteps(props) {
  return (
    <View style={styles.headerContainer}>
      <View style={styles.stepCircleContainer}>
        <View style={styles.stepCircle}>
          <Text style={styles.stepText}>{props.stepNo}</Text>
        </View>
      </View>
      <View style={styles.stepDetailContainer}>
        <Text style={styles.stepHeadingText}>{props.title}</Text>
        <Text style={styles.completionTime}>
          Completion: {props.durationNumber} {props.duration}
        </Text>
        { props.existingRoadmapLinkBoolean ? 
          <View style={styles.existingRoadmapLinkContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.existingRoadmapLinkConatinerText}>
                {props.existingRoadmapLinkText.name}
              </Text>
            </View>
            <View style={styles.rightArrowIcon}>
              <GreaterThanArrow 
                width={'100%'}
                height={'100%'}
              />
            </View>
          </View> 
        : 
          <View />
        }
        {
          props.stepTextDescriptionBoolean ? 
            <View style={{ textAlign: 'justify' }}>
              <Text style={styles.stepDescriptionText}>{props.stepTextDescription}</Text>
            </View >  
          :
            <View style={styles.emptyDiv} />
        }
        
      </View>
    </View>
    
  );
}

export default ViewRoadmapSteps;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.whiteBackgroundColor
    },
    stepCircle: {
      width: wp('9.6%'),
      height: wp('9.6%'),
      borderRadius: wp('45%'),
      backgroundColor: Colors.lightBlueButtonColor,
      justifyContent: 'center',
      alignItems: 'center'
    },
    stepText: {
      fontFamily: 'BeVietnamProRegular',
      fontSize: wp('4.2667%'),
      color: Colors.navyBluethemeColor,
      fontWeight: '800'
    },
    stepDetailContainer: {
      marginLeft: wp('3.2%'),
      width: '85%'
    },
    headerContainer: {
      flexDirection: 'row'
    },
    stepHeadingText: {
      fontSize: wp('4.2667%'),
      fontFamily: 'BeVietnamProSemiBold',
      color: Colors.navyBluethemeColor
    },
    completionTime: {
      fontSize: wp('3.2%'),
      fontFamily: 'BeVietnamProRegular',
      color: Colors.greyShadeFontColor,
      marginTop: wp('1.066%')
    },
    existingRoadmapLinkContainer: {
      backgroundColor: Colors.lightBlueButtonColor,
      width: '100%',
      marginTop: wp('3.2%'),
      borderRadius: wp('1.334%'),
      paddingLeft: wp('3.2%'),
      paddingTop: wp('3.2%'),
      paddingBottom: wp('3.2%'),
      flexDirection: 'row',
      alignItems: 'center',
    },
    existingRoadmapLinkConatinerText: {
      fontFamily: 'BeVietnamProMedium',
      color: Colors.blackShadeFontColor,
      fontSize: wp('3.2%')

    },
    textContainer: {
      width: '85%' 
    },
    rightArrowIcon: {
      width: wp('4.267%'),
      height: wp('4.267%'),
      marginLeft: wp('3%')
    },
    stepCircleContainer: {
      alignItems: 'center'
    },
    stepDescriptionText: {
      fontFamily: 'BeVietnamProRegular',
      fontStyle: 'normal',
      fontSize: wp('3.7334%'),
      fontWeight: '400',
      lineHeight: wp('6.4%'),
      marginTop: wp('3.2%'),
      textAlign: 'justify',
      marginBottom: wp('6.4%'),
      color: Colors.lightBlackFontDescriptionColor
    },
    emptyDiv: {
      marginBottom: wp('6.4%')
    }
    
});
