export const endpoint = {
  GET_TOPICS: '/topics',
  GET_USER_PROFILE: '/user/profile/',
  GET_SUBTOPICS: '/topic/{{topicId}}/subtopics',
  GET_TOP_MAPS: '/roadmaps/top_roadmaps?maximum_size={{maximumSize}}',
  GET_RECOMMENDED_MAPS:
    '/roadmaps/recommendations?maximum_size={{maximumSize}}',
  GET_RECOMMENDED_MAPS_PAGEABLE:
    '/topic/{{topicId}}/roadmaps?sort=likes&offset={{offset}}&page_size={{pageSize}}',
  GET_SAVED_MAPS: '/roadmaps/saved?maximum_size={{maximumSize}}',
  UPDATE_USER_PROFILE: '/user/{{userId}}/update',
  REGISTER_SUBTOPIC: '/topic/{{topicId}}/subtopic/register',
  PUBLISH_ROADMAP: '/roadmap/register',
  SEARCH_ROADMAPS: '/roadmaps/search?query={{query}}&limit={{limit}}',
  LIKE_ROADMAP: '/roadmap/{{roadmapId}}/like',
  UNLIKE_ROADMAP: '/roadmap/{{roadmapId}}/like',
  SAVE_ROADMAP: '/roadmap/{{roadmapId}}/save',
  UNSAVE_ROADMAP: '/roadmap/{{roadmapId}}/save',
  GET_COMMENTS: '/roadmap/{{roadmapId}}/comments',
  ADD_COMMENT: '/roadmap/{{roadmapId}}/comment/add',
  REPLY_TO_COMMENT: '/roadmap/{{roadmapId}}/comment/{{commentId}}/reply',
  REQUEST_TOPIC: '/topic/request',
};
