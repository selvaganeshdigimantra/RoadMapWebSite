import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Platform } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useFonts } from 'expo-font';
import Colors from '../utils/Colors';
import UserProfileIcon from '../Icons/UserProfileIcon';
import IconAndInfoButton from './Buttons/IconAndInfoButton';
import InsightfulUnfilledIcon from '../Icons/InsightfulUnfIlledIcon';
import InsightfulFilledIcon from '../Icons/InsightfulFilledIcon';
import CommentIcon from '../Icons/CommentIcon';
import BookmarkFilledIcon from '../Icons/BookmarkFilledIcon';
import BookmarkUnfilledIcon from '../Icons/BookmarkUnfilledIcon';

const BeVietnamProRegularFilePath = require('../../assets/fonts/BeVietnamPro-Regular.ttf');
const BeVietnamProSemiBoldFilePath = require('../../assets/fonts/BeVietnamPro-SemiBold.ttf');

function RoadmapPreviewBox(props) {
    const [fontsLoaded] = useFonts({
        'BeVietnamPro-Regular': BeVietnamProRegularFilePath,
        'BeVietnamPro-SemiBold': BeVietnamProSemiBoldFilePath
    });

    if (!fontsLoaded) {
        return (<ActivityIndicator />);
    }

  return (
    
    <View style={styles.outsideContainer}>  
      <View style={styles.container}>
        <View style={styles.insideContainer}>
          <View style={styles.profileContainer}>
            <View style={styles.userProfileIcon}>
              <UserProfileIcon 
                width={'100%'}
                height={'100%'}
              />
            </View>
            <View style={styles.profileInfo}>
              <Text numberOfLines={1} style={styles.profileNameTextStyle}>Keerti Reddy</Text>
              <Text 
                numberOfLines={1} style={styles.profileHeadlineTextStyle}
              >
                Software Engineer @ Google
              </Text>
            </View>
          </View>
          <Text 
            numberOfLines={2} 
            style={styles.headingTextStyle}
          >
            How I Landed Job At Google
          </Text>
          <Text 
            numberOfLines={2} 
            style={styles.descriptionTextStyle}
          >
            This is story of how I landed the job. I didn't have much full-time work 
            experience but my projects...
          </Text>
          <Text 
            numberOfLines={1} style={styles.dateAndTimeTextStyle}
          >Today  <Text style={styles.bulletPointTextStyle}>{'\u2B24'}</Text>  12:30PM  <Text 
          style={styles.bulletPointTextStyle}
          >{'\u2B24'}</Text>  12 months duration</Text>
          <View style={styles.buttonConatiner}>
            <View style={styles.leftSieButtonContainer}>
              <IconAndInfoButton 
                number={props.numberOfInsightfuls} 
                UnfilledIcon={<InsightfulUnfilledIcon width={'100%'} height={'100%'} />} 
                filledIcon={<InsightfulFilledIcon width={'100%'} height={'100%'} />} showNumber
              />
              <View style={styles.leftSieSecondButtonContainer}>
                <IconAndInfoButton 
                  number={props.numberOfComments} 
                  filledIcon={<CommentIcon width={'100%'} height={'100%'} />} 
                  UnfilledIcon={<CommentIcon width={'100%'} height={'100%'} />} showNumber 
                />
              </View>
            </View>
            <IconAndInfoButton 
              filledIcon={<BookmarkFilledIcon width={'100%'} height={'100%'} />} 
              UnfilledIcon={<BookmarkUnfilledIcon width={'100%'} height={'100%'} />} 
              showNumber={false} 
            />
          </View>
        </View>
      </View>
    </View>
   
    
  );
}

export default RoadmapPreviewBox;

const styles = StyleSheet.create({
    outsideContainer: {
        backgroundColor: Colors.whiteBackground,
        zIndex: 20,
    },
    //add shadow in ios , done for android
    container: {
        marginRight: wp('6.4%'),
        marginLeft: wp('6.4%'),
        marginBottom: wp('4.267%'),
        borderRadius: wp('2.67%'),
        shadowOffset: { width: 0, height: wp('1.9%') },
        shadowOpacity: 0.1,
        shadowColor: Colors.blackForShadowColor,
        shadowRadius: wp('1%'),
        elevation: wp('1.8%'),
        backgroundColor: Colors.whiteBackground,
        marginTop: wp('0.5%'),
        borderTopColor: Colors.blackForShadowColor,
        borderTopWidth: Platform.OS === 'ios' ? 1 : 0,
    },
    insideContainer: {
        marginRight: wp('4.267%'),
        marginLeft: wp('4.267%'),
        marginTop: wp('4.267%'),
        marginBottom: wp('5.34%'),
    },
    headingTextStyle: {
        fontSize: wp('4.267%'),
        textAlign: 'justify',
        fontFamily: 'BeVietnamPro-SemiBold',
        color: Colors.themeColor,
        fontWeight: '600',
        marginTop: wp('4.267%'),
    },
    descriptionTextStyle: {
        fontSize: wp('3.734%'),
        textAlign: 'justify',
        fontFamily: 'BeVietnamPro-Regular',
        color: Colors.blackShadeFontColor
    },
    dateAndTimeTextStyle: {
        marginTop: wp('2.134%'),
        fontSize: wp('3.2%'),
        textAlign: 'justify',
        color: Colors.grayShadeFontColor,
        fontFamily: 'BeVietnamPro-Regular'
    },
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
        fontFamily: 'BeVietnamPro-SemiBold',
        color: Colors.blackShadeFontColor,
        fontWeight: '600',
        marginTop: wp('-0.7%'),
    },
    profileHeadlineTextStyle: {
        fontSize: wp('3.2%'),
        fontFamily: 'BeVietnamPro-Regular',
        fontWeight: '400',
        color: Colors.grayShadeFontColor,
        marginTop: wp('-0.4%')
    },
    bulletPointTextStyle: {
        fontSize: Platform.OS === 'android' ? wp('1.8%') : wp('1.23'),
        color: Colors.grayShadeFontColor
    },
    profileInfo: {
        marginLeft: wp('2.133%'),
    },
    buttonConatiner: {
        marginTop: wp('4.267%'),
        flexDirection: 'row',
        justifyContent: 'space-between'

    },
    leftSieButtonContainer: {
        flexDirection: 'row'
    },
    leftSieSecondButtonContainer: {
        marginLeft: wp('3.2%')
    }


});

