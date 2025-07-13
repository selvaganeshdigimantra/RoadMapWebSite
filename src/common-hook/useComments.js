import {useState, useCallback, useMemo} from 'react';
import {SAMPLE_COMMENTS} from '../../Constant/constants';

export const useComments = () => {
  const initialComments = useMemo(() => SAMPLE_COMMENTS, []);

  const [isCommentModalVisible, setIsCommentModalVisible] = useState(false);
  const [comments, setComments] = useState(initialComments);

  const handleCommentPress = useCallback(() => {
    setIsCommentModalVisible(true);
  }, []);

  const handleCloseCommentModal = useCallback(() => {
    setIsCommentModalVisible(false);
  }, []);

  const handleAddComment = useCallback(
    (commentText, replyToCommentId = null) => {
      if (replyToCommentId) {
        // Add reply to existing comment
        setComments(prevComments =>
          prevComments.map(comment => {
            if (comment.id === replyToCommentId) {
              const newReply = {
                id: Date.now(), // TODO: need to discuss how to handle IDs in real app
                userName: 'Current User', // TODO In real app, this would come from user context
                timeAgo: 'now', // TODO : check if this is harcoded or dynamic
                text: commentText,
              };
              return {
                ...comment,
                replies: [...comment.replies, newReply],
              };
            }
            return comment;
          }),
        );
      } else {
        // Add new comment
        const newComment = {
          id: Date.now(), // In real app, this would come from backend
          userName: 'Current User', // In real app, this would come from user context
          timeAgo: 'now',
          text: commentText,
          replies: [],
        };
        setComments(prevComments => [newComment, ...prevComments]);
      }
    },
    [],
  );

  return {
    comments,
    isCommentModalVisible,
    handleCommentPress,
    handleCloseCommentModal,
    handleAddComment,
  };
};
