import React, {useState, useMemo, useCallback} from 'react';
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
import {useSelector} from 'react-redux';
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
import {useRoute} from '@react-navigation/native';
import {usePublishRoadmap} from '../../apis/apis';
import {currentUser} from '../utils/AuthListener';
import CommentBottomSheet from '../components/Modals/CommentBottomSheet';
import {useComments} from '../common-hook/useComments';

//TODO text in description cutting from right.
//TODO text align should be proper in paaragraphs
//TODO back button in BackScreenHeader navigating to different screen
//TODO toggle insightful/comment/bookmark And edit/puiblish buttons based on respenctive page conditions

function ViewRoadmapScreen(props) {
  const [isPublishing, setIsPublishing] = useState(false);
  const roadmapStepsData = useSelector(
    state => state.addRoadmapStepsDataReducer.roadmapStepsData,
  );

  const publishRoadmapMutation = usePublishRoadmap();

  const roadmapStepsDataDuplicate = useMemo(
    () => [...roadmapStepsData],
    [roadmapStepsData],
  );
  const roadmapStepDataFirstObject = useMemo(
    () => roadmapStepsDataDuplicate[0],
    [roadmapStepsDataDuplicate],
  );
  const roadmapStepsDataArrlength = roadmapStepsDataDuplicate.length;
  const roadmapStepsRenderMapDataArr = useMemo(
    () => roadmapStepsDataDuplicate.splice(1, roadmapStepsDataArrlength),
    [roadmapStepsDataDuplicate, roadmapStepsDataArrlength],
  );

  const route = useRoute();
  const {showPublishButton, selectedSubtopic} = route.params || {};

  const transformRoadmapData = useCallback(() => {
    const roadmapSteps = roadmapStepsRenderMapDataArr.map(step => ({
      heading: step.stepTitle || '',
      description: step.stepDescription || '',
      duration: step.stepDurationNumber || 0,
      linked_roadmap_id: step.existingRoadmap ? 1 : null,
    }));

    const user = currentUser();
    const authorId = user ? user.uid : -1;

    const subtopicId = selectedSubtopic?.id ? selectedSubtopic?.id : -1;

    return {
      author_id: authorId,
      subtopic_id: subtopicId,
      heading: roadmapStepDataFirstObject.roadmapTitle || '',
      description: roadmapStepDataFirstObject.roadmapDescription || '',
      roadmap_steps: roadmapSteps,
    };
  }, [
    roadmapStepsRenderMapDataArr,
    roadmapStepDataFirstObject,
    selectedSubtopic,
  ]);

  const {
    comments,
    isCommentModalVisible,
    handleCommentPress,
    handleCloseCommentModal,
    handleAddComment,
  } = useComments();

  //TODO Currently using alerts, it should be replaced by toast messages
  const handlePublishOnPress = useCallback(async () => {
    try {
      setIsPublishing(true);

      const roadmapData = transformRoadmapData();

      await publishRoadmapMutation.mutateAsync(roadmapData);

      Alert.alert('Success', 'Your roadmap has been published successfully!', [
        {
          text: 'OK',
        },
      ]);
    } catch (error) {
      Alert.alert('Error', 'Failed to publish roadmap. Please try again.', [
        {text: 'OK'},
      ]);
    } finally {
      setIsPublishing(false);
    }
  }, [transformRoadmapData, publishRoadmapMutation]);

  const handleEditOnPress = useCallback(() => {
    //TODO write logic here for on press edit button
  }, []);

  //TODO remove comments in future
  return (
    <SafeAreaView style={styles.container}>
      <BackScreenHeader navigation={props.navigation} />
      <ScrollView
        style={styles.scrollViewStyle}
        showsHorizontalScrollIndicator={false}>
        <View style={styles.profileHeader}>
          <HeaderProfileComponent
            personName={'Keerti Reddy'}
            heading={'Software Engineer @ Google'}
          />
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
            {roadmapStepDataFirstObject.roadmapTitle}
          </Text>
          <Text style={styles.descriptionTextStyle}>
            {/* This is the story of how I landed the job. I didn’t have much 
            full-time work experience. I was coming fresh off a Master’s 
            Degree in International Business. On my CV I had a year’s stint 
            at Jason Enterprises and two short international internships. Let’s 
            look at my roadmap! */}
            {roadmapStepDataFirstObject.roadmapDescription}
          </Text>
        </View>
        <HorizontalThickRoad
          width={'100%'}
          height={wp('15%')}
          style={styles.horizonatlRoadIcon}
        />
        <View style={styles.roadmapStepsContainer}>
          {roadmapStepsRenderMapDataArr.map(item => (
            <ViewRoadmapSteps
              stepNo={item.stepNo}
              title={item.stepTitle}
              durationNumber={item.stepDurationNumber}
              duration={item.stepDuration}
              existingRoadmapLinkBoolean={item.existingRoadmap != null}
              existingRoadmapLinkText={
                item.existingRoadmap != null ? item.existingRoadmap : ''
              }
              stepTextDescriptionBoolean={item.stepDescription !== ''}
              stepTextDescription={item.stepDescription}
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
            <View style={styles.buttonConatiner}>
              <View style={styles.leftSieButtonContainer}>
                <IconAndInfoButton
                  number={'1.9k'}
                  UnfilledIcon={
                    <InsightfulUnfilledIcon width={'100%'} height={'100%'} />
                  }
                  filledIcon={
                    <InsightfulFilledIcon width={'100%'} height={'100%'} />
                  }
                  showNumber
                />
                <View style={styles.leftSieSecondButtonContainer}>
                  <IconAndInfoButton
                    number={'987'}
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
        comments={comments}
        onAddComment={handleAddComment}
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
});
