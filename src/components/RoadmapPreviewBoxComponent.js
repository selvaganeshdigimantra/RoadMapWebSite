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

  const handleCommentPress = useCallback(() => {
    setIsCommentModalVisible(true);
  }, []);

  const handleCloseCommentModal = useCallback(() => {
    setIsCommentModalVisible(false);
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
              <View style={styles.buttonConatiner}>
                <View style={styles.leftSieButtonContainer}>
                  <IconAndInfoButton
                    number={likesCount}
                    UnfilledIcon={
                      <InsightfulUnfilledIcon width={'100%'} height={'100%'} />
                    }
                    filledIcon={
                      <InsightfulFilledIcon width={'100%'} height={'100%'} />
                    }
                    showNumber
                    onPress={handleLikeToggle}
                    isFilled={isLiked}
                    disabled={isProcessingLike}
                  />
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
});
