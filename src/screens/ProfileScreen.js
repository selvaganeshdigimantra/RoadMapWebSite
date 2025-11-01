import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import LogoAndSideBarMenuHeader from '../components/Headers/LogoAndSideBarMenuHeader';
import Colors from '../utils/Colors';
import UserProfileIcon from '../../assets/Icons/UserProfileIcon.svg';
import GmailProfileIcon from '../../assets/Icons/GmailProfileIcon.svg';
import LinkedInProfileIcon from '../../assets/Icons/LinkedInProfileIcon.svg';
import InstagramProfileIcon from '../../assets/Icons/InstagramProfileIcon.svg';
import AboutMeProfileIcon from '../../assets/Icons/AboutMeProfileIcon.svg';
import LocationProfileIcon from '../../assets/Icons/LocationProfileIcon.svg';
import WorkExperienceProfileIcon from '../../assets/Icons/WorkExperienceProfileIcon.svg';
import EducationProfileIcon from '../../assets/Icons/EducationProfileIcon.svg';
import WorkExperienceProfileComponent from '../components/WorkExperienceProfileComponent';
import EducationProfileComponent from '../components/EducationProfileComponent';
import RoadmapPreviewBox from '../components/RoadmapPreviewBoxComponent';
import ScreenNames from '../../Constant/ScreenNames';
import {currentUser} from '../utils/AuthListener';
import {useGetUserProfile} from '../../apis/apis';

function ProfileScreen(props) {
  const userId = currentUser()?.uid;
  const queryGetUserProfile = useGetUserProfile(userId);
  const userData = queryGetUserProfile.data;

  return (
    <SafeAreaView style={styles.container}>
      <LogoAndSideBarMenuHeader navigation={props.navigation} />
      <ScrollView
        style={styles.scrollView}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.insideContainer}>
          <View style={styles.topContactBackgroundcard}>
            <View style={styles.userProfileIcon}>
              <UserProfileIcon width={'100%'} height={'100%'} />
            </View>
            <Text style={styles.nameText}>John Doe</Text>
            <Text style={styles.headingText}>Software Engineer @ Dunout</Text>
            <View style={styles.socialMediaIcons}>
              <View style={styles.socialIndividualMediaIcon}>
                <GmailProfileIcon width={'100%'} height={'100%'} />
              </View>
              <View style={styles.socialIndividualMediaIcon}>
                <LinkedInProfileIcon width={'100%'} height={'100%'} />
              </View>
              <View style={styles.socialIndividualMediaIcon}>
                <InstagramProfileIcon width={'100%'} height={'100%'} />
              </View>
            </View>
          </View>
          <TouchableOpacity
            style={styles.editProfileButton}
            onPress={() =>
              props?.navigation?.navigate(ScreenNames?.EditProfileScreen, {
                userData: userData,
              })
            }
            activeOpacity={0.7}>
            <Text style={styles.editProfileButtonText}>Edit Profile</Text>
          </TouchableOpacity>

          <View style={styles.shadowContainer}>
            <View style={styles.aboutMeOuterContainer}>
              <View style={styles.aboutMeInnerContainer}>
                <View style={styles.aboutMeTopHeader}>
                  <View style={styles.aboutMeProfileIcon}>
                    <AboutMeProfileIcon width={'100%'} height={'100%'} />
                  </View>
                  <Text style={styles.aboutMeText}>About Me</Text>
                </View>
                <View style={styles.aboutMeLongTextContainer}>
                  <Text style={styles.aboutMeLongText}>
                    I have been working in the field for the past 10 years. I
                    have a passion for developing mobile applications and
                    websites. I also have dabbled with Django, Pandas,
                    Fuzzywuzzy and Scrapy. I am a tech enthusiast and love to
                    play table tennis and badminton in my free time!
                  </Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.shadowContainer}>
            <View style={styles.aboutMeOuterContainer}>
              <View style={styles.aboutMeInnerContainer}>
                <View style={styles.aboutMeTopHeader}>
                  <View style={styles.aboutMeProfileIcon}>
                    <LocationProfileIcon width={'100%'} height={'100%'} />
                  </View>
                  <Text style={styles.aboutMeText}>Location</Text>
                </View>
                <View style={styles.aboutMeLongTextContainer}>
                  <Text style={styles.aboutMeLongText}>Jodhpur, Rajasthan</Text>
                </View>
              </View>
            </View>
          </View>

          <View style={styles.shadowContainer}>
            <View style={styles.aboutMeOuterContainer}>
              <View style={styles.aboutMeInnerContainer}>
                <View style={styles.aboutMeTopHeader}>
                  <View style={styles.aboutMeProfileIcon}>
                    <WorkExperienceProfileIcon width={'100%'} height={'100%'} />
                  </View>
                  <Text style={styles.aboutMeText}>Work Experience</Text>
                </View>
                <WorkExperienceProfileComponent
                  designation={'Software Engineer'}
                  company={'Dunout'}
                  timePeriodFrom={'September 2021'}
                  timePeriodTo={'Present'}
                  totalDuration={'9mo'}
                />
                <WorkExperienceProfileComponent
                  designation={'Software Engineer'}
                  company={'Zappo Inc. Ltd.'}
                  timePeriodFrom={'June 2013'}
                  timePeriodTo={'August 2021'}
                  totalDuration={'8yr 2mo'}
                />
                <WorkExperienceProfileComponent
                  designation={'System Analyst'}
                  company={'Zappo Inc. Ltd.'}
                  timePeriodFrom={'June 2010'}
                  timePeriodTo={'May 2013'}
                  totalDuration={'3yr'}
                />
              </View>
            </View>
          </View>

          <View style={styles.shadowContainer}>
            <View style={styles.aboutMeOuterContainer}>
              <View style={styles.aboutMeInnerContainer}>
                <View style={styles.aboutMeTopHeader}>
                  <View style={styles.aboutMeProfileIcon}>
                    <EducationProfileIcon width={'100%'} height={'100%'} />
                  </View>
                  <Text style={styles.aboutMeText}>Education</Text>
                </View>
                <EducationProfileComponent
                  college={'Indian Institute of Technology'}
                  degree={'Master of Technology (M.Tech)'}
                  branch={'Machine Learning'}
                  timePeriodFrom={'2006'}
                  timePeriodTo={'2008'}
                />
                <EducationProfileComponent
                  college={'Indian Institute of Technology'}
                  degree={'Bachelor of Technology (B.Tech)'}
                  branch={'Computer Science and Engineering'}
                  timePeriodFrom={'2004'}
                  timePeriodTo={'2006'}
                />
              </View>
            </View>
          </View>
        </View>
        <View style={styles.myRoadmapsContainer}>
          <View style={styles.bottomRoadmapsTopContainer}>
            <Text style={styles.roadmapsHeadingText}>My Roadmaps</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>
          <View style={styles.roadmapsList}>
            <RoadmapPreviewBox
              numberOfInsightfuls="1.9k"
              numberOfComments="987"
              navigation={props.navigation}
            />
            <RoadmapPreviewBox
              numberOfInsightfuls="1.6k"
              numberOfComments="560"
              navigation={props.navigation}
            />
          </View>
        </View>

        <View style={styles.savedRoadmapsContainer}>
          <View style={styles.bottomRoadmapsTopContainer}>
            <Text style={styles.roadmapsHeadingText}>Saved Roadmaps</Text>
            <Text style={styles.seeAllText}>See all</Text>
          </View>
          <View style={styles.roadmapsList}>
            <RoadmapPreviewBox
              numberOfInsightfuls="200"
              numberOfComments="98"
              navigation={props.navigation}
            />
            <RoadmapPreviewBox
              numberOfInsightfuls="123"
              numberOfComments="43"
              navigation={props.navigation}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ProfileScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  insideContainer: {
    marginHorizontal: wp('6.4%'),
    marginTop: wp('6.4%'),
  },
  topContactBackgroundcard: {
    backgroundColor: Colors.lightGreyBackgroundColor,
    width: wp('87.2%'),
    borderRadius: wp('2.67%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameText: {
    fontSize: wp('5.34%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginTop: wp('3.2%'),
    textAlign: 'center',
  },
  headingText: {
    marginTop: wp('1.067%'),
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
  },
  socialMediaIcons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: wp('40.534%'),
    marginTop: wp('3.2%'),
    marginBottom: wp('6.4%'),
  },
  editProfileButton: {
    width: wp('87.2%'),
    height: wp('16%'),
    backgroundColor: Colors.lightBlueButtonColor,
    marginTop: wp('6.4%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  editProfileButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  aboutMeOuterContainer: {
    borderRadius: wp('2.667%'),
    shadowOffset: {width: 0, height: wp('1.9%')},
    shadowOpacity: 0.1,
    blackShadeShadowColor: Colors.blackShadowColor,
    shadowRadius: wp('1%'),
    elevation: wp('-1.8%'),
  },
  aboutMeInnerContainer: {
    marginHorizontal: wp('4.267%'),
    marginTop: wp('4.267%'),
    marginBottom: wp('4.267%'),
  },
  aboutMeProfileIcon: {
    height: wp('6.4%'),
    width: wp('6.4%'),
  },
  aboutMeTopHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  aboutMeText: {
    marginLeft: wp('2.134%'),
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    marginTop: wp('-1.2%'),
  },
  aboutMeLongTextContainer: {
    marginTop: wp('3.2%'),
  },
  socialIndividualMediaIcon: {
    width: wp('10.667%'),
    height: wp('10.667%'),
  },
  aboutMeLongText: {
    textAlign: 'justify',
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4.267%'),
    color: Colors.lightBlackFontDescriptionColor,
  },
  scrollView: {
    marginBottom: wp('20%'),
  },
  shadowContainer: {
    marginTop: wp('8.267%'),
    borderRadius: wp('2.67%'),
    shadowOffset: {width: 0, height: wp('1.9%')},
    shadowOpacity: 0.1,
    blackShadeShadowColor: Colors.blackShadowColor,
    shadowRadius: wp('1%'),
    elevation: wp('1.8%'),
    backgroundColor: Colors.whiteBackgroundColor,
    paddingTop: wp('-3%'),
    borderTopColor: Colors.blackShadowColor,
    borderTopWidth: Platform.OS === 'ios' ? 1 : 0,
  },
  myRoadmapsContainer: {
    marginTop: wp('10.667%'),
  },
  savedRoadmapsContainer: {
    marginTop: wp('6.4%'),
    marginBottom: wp('10%'),
  },
  bottomRoadmapsTopContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: wp('6.4%'),
  },
  roadmapsHeadingText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    color: Colors.blackShadeFontColor,
  },
  seeAllText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.734%'),
    color: Colors.blueLinkButtonColor,
    marginTop: wp('1%'),
  },
  roadmapsList: {
    marginTop: wp('4.267%'),
  },
  userProfileIcon: {
    width: wp('18.4%'),
    height: wp('18.4%'),
    marginTop: wp('4.267%'),
  },
});
