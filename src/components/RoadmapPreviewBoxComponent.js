import React, {useState, useEffect, useCallback} from 'react';
import {View, Text, StyleSheet, Platform, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../utils/Colors';
import HeaderProfileComponent from './HeaderProfileCompoenent';
import IconAndInfoButton from './Buttons/IconAndInfoButton';
import InsightfulUnfilledIcon from '../../assets/Icons/InsightfulUnfilledIcon.svg';
import InsightfulFilledIcon from '../../assets/Icons/InsightfulFilledIcon.svg';
import CommentIcon from '../../assets/Icons/CommentIcon.svg';
import BookmarkFilledIcon from '../../assets/Icons/BookmarkFilledIcon.svg';
import BookmarkUnfilledIcon from '../../assets/Icons/BookmarkUnfilledIcon.svg';
import CommentBottomSheet from './Modals/CommentBottomSheet';
import InsightfulBottomSheet from './Modals/InsightfulBottomSheet';
import ProfileIcon from '../Icons/ProfileIcon';
import {
  likeRoadmapRequest,
  unlikeRoadmapRequest,
  saveRoadmapRequest,
  unsaveRoadmapRequest,
} from '../../apis/apis';
import {useNavigation} from '@react-navigation/native';

//TODO : bullet point used in below code should be centered aligned
function RoadmapPreviewBox(props) {
  const {
    roadmap,
    navigation: navigationProp,
    onLikeChange,
    onSaveChange,
  } = props;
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

  const navigation = useNavigation();
  const navigationToUse = navigationProp ?? navigation;

  const roadmapId = roadmap?.id;

  const initialIsLiked = Boolean(roadmap?.is_liked);
  const initialLikesCount =
    typeof roadmap?.number_of_likes === 'number'
      ? roadmap.number_of_likes
      : Number(roadmap?.number_of_likes) || 0;
  const initialIsSaved = Boolean(roadmap?.is_saved);

  const [isLiked, setIsLiked] = useState(initialIsLiked);
  const [likesCount, setLikesCount] = useState(initialLikesCount);
  const [isProcessingLike, setIsProcessingLike] = useState(false);
  const [isSaved, setIsSaved] = useState(initialIsSaved);
  const [isProcessingSave, setIsProcessingSave] = useState(false);

  useEffect(() => {
    const nextIsLiked = Boolean(roadmap?.is_liked);
    const nextLikesCount =
      typeof roadmap?.number_of_likes === 'number'
        ? roadmap.number_of_likes
        : Number(roadmap?.number_of_likes) || 0;
    const nextIsSaved = Boolean(roadmap?.is_saved);

    setIsLiked(nextIsLiked);
    setLikesCount(nextLikesCount);
    setIsSaved(nextIsSaved);
  }, [roadmap?.is_liked, roadmap?.number_of_likes, roadmap?.is_saved]);

  const handleLikeToggle = useCallback(async () => {
    if (!roadmapId || isProcessingLike) {
      return;
    }

    const nextLikedState = !isLiked;
    setIsProcessingLike(true);

    if (nextLikedState) {
      const increasedLikes = likesCount + 1;
      setIsLiked(true);
      setLikesCount(increasedLikes);
      onLikeChange?.(roadmapId, {isLiked: true, likesCount: increasedLikes});
      try {
        await likeRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error liking roadmap:', error);
        const revertedLikes = Math.max(0, increasedLikes - 1);
        setIsLiked(false);
        setLikesCount(revertedLikes);
        onLikeChange?.(roadmapId, {isLiked: false, likesCount: revertedLikes, error: true});
      } finally {
        setIsProcessingLike(false);
      }
    } else {
      const decreasedLikes = Math.max(0, likesCount - 1);
      setIsLiked(false);
      setLikesCount(decreasedLikes);
      onLikeChange?.(roadmapId, {isLiked: false, likesCount: decreasedLikes});
      try {
        await unlikeRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error unliking roadmap:', error);
        const revertedLikes = decreasedLikes + 1;
        setIsLiked(true);
        setLikesCount(revertedLikes);
        onLikeChange?.(roadmapId, {isLiked: true, likesCount: revertedLikes, error: true});
      } finally {
        setIsProcessingLike(false);
      }
    }
  }, [isLiked, isProcessingLike, navigationToUse, roadmapId, likesCount, onLikeChange]);

  const handleInsightfulNumberPress = useCallback(() => {
    // Open insightful modal when clicking on the number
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

  const handleSaveToggle = useCallback(async () => {
    if (!roadmapId || isProcessingSave) {
      return;
    }

    const nextSavedState = !isSaved;
    setIsProcessingSave(true);

    if (nextSavedState) {
      setIsSaved(true);
      onSaveChange?.(roadmapId, {isSaved: true});
      try {
        await saveRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error saving roadmap:', error);
        setIsSaved(false);
        onSaveChange?.(roadmapId, {isSaved: false, error: true});
      } finally {
        setIsProcessingSave(false);
      }
    } else {
      setIsSaved(false);
      onSaveChange?.(roadmapId, {isSaved: false});
      try {
        await unsaveRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error unsaving roadmap:', error);
        setIsSaved(true);
        onSaveChange?.(roadmapId, {isSaved: true, error: true});
      } finally {
        setIsProcessingSave(false);
      }
    }
  }, [isSaved, isProcessingSave, navigationToUse, roadmapId, onSaveChange]);

  return (
    <>
      <View style={styles.outsideContainer}>
        <TouchableOpacity
          activeOpacity={1.0}
          onPress={() =>
            navigationToUse?.navigate?.('ViewRoadmapScreen', {
              showPublishButton: false,
              roadmap,
            })
          }>
          <View style={styles.container}>
            <View style={styles.insideContainer}>
              <HeaderProfileComponent userDetails={roadmap?.author} />
              <Text numberOfLines={2} style={styles.headingTextStyle}>
                {roadmap?.heading}
              </Text>
              <Text numberOfLines={2} style={styles.descriptionTextStyle}>
                {roadmap?.description}
              </Text>
              <Text numberOfLines={1} style={styles.dateAndTimeTextStyle}>
                {roadmap?.creation_date}{' '}
                <Text style={styles.bulletPointTextStyle}> {'\u2B24'}</Text>{' '}
                {roadmap?.creation_time}{' '}
                <Text style={styles.bulletPointTextStyle}> {'\u2B24'} </Text>{' '}
                {roadmap?.duration} duration
              </Text>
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
                    onPress={handleLikeToggle}
                    isFilled={isLiked}
                    disabled={isProcessingLike}
                  />
                  
                  {/* Comment Icon Button */}
                  <IconAndInfoButton
                    number={roadmap?.number_of_comments}
                    filledIcon={<CommentIcon width={'100%'} height={'100%'} />}
                    UnfilledIcon={
                      <CommentIcon width={'100%'} height={'100%'} />
                    }
                    showNumber
                    onPress={handleCommentPress}
                  />
                </View>
                <IconAndInfoButton
                  filledIcon={
                    <BookmarkFilledIcon width={'100%'} height={'100%'} />
                  }
                  UnfilledIcon={
                    <BookmarkUnfilledIcon width={'100%'} height={'100%'} />
                  }
                  showNumber={false}
                  onPress={handleSaveToggle}
                  isFilled={isSaved}
                  disabled={isProcessingSave}
                />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <CommentBottomSheet
        visible={isCommentModalVisible}
        onClose={handleCloseCommentModal}
        roadmapId={roadmapId}
      />

      <InsightfulBottomSheet
        visible={isInsightfulModalVisible}
        onClose={handleCloseInsightfulModal}
      />
    </>
  );
}

export default RoadmapPreviewBox;

const styles = StyleSheet.create({
  outsideContainer: {
    backgroundColor: Colors.whiteBackgroundColor,
    zIndex: 20,
  },
  //add top border shadow in ios , done for android
  container: {
    marginRight: wp('6.4%'),
    marginLeft: wp('6.4%'),
    marginBottom: wp('4.267%'),
    borderRadius: wp('2.67%'),
    shadowOffset: {width: 0, height: wp('1.9%')},
    shadowOpacity: 0.1,
    blackShadeShadowColor: Colors.blackShadowColor,
    shadowRadius: wp('1%'),
    elevation: wp('1.8%'),
    backgroundColor: Colors.whiteBackgroundColor,
    marginTop: wp('0.5%'),
    borderTopColor: Colors.blackShadowColor,
    // borderTopWidth: Platform.OS === 'ios' ? 1 : 0,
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
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.navyBluethemeColor,
    fontWeight: '600',
    marginTop: wp('4.267%'),
  },
  descriptionTextStyle: {
    fontSize: wp('3.734%'),
    textAlign: 'justify',
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
  },
  dateAndTimeTextStyle: {
    marginTop: wp('2.134%'),
    fontSize: wp('3.2%'),
    textAlign: 'justify',
    color: Colors.greyShadeFontColor,
    fontFamily: 'BeVietnamProRegular',
  },
  bulletPointTextStyle: {
    fontSize: Platform.OS === 'android' ? wp('1.8%') : wp('1.23'),
    color: Colors.greyShadeFontColor,
  },
  profileInfo: {
    marginLeft: wp('2.133%'),
  },
  buttonConatiner: {
    marginTop: wp('4.267%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  leftSieButtonContainer: {
    flexDirection: 'row',
    gap: wp('3.2%'),
  },
  leftSieSecondButtonContainer: {
    marginLeft: wp('3.2%'),
  },
  insightfulBox: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp('1.0%'),
    marginTop: wp('3.6%'),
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
    color: Colors.blackishGreyShadeButtonColor,
    fontWeight: '500',
  },
});
