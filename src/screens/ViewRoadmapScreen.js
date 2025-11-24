import React, {useState, useCallback} from 'react';
import {
  StyleSheet,
  View,
  Text,
  Platform,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {SafeAreaView} from 'react-native-safe-area-context';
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
import {useRoute, useNavigation} from '@react-navigation/native';
import {usePublishRoadmap} from '../../apis/apis';
import CommentBottomSheet from '../components/Modals/CommentBottomSheet';
import InsightfulBottomSheet from '../components/Modals/InsightfulBottomSheet';
import ProfileIcon from '../Icons/ProfileIcon';
import {useDispatch} from 'react-redux';
import {
  roadmapStepsComponentArrayAction,
  roadmapStepsDataAction,
  addRoadmapLastStepAction,
} from '../Redux/Actions/AddRoadmapScreen-Actions';
import {roadmapStepBasicDetails} from '../utils/AddRoadmapStepsDataUtils';

//TODO text in description cutting from right.
//TODO text align should be proper in paaragraphs
//TODO back button in BackScreenHeader navigating to different screen
//TODO toggle insightful/comment/bookmark And edit/puiblish buttons based on respenctive page conditions

function ViewRoadmapScreen(props) {
  const [isPublishing, setIsPublishing] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const dispatch = useDispatch();
  const navigation = useNavigation();
  const publishRoadmapMutation = usePublishRoadmap();

  const route = useRoute();
  const {roadmap, showPublishButton, selectedSubtopic} = route.params || {};

  const transformRoadmapData = useCallback(() => {
    // Validate subtopic ID - must be a positive number
    if (!selectedSubtopic || !selectedSubtopic.id || selectedSubtopic.id < 0) {
      throw new Error('Invalid subtopic selected. Please select a valid category and subtopic.');
    }

    return {
      author_id: roadmap.author.id,
      subtopic_id: selectedSubtopic.id,
      heading: roadmap.heading,
      description: roadmap.description,
      roadmap_steps: roadmap.steps,
    };
  }, [selectedSubtopic, roadmap]);

  const [isCommentModalVisible, setIsCommentModalVisible] = useState(false);
  const [isInsightfulModalVisible, setIsInsightfulModalVisible] = useState(false);

  const handleCommentPress = useCallback(() => {
    setIsCommentModalVisible(true);
  }, []);

  const handleCloseCommentModal = useCallback(() => {
    setIsCommentModalVisible(false);
  }, []);

  const handleInsightfulPress = useCallback(() => {
    setIsInsightfulModalVisible(true);
  }, []);

  const handleCloseInsightfulModal = useCallback(() => {
    setIsInsightfulModalVisible(false);
  }, []);

  const handleInsightfulNumberPress = useCallback(() => {
    handleInsightfulPress();
  }, [handleInsightfulPress]);

  // Format number for display (e.g., 1900 -> "1.9k")
  const formatInsightfulCount = useCallback((count) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  }, []);

  // Hardcoded profile pictures for stacked display (matching Figma)
  const insightfulUsers = [
    {id: 1},
    {id: 2},
    {id: 3},
  ];

  // Get likes count from roadmap
  const likesCount = typeof roadmap?.number_of_likes === 'number'
    ? roadmap.number_of_likes
    : Number(roadmap?.number_of_likes) || 1900; // Default to 1900 for "1.9k" display

  const handlePublishOnPress = useCallback(async () => {
    // Prevent double clicking
    if (isPublishing || publishRoadmapMutation.isPending) {
      return;
    }

    try {
      setIsPublishing(true);

      const roadmapData = transformRoadmapData();

      await publishRoadmapMutation.mutateAsync(roadmapData);

      // Show success toast
      setToastMessage('Your roadmap has been published successfully!');
      setToastVisible(true);

      // Clear all Redux state
      dispatch(roadmapStepsComponentArrayAction([]));
      dispatch(roadmapStepsDataAction([roadmapStepBasicDetails]));
      dispatch(addRoadmapLastStepAction(1));

      // Navigate to home after a short delay to show toast
      setTimeout(() => {
        setToastVisible(false);
        navigation.navigate('HomeScreen');
      }, 2000);
    } catch (error) {
      const errorMessage = error?.message || error?.response?.data?.reason || 'Failed to publish roadmap. Please try again.';
      setToastMessage(`Error: ${errorMessage}`);
      setToastVisible(true);
      
      // Hide toast after 3 seconds
      setTimeout(() => {
        setToastVisible(false);
      }, 3000);
    } finally {
      setIsPublishing(false);
    }
  }, [transformRoadmapData, publishRoadmapMutation, isPublishing, dispatch, navigation]);

  const handleEditOnPress = useCallback(() => {
    //TODO write logic here for on press edit button
  }, []);

  //TODO remove comments in future
  return (
    <SafeAreaView style={styles.container}>
      <BackScreenHeader navigation={props.navigation} />
      {/* Toast for success/error messages */}
      {toastVisible && (
        <TouchableOpacity 
          activeOpacity={1} 
          onPress={() => setToastVisible(false)} 
          style={styles.toastOverlay}>
          <View pointerEvents="none" style={styles.toastContainer}>
            <Text style={styles.toastText} numberOfLines={3}>
              {toastMessage}
            </Text>
            <View style={styles.toastCloseArea}>
              <Text style={styles.toastCloseIcon}>×</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}
      <ScrollView
        style={styles.scrollViewStyle}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <HeaderProfileComponent userDetails={roadmap?.author} />
          <Text numberOfLines={1} style={styles.dateAndTimeTextStyle}>
            Today <Text style={styles.bulletPointTextStyle}> {'\u2B24'}</Text>{' '}
            12:30PM{' '}
            <Text style={styles.bulletPointTextStyle}> {'\u2B24'} </Text> 12
            months duration
          </Text>
        </View>
        <View style={styles.topicAndDescriptionComponent}>
          <Text style={styles.headingTextStyle}>
            {/* How I Landed Job At Google */}
            {roadmap?.heading}
          </Text>
          <Text style={styles.descriptionTextStyle}>
            {/* This is the story of how I landed the job. I didn’t have much 
            full-time work experience. I was coming fresh off a Master’s 
            Degree in International Business. On my CV I had a year’s stint 
            at Jason Enterprises and two short international internships. Let’s 
            look at my roadmap! */}
            {roadmap?.description}
          </Text>
        </View>
        <HorizontalThickRoad
          width={'100%'}
          height={wp('15%')}
          style={styles.horizonatlRoadIcon}
        />
        <View style={styles.roadmapStepsContainer}>
          {roadmap?.steps.map((item, index) => (
            <ViewRoadmapSteps
              key={item.id || `step-${index}`}
              stepNo={index + 1}
              title={item.heading}
              durationNumber={item.duration}
              duration={'Hours'} // TODO: FIX THIS BASED ON BACKEND FIX
              existingRoadmapLinkBoolean={item.linked_roadmap != null}
              existingRoadmapLinkText={
                item.linked_roadmap != null ? item.linked_roadmap : ''
              }
              stepTextDescriptionBoolean={item.description !== ''}
              stepTextDescription={item.description}
            />
          ))}
        </View>
        {showPublishButton ? (
          <View>
            <TouchableOpacity onPress={handleEditOnPress}>
              <View style={styles.editContainer}>
                <Text style={styles.editText}>Edit</Text>
              </View>
            </TouchableOpacity>
            <TouchableOpacity
              onPress={handlePublishOnPress}
              disabled={isPublishing || publishRoadmapMutation.isPending}>
              <View
                style={[
                  styles.publishContainer,
                  (isPublishing || publishRoadmapMutation.isPending) &&
                    styles.publishContainerDisabled,
                ]}>
                <Text
                  style={[
                    styles.publishText,
                    (isPublishing || publishRoadmapMutation.isPending) &&
                      styles.publishTextDisabled,
                  ]}>
                  {isPublishing || publishRoadmapMutation.isPending
                    ? 'Publishing...'
                    : 'Publish'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.bottomContainer}>
            {/* Insightful Box - Matching Figma Design */}
            {likesCount > 0 && (
              <TouchableOpacity
                style={styles.insightfulBox}
                onPress={handleInsightfulNumberPress}
                activeOpacity={0.7}>
                <View style={styles.profilePicturesContainer}>
                  {insightfulUsers.map((user, index) => (
                    <View
                      key={user.id}
                      style={[
                        styles.stackedProfilePicture,
                        {
                          marginLeft: index > 0 ? wp('-2.5%') : 0,
                          zIndex: insightfulUsers.length - index,
                        },
                      ]}>
                      <View style={styles.stackedAvatar}>
                        <ProfileIcon
                          width={'100%'}
                          height={'100%'}
                          color={Colors.greyShadeFontColor}
                        />
                      </View>
                    </View>
                  ))}
                </View>
                <Text style={styles.insightfulCountText}>
                  {formatInsightfulCount(likesCount)} found this insightful
                </Text>
              </TouchableOpacity>
            )}

            <View style={styles.buttonConatiner}>
              <View style={styles.leftSieButtonContainer}>
                {/* Insightful Icon Button (Toggle) */}
                <IconAndInfoButton
                  number={''}
                  UnfilledIcon={
                    <InsightfulUnfilledIcon width={'100%'} height={'100%'} />
                  }
                  filledIcon={
                    <InsightfulFilledIcon width={'100%'} height={'100%'} />
                  }
                  showNumber={false}
                />
                <View style={styles.leftSieSecondButtonContainer}>
                  <IconAndInfoButton
                    number={roadmap?.number_of_comments || '987'}
                    filledIcon={<CommentIcon width={'100%'} height={'100%'} />}
                    UnfilledIcon={
                      <CommentIcon width={'100%'} height={'100%'} />
                    }
                    showNumber
                    onPress={handleCommentPress}
                  />
                </View>
              </View>
              <IconAndInfoButton
                filledIcon={
                  <BookmarkFilledIcon width={'100%'} height={'100%'} />
                }
                UnfilledIcon={
                  <BookmarkUnfilledIcon width={'100%'} height={'100%'} />
                }
                showNumber={false}
              />
            </View>
          </View>
        )}
      </ScrollView>

      <CommentBottomSheet
        visible={isCommentModalVisible}
        onClose={handleCloseCommentModal}
        roadmapId={roadmap?.id}
      />

      <InsightfulBottomSheet
        visible={isInsightfulModalVisible}
        onClose={handleCloseInsightfulModal}
      />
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
    marginLeft: wp('6.4%'),
  },
  dateAndTimeTextStyle: {
    marginTop: wp('6.4%'),
    fontSize: wp('3.2%'),
    textAlign: 'justify',
    color: Colors.greyShadeFontColor,
    fontFamily: 'BeVietnamProRegular',
  },
  bulletPointTextStyle: {
    fontSize: Platform.OS === 'android' ? wp('1.8%') : wp('1.23%'),
    color: Colors.greyShadeFontColor,
  },
  headingTextStyle: {
    fontSize: wp('5.334%'),
    textAlign: 'justify',
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.navyBluethemeColor,
    fontWeight: '600',
    marginTop: wp('4.267%'),
  },
  descriptionTextStyle: {
    marginTop: wp('4.2667%'),
    fontSize: wp('4.267%'),
    textAlign: 'justify',
    fontFamily: 'BeVietnamProRegular',
    color: Colors.lightBlackFontDescriptionColor,
    lineHeight: wp('6.934%'),
  },
  topicAndDescriptionComponent: {
    marginRight: wp('6.4%'),
    marginLeft: wp('6.4%'),
  },
  horizonatlRoadIcon: {
    marginTop: wp('6.4%'),
  },
  roadmapStepsContainer: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
  },
  buttonConatiner: {
    marginTop: wp('4.267%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSieButtonContainer: {
    flexDirection: 'row',
  },
  leftSieSecondButtonContainer: {
    marginLeft: wp('3.2%'),
  },
  bottomContainer: {
    marginTop: wp('24%'),
    paddingTop: wp('4.267%'),
    paddingRight: wp('6.4%'),
    paddingLeft: wp('6.4%'),
    paddingBottom: wp('8.534%'),
  },
  editContainer: {
    width: wp('87.2%'),
    marginLeft: wp('6.4%'),
    height: wp('16%'),
    backgroundColor: Colors.lightBlueButtonColor,
    marginTop: wp('14.9334%'),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  editText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  publishContainer: {
    marginTop: wp('6.4%'),
    width: wp('87.2%'),
    marginLeft: wp('6.4%'),
    marginBottom: wp('20%'),
    height: wp('16%'),
    backgroundColor: Colors.navyBluethemeColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  publishText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor,
  },
  publishContainerDisabled: {
    backgroundColor: Colors.greyShadeFontColor,
    opacity: 0.6,
  },
  publishTextDisabled: {
    color: Colors.whiteBackgroundColor,
    opacity: 0.8,
  },
  toastOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: wp('6%'),
    zIndex: 999,
  },
  toastContainer: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('3.2%'),
    paddingVertical: wp('3.6%'),
    paddingHorizontal: wp('4.8%'),
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
    flexDirection: 'row',
    alignItems: 'center',
  },
  toastText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.8%'),
    color: Colors.blackShadeFontColor,
    textAlign: 'left',
    flexShrink: 1,
    flexGrow: 1,
  },
  toastCloseArea: {
    marginLeft: wp('3%'),
    alignSelf: 'flex-start',
  },
  toastCloseIcon: {
    fontSize: wp('5.8%'),
    lineHeight: wp('5.8%'),
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
  },
  insightfulBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp('2.67%'),
  },
  profilePicturesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: wp('2.134%'),
    height: wp('5.33%'),
    justifyContent: 'flex-start',
  },
  stackedProfilePicture: {
    width: wp('5.33%'),
    height: wp('5.33%'),
  },
  stackedAvatar: {
    width: wp('5.33%'),
    height: wp('5.33%'),
    borderRadius: wp('2.67%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: wp('0.4%'),
    borderColor: Colors.whiteBackgroundColor,
    overflow: 'hidden',
  },
  insightfulCountText: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    fontWeight: '400',
  },
});
