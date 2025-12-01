import React from 'react';
import {View, Text} from '../utils/webComponents';
import {wp} from '../utils/responsive';
import UserProfileIcon from '../../assets/Icons/UserProfileIcon.svg';
import Colors from '../utils/Colors';
import './HeaderProfile.css';

function HeaderProfileComponent(props) {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.userProfileIcon}>
        <UserProfileIcon width={'100%'} height={'100%'} />
      </View>
      <View style={styles.profileInfo}>
        <Text style={styles.profileNameTextStyle}>
          {props?.userDetails?.full_name}
        </Text>
        <Text style={styles.profileHeadlineTextStyle}>
          {props?.userDetails?.headline}
        </Text>
      </View>
    </View>
  );
}

export default HeaderProfileComponent;

const styles = {
  profileContainer: {
    height: wp('8.534%'),
    display: 'flex',
    flexDirection: 'row',
  },
  userProfileIcon: {
    width: wp('8.534%'),
    height: wp('8.534%'),
  },
  profileNameTextStyle: {
    fontSize: wp('3.2%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    fontWeight: '600',
    marginTop: wp('-0.7%'),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  profileHeadlineTextStyle: {
    fontSize: wp('3.2%'),
    fontFamily: 'BeVietnamProRegular',
    fontWeight: '400',
    color: Colors.greyShadeFontColor,
    marginTop: wp('-0.4%'),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  profileInfo: {
    marginLeft: wp('2.133%'),
  },
};
