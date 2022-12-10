import React from 'react';
import { StyleSheet, View, Text, Platform, ScrollView } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';  
import { SafeAreaView } from 'react-native-safe-area-context';
import HeaderProfileComponent from '../components/HeaderProfileCompoenent';
import BackScreenHeader from '../components/Headers/BackScreenHeader';
import HorizontalThickRoad from '../../assets/Icons/horizonatlThickRoad.svg';
import ViewRoadmapSteps from '../components/ViewRoadmapStepsComponent';
import Colors from '../utils/Colors';
import IconAndInfoButton from '../components/Buttons/IconAndInfoButton';
import InsightfulFilledIcon from '../../assets/Icons/InsightfulFilledIcon.svg';
import InsightfulUnfilledIcon from '../../assets/Icons/InsightfulUnfilledIcon.svg';
import CommentIcon from '../../assets/Icons/CommentIcon.svg';
import BookmarkFilledIcon from '../../assets/Icons/BookmarkFilledIcon.svg';
import BookmarkUnfilledIcon from '../../assets/Icons/BookmarkUnfilledIcon.svg';

//TODO text in description cutting from right.
//TODO text align should be proper in paaragraphs
//TODO back button in BackScreenHeader navigating to different screen
function ViewRoadmapScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <BackScreenHeader />
      <ScrollView style={styles.scrollViewStyle} showsHorizontalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <HeaderProfileComponent 
              personName={'Keerti Reddy'}
              heading={'Software Engineer @ Google'} 
          />
          <Text 
              numberOfLines={1} style={styles.dateAndTimeTextStyle}
          >Today <Text style={styles.bulletPointTextStyle}> {'\u2B24'}</Text>  12:30PM <Text 
              style={styles.bulletPointTextStyle}
          > {'\u2B24'} </Text> 12 months duration
          </Text>
        </View>
        <View style={styles.topicAndDescriptionComponent} >
          <Text 
            style={styles.headingTextStyle}
          >
            How I Landed Job At Google
          </Text>
          <Text 
            style={styles.descriptionTextStyle}
          >
            This is the story of how I landed the job. I didn’t have much 
            full-time work experience. I was coming fresh off a Master’s 
            Degree in International Business. On my CV I had a year’s stint 
            at Jason Enterprises and two short international internships. Let’s look at my roadmap!
          </Text> 
        </View>
        <HorizontalThickRoad
          width={'100%'}
          height={wp('15%')}
          style={styles.horizonatlRoadIcon}
        />
        <View
          style={styles.roadmapStepsContainer} 
        >

          <ViewRoadmapSteps 
            stepNo={'1'}
            title={'C++ Roadmap'} 
            time={'3 months'} 
            existingRoadmapLinkBoolean
            stepTextDescriptionBoolean={false}
            existingRoadmapLinkText={'C++ Roadmap'}

          />
          <ViewRoadmapSteps
            stepNo={'2'}
            title={'Coding Block Course - Algos & Blockchains ++'} 
            time={'6 months'} 
            existingRoadmapLinkBoolean 
            existingRoadmapLinkText={'Coding Block Course - Algos & Blockchains ++'}
            stepTextDescriptionBoolean
            stepTextDescription={'To get an understanding of various data structures. In order to get best out of it, also do questions from love babbar sheet side by side.'}

          />

          <ViewRoadmapSteps
            stepNo={'3'}
            title={'Practice'} 
            time={'3 months'} 
            existingRoadmapLinkBoolean={false}
            stepTextDescriptionBoolean
            stepTextDescription={'Now its all about doing more practice. you can pick any site you want and start practising. I would personally recommend InterViewBit bit you can pick any leet code, GeeeksForGeeks according to your convenience.'}
          />

        </View>
        <View style={styles.bottomContainer}>
          <View style={styles.buttonConatiner}>
            <View style={styles.leftSieButtonContainer}>
              <IconAndInfoButton 
                number={'1.9k'} 
                UnfilledIcon={<InsightfulUnfilledIcon width={'100%'} height={'100%'} />} 
                filledIcon={<InsightfulFilledIcon width={'100%'} height={'100%'} />} showNumber
              />
              <View style={styles.leftSieSecondButtonContainer}>
                <IconAndInfoButton 
                  number={'987'} 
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
      </ScrollView>
    </SafeAreaView>
    
  );
}

export default ViewRoadmapScreen;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.whiteBackgroundColor,
    },
    profileHeader: {
        marginTop: wp('8.534%'),
        marginLeft: wp('6.4%')
    },
    dateAndTimeTextStyle: {
        marginTop: wp('6.4%'),
        fontSize: wp('3.2%'),
        textAlign: 'justify',
        color: Colors.greyShadeFontColor,
        fontFamily: 'BeVietnamProRegular'
    },
    bulletPointTextStyle: {
        fontSize: Platform.OS === 'android' ? wp('1.8%') : wp('1.23%'),
        color: Colors.greyShadeFontColor
    },
    headingTextStyle: {
        fontSize: wp('5.334%'),
        textAlign: 'justify',
        fontFamily: 'BeVietnamProSemiBold',
        color: Colors.navyBluethemeColor,
        fontWeight: '600',
        marginTop: wp('4.267%')
    },
    descriptionTextStyle: {
        marginTop: wp('4.2667%'),
        fontSize: wp('4.267%'),
        textAlign: 'justify',
        fontFamily: 'BeVietnamProRegular',
        color: Colors.lightBlackFontDescriptionColor,
        lineHeight: wp('6.934%')
    },
    topicAndDescriptionComponent: {
        marginRight: wp('6.4%'),
        marginLeft: wp('6.4%')    
    },
    horizonatlRoadIcon: {
        marginTop: wp('6.4%')
    },
    roadmapStepsContainer: {
      marginTop: wp('6.4%'),
      marginLeft: wp('6.4%'),
      marginRight: wp('6.4%')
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
    },
    bottomContainer: {
      marginTop: wp('24%'),
      paddingTop: wp('4.267%'),
      paddingRight: wp('6.4%'),
      paddingLeft: wp('6.4%'),
      paddingBottom: wp('8.534%')

    }
    
  });
