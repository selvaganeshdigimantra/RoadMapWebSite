import React from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../utils/Colors';

function WorkExperienceProfileComponent(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.designation} >
        {props.designation}
      </Text>
      <Text style={styles.company}>
        {props.company}
      </Text>
      <Text style={styles.timePeriod}>
        {props.timePeriodFrom} - {props.timePeriodTo} <Text 
           style={styles.bulletPointTextStyle}
        > {'\u2B24'}</Text> {props.totalDuration}
      </Text>

    </View> 
  );
}

export default WorkExperienceProfileComponent;

const styles = StyleSheet.create({

    container: {
      marginTop: wp('3.2%')
    },
    bulletPointTextStyle: {
        fontSize: Platform.OS === 'android' ? wp('1.8%') : wp('1.23'),
        color: Colors.greyShadeFontColor
    },
    timePeriod: {
        marginTop: wp('2.134%'),
        fontFamily: 'BeVietnamProRegular',
        fontSize: wp('3.734%'),
        color: Colors.blackishGreyShadeButtonColor
    },
    company: {
        fontFamily: 'BeVietnamProMedium',
        fontSize: wp('3.734%'),
        color: Colors.blackShadeFontColor
    },
    designation: {
        fontFamily: 'BeVietnamProSemiBold',
        fontSize: wp('4.267%'),
        color: Colors.blackShadeFontColor
    }
});
