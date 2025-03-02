import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import ArrowIcon from '../../../assets/Icons/DropDownArrowIcon.svg';

function FilterTag(props) {
  return (
    <View 
        style={styles.container}
    >
      <Text
          style={styles.tagTextStyle}
      >
        {props.title}
      </Text> 
      <View style={styles.crossIcon}>  
        <ArrowIcon 
          width={'100%'}
          height={'100%'}
        />
      </View>
    </View>
  );
}

export default FilterTag;

const styles = StyleSheet.create({
  container: {
    borderRadius: wp('5.3334%'),
    borderWidth: wp('0.266%'),
    borderColor: Colors.lightBlueButtonColor,
    backgroundColor: Colors.lightBlueButtonColor,
    alignSelf: 'flex-start',
    padding: wp('2.134%'),
    marginRight: wp('2.134%'),
    height: wp('8.3%'),
    flexDirection: 'row'
    },
    
  tagTextStyle: {
    fontSize: wp('3.2%'),
    marginLeft: wp('1.5%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.navyBluethemeColor,
    marginRight: wp('1.5%'),
    marginTop: -wp('1%')
  },

  crossIcon: {
    height: wp('4.5%'),
    width: wp('4.5%'),
    marginTop: wp('-0.5%')
  }
  
});
