import React, {useRef, useMemo, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {
  BottomSheetBackdrop,
  BottomSheetView,
  BottomSheetFlatList,
} from '@gorhom/bottom-sheet';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import ProfileIcon from '../../Icons/ProfileIcon';

const CommentBottomSheet = ({
  visible,
  onClose,
  comments = [],
  onAddComment,
}) => {
  const sheetRef = useRef();
  const snapPoints = useMemo(() => ['85%'], []);
  const [newComment, setNewComment] = useState('');
  const [expandedComments, setExpandedComments] = useState(new Set());
  const [replyingTo, setReplyingTo] = useState(null);

  const customizedHandleComponent = useCallback(
    () => (
      <View style={styles.handleComponentContainer}>
        <View style={styles.dragIcon}>
          <ModalDragRectangle width={'100%'} height={'100%'} />
        </View>
      </View>
    ),
    [],
  );

  const customizedBackdropComponent = useCallback(
    values => (
      <BottomSheetBackdrop
        {...values}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    [],
  );

  const customBackgroundComponent = useCallback(
    ({style}) => <View style={[styles.bottomSheetBackground, style]} />,
    [],
  );

  const handlePostComment = useCallback(() => {
    if (newComment.trim()) {
      if (replyingTo) {
        onAddComment?.(newComment.trim(), replyingTo.id);
        setExpandedComments(prev => new Set([...prev, replyingTo.id]));
      } else {
        onAddComment?.(newComment.trim());
      }
      setNewComment('');
      setReplyingTo(null);
    }
  }, [newComment, onAddComment, replyingTo]);

  const handleReply = useCallback((commentId, userName) => {
    setReplyingTo({id: commentId, userName});
    setNewComment(`@${userName} `);
    setExpandedComments(prev => new Set([...prev, commentId]));
  }, []);

  const handleToggleReplies = useCallback(commentId => {
    setExpandedComments(prev => {
      const newSet = new Set(prev);
      if (newSet.has(commentId)) {
        newSet.delete(commentId);
      } else {
        newSet.add(commentId);
      }
      return newSet;
    });
  }, []);

  const renderComment = useCallback(
    ({item}) => {
      const hasReplies = item.replies && item.replies.length > 0;
      const isExpanded = expandedComments.has(item.id);

      return (
        <View style={styles.commentContainer}>
          <View style={styles.commentHeader}>
            <View style={styles.userInfo}>
              <View style={styles.avatarContainer}>
                <View style={styles.avatar}>
                  <ProfileIcon
                    width={'100%'}
                    height={'100%'}
                    color={Colors.greyShadeFontColor}
                  />
                </View>
              </View>
              <View style={styles.commentContent}>
                <View style={styles.commentMeta}>
                  <Text style={styles.userName}>{item.userName}</Text>
                  <Text style={styles.timeAgo}>{item.timeAgo}</Text>
                </View>
                <Text style={styles.commentText}>{item.text}</Text>
                <TouchableOpacity
                  style={styles.replyButton}
                  onPress={() => handleReply(item.id, item.userName)}>
                  <Text style={styles.replyText}>Reply</Text>
                </TouchableOpacity>
                {hasReplies && (
                  <TouchableOpacity
                    style={styles.viewMoreRepliesButton}
                    onPress={() => handleToggleReplies(item.id)}>
                    <Text style={styles.viewMoreRepliesText}>
                      {isExpanded
                        ? 'Hide replies'
                        : `View ${item.replies.length} ${
                            item.replies.length === 1 ? 'reply' : 'replies'
                          }`}
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          </View>
          {hasReplies && isExpanded && (
            <View style={styles.repliesContainer}>
              {item.replies.map((reply, index) => (
                <View key={index} style={styles.replyContainer}>
                  <View style={styles.avatarContainer}>
                    <View style={styles.avatar}>
                      <ProfileIcon
                        width={'100%'}
                        height={'100%'}
                        color={Colors.greyShadeFontColor}
                      />
                    </View>
                  </View>
                  <View style={styles.commentContent}>
                    <View style={styles.commentMeta}>
                      <Text style={styles.userName}>{reply.userName}</Text>
                      <Text style={styles.timeAgo}>{reply.timeAgo}</Text>
                    </View>
                    <Text style={styles.commentText}>{reply.text}</Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </View>
      );
    },
    [handleReply, handleToggleReplies, expandedComments],
  );

  React.useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
      setExpandedComments(new Set());
      setReplyingTo(null);
      setNewComment('');
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  return (
    <CustomBottomSheetModal
      bottomSheetRef={sheetRef}
      snapPoints={snapPoints}
      handleComponent={customizedHandleComponent}
      backdropComponent={customizedBackdropComponent}
      backgroundComponent={customBackgroundComponent}
      handleHeight={wp('8%')}
      onDismiss={onClose}>
      <BottomSheetView style={styles.mainContainer}>
        <View style={styles.headerContainerWrapper}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Comments</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <View style={styles.crossIcon}>
                <CrossIconLighter width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.lineIcon}>
            <ThinLineIcon width={'100%'} height={'100%'} />
          </View>
        </View>

        <View style={styles.contentContainer}>
          <BottomSheetFlatList
            data={comments}
            renderItem={renderComment}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            style={styles.commentsList}
            contentContainerStyle={styles.commentsListContent}
          />
        </View>

        <View style={styles.inputSection}>
          <View style={styles.commentInputContainer}>
            <View style={styles.currentUserAvatar}>
              <View style={styles.avatar}>
                <ProfileIcon
                  width={'100%'}
                  height={'100%'}
                  color={Colors.navyBluethemeColor}
                />
              </View>
            </View>
            <TextInput
              style={styles.commentInput}
              placeholder="Type your comment"
              placeholderTextColor={Colors.greyShadeFontColor}
              value={newComment}
              onChangeText={setNewComment}
              multiline
            />
            <TouchableOpacity
              style={styles.postButton}
              onPress={handlePostComment}
              disabled={!newComment.trim()}>
              <Text style={styles.postButtonText}>Post</Text>
            </TouchableOpacity>
          </View>
        </View>
      </BottomSheetView>
    </CustomBottomSheetModal>
  );
};

const styles = StyleSheet.create({
  dragIcon: {
    width: wp('17.6%'),
    height: wp('1.6%'),
    marginTop: wp('3.2%'),
  },
  handleComponentContainer: {
    alignItems: 'center',
    width: wp('100%'),
  },
  bottomSheetBackground: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: wp('5.3334%'),
    borderTopRightRadius: wp('5.3334%'),
    overflow: 'hidden',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  headerContainerWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  headerContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: wp('2%'),
    paddingHorizontal: wp('6%'),
    width: wp('100%'),
  },
  headerTitle: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  closeButton: {
    padding: wp('1%'),
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  lineIcon: {
    width: wp('100%'),
    height: 1,
    marginBottom: wp('4%'),
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: wp('6.4%'),
  },
  commentsList: {
    flex: 1,
  },
  commentsListContent: {
    paddingBottom: wp('4%'),
  },
  commentContainer: {
    marginBottom: wp('6%'),
  },
  commentHeader: {
    marginBottom: wp('2%'),
  },
  userInfo: {
    flexDirection: 'row',
  },
  avatarContainer: {
    marginRight: wp('3%'),
  },
  avatar: {
    width: wp('10.67%'),
    height: wp('10.67%'),
    borderRadius: wp('5.33%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp('3%'),
  },
  commentContent: {
    flex: 1,
  },
  commentMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp('1%'),
  },
  userName: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginRight: wp('3%'),
  },
  timeAgo: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
  commentText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    lineHeight: wp('6%'),
    marginBottom: wp('2%'),
  },
  replyButton: {
    alignSelf: 'flex-start',
    marginBottom: wp('2%'),
  },
  replyText: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProMedium',
    color: Colors.greyShadeFontColor,
  },
  viewMoreRepliesButton: {
    alignSelf: 'flex-start',
  },
  viewMoreRepliesText: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProMedium',
    color: Colors.blueLinkButtonColor,
  },
  repliesContainer: {
    marginLeft: wp('13.67%'),
    marginTop: wp('2%'),
  },
  replyContainer: {
    flexDirection: 'row',
    marginBottom: wp('4%'),
  },
  inputSection: {
    paddingTop: wp('4%'),
    paddingBottom: wp('6%'),
    paddingHorizontal: wp('6.4%'),
    backgroundColor: Colors.whiteBackgroundColor,
    // Shadow for iOS
    shadowColor: Colors.blackShadeFontColor,
    shadowOffset: {
      width: 0,
      height: -4,
    },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    // Elevation for Android
    elevation: 20,
  },
  thinLine: {
    width: wp('100%'),
    height: 1,
    marginBottom: wp('4%'),
  },
  replyingToContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp('4%'),
  },
  replyingToText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  commentInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('6%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: wp('3%'),
  },
  currentUserAvatar: {
    marginRight: wp('3%'),
  },
  commentInput: {
    flex: 1,
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    maxHeight: wp('20%'),
    paddingVertical: 0,
  },
  postButton: {
    marginLeft: wp('3%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: wp('2%'),
  },
  postButtonText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.navyBluethemeColor,
  },
});

export default CommentBottomSheet;
