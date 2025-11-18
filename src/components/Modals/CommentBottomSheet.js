import React, {useRef, useMemo, useState, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ActivityIndicator,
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
import {
  useGetComments,
  useAddComment,
  useReplyToComment,
} from '../../../apis/apis';

const CommentBottomSheet = ({
  visible,
  onClose,
  roadmapId,
}) => {
  const sheetRef = useRef();
  const snapPoints = useMemo(() => ['85%'], []);
  const [newComment, setNewComment] = useState('');
  const [expandedComments, setExpandedComments] = useState(new Set());
  const [replyingTo, setReplyingTo] = useState(null);
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const MAX_COMMENT_LENGTH = 200;

  // API hooks
  const {
    data: comments = [],
    isLoading: isLoadingComments,
    refetch: refetchComments,
  } = useGetComments(roadmapId);

  const addCommentMutation = useAddComment(roadmapId);
  const replyToCommentMutation = useReplyToComment(roadmapId);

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

  const handlePostComment = useCallback(async () => {
    if (!newComment.trim() || !roadmapId) {
      return;
    }

    // Remove @username prefix if replying
    let commentText = newComment.trim();
    if (replyingTo && replyingTo.userName) {
      // Remove @username (handle spaces and special characters in username)
      // Escape special regex characters in username
      const escapedUsername = replyingTo.userName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const usernamePattern = new RegExp(`^@${escapedUsername}\\s*`, 'i');
      commentText = commentText.replace(usernamePattern, '').trim();
      if (!commentText) {
        return; // Don't send empty comments
      }
    }

    // Validate character limit (200 characters including spaces)
    if (commentText.length > MAX_COMMENT_LENGTH) {
      setToastMessage(`Comment cannot exceed ${MAX_COMMENT_LENGTH} characters. Please reduce your comment by ${commentText.length - MAX_COMMENT_LENGTH} characters.`);
      setToastVisible(true);
      // Auto-hide toast after 3 seconds
      setTimeout(() => {
        setToastVisible(false);
      }, 3000);
      return;
    }
    
    try {
      if (replyingTo) {
        // Reply to comment
        await replyToCommentMutation.mutateAsync({
          commentId: replyingTo.id,
          data: {comment_text: commentText},
        });
        setExpandedComments(prev => new Set([...prev, replyingTo.id]));
      } else {
        // Add new comment
        await addCommentMutation.mutateAsync({
          comment_text: commentText,
        });
      }
      setNewComment('');
      setReplyingTo(null);
      // Refetch comments to get latest data
      refetchComments();
    } catch (error) {
      console.error('Error posting comment:', error);
      // You can add error handling UI here (toast, alert, etc.)
    }
  }, [
    newComment,
    roadmapId,
    replyingTo,
    addCommentMutation,
    replyToCommentMutation,
    refetchComments,
  ]);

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
      if (!item) return null;
      
      const hasReplies = item.replies && Array.isArray(item.replies) && item.replies.length > 0;
      const isExpanded = item.id !== undefined && expandedComments.has(item.id);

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
                <View style={styles.commentMetaContainer}>
                <View style={styles.commentMeta}>
                  <Text style={styles.userName} numberOfLines={1}>
                    {item.userName || 'Unknown User'}
                  </Text>
                  <Text style={styles.timeAgo}>
                    {item.timeAgo || 'now'}
                  </Text>
                </View>
                <Text style={styles.commentText}>
                  {item.text || ''}
                </Text>
                </View>
                <TouchableOpacity
                  style={styles.replyButton}
                  onPress={() => {
                    if (item.id !== undefined && item.userName) {
                      handleReply(item.id, item.userName);
                    }
                  }}>
                  <Text style={styles.replyText}>Reply</Text>
                </TouchableOpacity>
                {hasReplies && (
                  <TouchableOpacity
                    style={styles.viewMoreRepliesButton}
                    onPress={() => {
                      if (item.id !== undefined) {
                        handleToggleReplies(item.id);
                      }
                    }}>
                    <Text style={styles.viewMoreRepliesText}>
                      {isExpanded
                        ? 'Hide replies'
                        : `View ${item.replies.length} more ${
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
              {item.replies
                .filter(reply => reply && reply.text)
                .map((reply, index) => (
                  <View 
                    key={
                      reply?.id !== undefined && reply?.id !== null
                        ? `reply-${reply.id}`
                        : `reply-${item.id}-${index}`
                    } 
                    style={styles.replyContainer}>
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
                      <View style={styles.commentMetaContainer}>
                      <View style={styles.commentMeta}>
                        <Text style={styles.userName} numberOfLines={1}>
                          {reply.userName || 'Unknown User'}
                        </Text>
                        <Text style={styles.timeAgo}>
                          {reply.timeAgo || 'now'}
                        </Text>
                      </View>
                      <Text style={[styles.commentText, {marginTop: wp('1%')}]}>
                        {reply.text || ''}
                      </Text>
                      </View>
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

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
      setExpandedComments(new Set());
      setReplyingTo(null);
      setNewComment('');
      // Refetch comments when modal opens
      if (roadmapId) {
        refetchComments();
      }
    } else {
      sheetRef.current?.close();
    }
  }, [visible, roadmapId, refetchComments]);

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
          {isLoadingComments ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.navyBluethemeColor} />
            </View>
          ) : (
            <BottomSheetFlatList
              data={comments || []}
              renderItem={renderComment}
              keyExtractor={(item, index) => 
                item?.id !== undefined && item?.id !== null 
                  ? item.id.toString() 
                  : `comment-${index}`
              }
              showsVerticalScrollIndicator={false}
              style={styles.commentsList}
              contentContainerStyle={styles.commentsListContent}
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Text style={styles.emptyText}>No comments yet</Text>
                  <Text style={styles.emptySubText}>Be the first to comment!</Text>
                </View>
              }
            />
          )}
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
              placeholder="Type your comment..."
              placeholderTextColor={Colors.greyShadeFontColor}
              value={newComment}
              onChangeText={setNewComment}
              multiline
              editable={
                !addCommentMutation.isPending &&
                !replyToCommentMutation.isPending
              }
            />
            <TouchableOpacity
              style={[
                styles.postButton,
                (!newComment.trim() ||
                  addCommentMutation.isPending ||
                  replyToCommentMutation.isPending) &&
                  styles.postButtonDisabled,
              ]}
              onPress={handlePostComment}
              disabled={
                !newComment.trim() ||
                addCommentMutation.isPending ||
                replyToCommentMutation.isPending
              }>
              {addCommentMutation.isPending ||
              replyToCommentMutation.isPending ? (
                <ActivityIndicator
                  size="small"
                  color={Colors.navyBluethemeColor}
                />
              ) : (
                <Text
                  style={[
                    styles.postButtonText,
                    (!newComment.trim() ||
                      addCommentMutation.isPending ||
                      replyToCommentMutation.isPending) &&
                      styles.postButtonTextDisabled,
                  ]}>
                  Post
                </Text>
              )}
            </TouchableOpacity>
          </View>
        </View>

        {/* Toast for validation errors */}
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: wp('20%'),
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: wp('20%'),
  },
  emptyText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2%'),
  },
  emptySubText: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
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
    justifyContent: 'space-between',
    marginBottom: wp('1%'),
    width: '100%',
  },
  commentMetaContainer: {
    backgroundColor: Colors.lightGreyBackgroundColor,
    paddingVertical: wp('1%'),
    paddingHorizontal: wp('3%'),
  },
  userName: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    flexShrink: 1,
  },
  timeAgo: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    marginLeft: wp('2%'),
  },
  commentText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    lineHeight: wp('6%'),
    marginTop: wp('1%'),
    marginBottom: wp('2%'),
  },
  replyButton: {
    alignSelf: 'flex-start',
    marginTop: wp('1%'),
    marginBottom: wp('2%'),
  },
  replyText: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProMedium',
    color: Colors.greyShadeFontColor,
  },
  viewMoreRepliesButton: {
    alignSelf: 'flex-start',
    marginTop: wp('1%'),
    marginBottom: wp('2%'),
  },
  viewMoreRepliesText: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProMedium',
    color: Colors.blueLinkButtonColor,
  },
  repliesContainer: {
    marginLeft: wp('4.0%'),
    marginTop: wp('2%'),
    paddingTop: wp('2%'),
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
    fontSize: wp('4.0%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    maxHeight: wp('20%'),
    paddingVertical: 0,
  },
  postButton: {
    marginLeft: wp('3%'),
    paddingHorizontal: wp('4%'),
    paddingVertical: wp('2%'),
    minWidth: wp('12%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  postButtonDisabled: {
    opacity: 0.5,
  },
  postButtonText: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.navyBluethemeColor,
  },
  postButtonTextDisabled: {
    color: Colors.greyShadeFontColor,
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
    shadowOffset: {width: 0, height: 4},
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
});

export default CommentBottomSheet;
