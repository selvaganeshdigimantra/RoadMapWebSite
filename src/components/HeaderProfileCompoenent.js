import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import UserProfileIcon from '../../assets/Icons/UserProfileIcon.svg';

import Colors from '../utils/Colors';

function HeaderProfileComponent(props) {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.userProfileIcon}>
        <UserProfileIcon 
          width={'100%'}
          height={'100%'}
        />
      </View>
      <View style={styles.profileInfo}>
        <Text 
          numberOfLines={1} 
          style={styles.profileNameTextStyle}
        > 
          {props.personName}
        </Text>
        <Text 
            numberOfLines={1} 
            style={styles.profileHeadlineTextStyle}
        >
          {props.heading}
        </Text>
      </View>
    </View>
    
  );
}

export default HeaderProfileComponent;

const styles = StyleSheet.create({
    profileContainer: {
      height: wp('8.534%'),
      flexDirection: 'row'
    },
    userProfileIcon: {
      width: wp('8.534%'),
      height: wp('8.534%')
    },
    profileNameTextStyle: {
      fontSize: wp('3.2%'),
      fontFamily: 'BeVietnamProSemiBold',
      color: Colors.blackShadeFontColor,
      fontWeight: '600',
      marginTop: wp('-0.7%'),
    },
    profileHeadlineTextStyle: {
      fontSize: wp('3.2%'),
      fontFamily: 'BeVietnamProRegular',
      fontWeight: '400',
      color: Colors.greyShadeFontColor,
      marginTop: wp('-0.4%')
    },
    profileInfo: {
        marginLeft: wp('2.133%'),
    },
});
