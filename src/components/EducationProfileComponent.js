import React from 'react';
import { View, StyleSheet, Text, Platform } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../utils/Colors';

function EducationProfileComponent(props) {
  return (
    <View style={styles.container}>
      <Text style={styles.college} >
        {props.college}
      </Text>
      <Text style={styles.degreeBranch}>
        {props.degree}, {props.branch}
      </Text>
      <Text style={styles.timePeriod}>
        {props.timePeriodFrom} - {props.timePeriodTo}
      </Text>
    </View> 
  );
}

export default EducationProfileComponent;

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
    degreeBranch: {
        fontFamily: 'BeVietnamProMedium',
        fontSize: wp('3.734%'),
        color: Colors.blackShadeFontColor
    },
    college: {
        fontFamily: 'BeVietnamProSemiBold',
        fontSize: wp('4.267%'),
        color: Colors.blackShadeFontColor
    }
});
