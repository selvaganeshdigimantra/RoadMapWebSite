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
import {useComments} from '../common-hook/useComments';
import {likeRoadmapRequest, unlikeRoadmapRequest} from '../../apis/apis';
import {useNavigation} from '@react-navigation/native';

//TODO : bullet point used in below code should be centered aligned
function RoadmapPreviewBox(props) {
  const {
    comments,
    isCommentModalVisible,
    handleCommentPress,
    handleCloseCommentModal,
    handleAddComment,
  } = useComments();

  const navigation = useNavigation();
  const navigationToUse = props?.navigation ?? navigation;

  const [isLiked, setIsLiked] = useState(Boolean(props?.roadmap?.is_liked));
  const [likesCount, setLikesCount] = useState(
    typeof props?.roadmap?.number_of_likes === 'number'
      ? props.roadmap.number_of_likes
      : Number(props?.roadmap?.number_of_likes) || 0,
  );
  const [isProcessingLike, setIsProcessingLike] = useState(false);

  useEffect(() => {
    setIsLiked(Boolean(props?.roadmap?.is_liked));
    setLikesCount(
      typeof props?.roadmap?.number_of_likes === 'number'
        ? props.roadmap.number_of_likes
        : Number(props?.roadmap?.number_of_likes) || 0,
    );
  }, [props?.roadmap?.is_liked, props?.roadmap?.number_of_likes]);

  const handleLikeToggle = useCallback(async () => {
    const roadmapId = props?.roadmap?.id;
    if (!roadmapId || isProcessingLike) {
      return;
    }

    const nextLikedState = !isLiked;
    setIsProcessingLike(true);

    if (nextLikedState) {
      setIsLiked(true);
      setLikesCount(prev => prev + 1);
      try {
        await likeRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error liking roadmap:', error);
        setIsLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } finally {
        setIsProcessingLike(false);
      }
    } else {
      setIsLiked(false);
      setLikesCount(prev => Math.max(0, prev - 1));
      try {
        await unlikeRoadmapRequest(roadmapId, navigationToUse);
      } catch (error) {
        console.error('Error unliking roadmap:', error);
        setIsLiked(true);
        setLikesCount(prev => prev + 1);
      } finally {
        setIsProcessingLike(false);
      }
    }
  }, [isLiked, isProcessingLike, navigationToUse, props?.roadmap?.id]);

  return (
    <>
      <View style={styles.outsideContainer}>
        <TouchableOpacity
          activeOpacity={1.0}
          onPress={() =>
            navigationToUse?.navigate?.('ViewRoadmapScreen', {
              showPublishButton: false,
              roadmap: props?.roadmap,
            })
          }>
          <View style={styles.container}>
            <View style={styles.insideContainer}>
              <HeaderProfileComponent userDetails={props?.roadmap?.author} />
              <Text numberOfLines={2} style={styles.headingTextStyle}>
                {props?.roadmap?.heading}
              </Text>
              <Text numberOfLines={2} style={styles.descriptionTextStyle}>
                {props?.roadmap?.description}
              </Text>
              <Text numberOfLines={1} style={styles.dateAndTimeTextStyle}>
                {props?.roadmap?.creation_date}{' '}
                <Text style={styles.bulletPointTextStyle}> {'\u2B24'}</Text>{' '}
                {props?.roadmap?.creation_time}{' '}
                <Text style={styles.bulletPointTextStyle}> {'\u2B24'} </Text>{' '}
                {props?.roadmap?.duration} duration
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
                    number={props?.roadmap?.number_of_comments}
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
                />
              </View>
            </View>
          </View>
        </TouchableOpacity>
      </View>

      <CommentBottomSheet
        visible={isCommentModalVisible}
        onClose={handleCloseCommentModal}
        comments={comments}
        onAddComment={handleAddComment}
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
