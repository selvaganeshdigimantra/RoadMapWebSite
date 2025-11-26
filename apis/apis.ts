import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';
import {endpoint} from '../Constant/endpoints';
import {useNavigation} from '@react-navigation/native';
import {
  formatDuration,
  getDayLabel,
  getTimeInTwelveHourFormat,
  getTimeAgo,
} from '../src/utils/TimeFormatter';

type User = {
  id: string;
  full_name: string;
  headline: string;
  description: string;
  linkedin_url: string;
  instagram_url: string;
  city: string;
  country: string;
  user_experiences: [];
  user_educations: [];
  created_roadmaps: [];
};

type Step = {
  id: number;
  heading: string;
  description: string;
  duration: number;
  linked_roadmap: Roadmap;
};

type Roadmap = {
  id: number;
  author: User;
  heading: string;
  description: string;
  created_at: string;
  duration_in_seconds: number;
  number_of_likes: number;
  number_of_comments: number;
  is_saved: boolean;
  can_edit: boolean;
  steps: Step[];
};

type GetTopicsResponse = {
  topics: {
    id: string;
    name: string;
  }[];
};

type GetUserProfileResponse = {
  user_profile: User;
  success: boolean;
};

type GetSubtopicsResponse = {
  subTopics: {
    id: string;
    name: string;
  }[];
};

type getTopMapsResponse = {
  roadmaps: Roadmap[];
  success: boolean;
};

type getRecommendedMapsResponse = {
  roadmaps: Roadmap[];
  success: boolean;
};

type getSavedMapsResponse = {
  roadmaps: Roadmap[];
  success: boolean;
};

type SearchResult = {
  id: string | number;
  type: 'category' | 'roadmap' | 'sub-category';
  title: string;
  data?: Roadmap | { id: string | number; name: string };
};

type SearchResponse = {
  categories?: { id: string | number; name: string }[];
  roadmaps?: Roadmap[];
  subcategories?: { id: string | number; name: string }[];
  success: boolean;
};

type CommentAuthor = {
  id: string;
  full_name: string;
};

type Comment = {
  id: number | string;
  author?: CommentAuthor;
  comment_text?: string;
  created_at?: string;
  replies?: Comment[];
};

type GetCommentsResponse = {
  comments: Comment[];
  success?: boolean;
};

type AddCommentRequest = {
  comment_text: string;
};

type AddCommentResponse = {
  success: boolean;
  message?: string;
};

type ReplyToCommentRequest = {
  comment_text: string;
};

type ReplyToCommentResponse = {
  success: boolean;
  message?: string;
};

type userProfileRequest = {
  first_name: string;
  last_name: string;
  headline?: string;
  description?: string;
  city?: string;
  country?: string;
  linkedin_url?: string;
  instagram_url?: string;
  user_interests?: number[];
  user_experiences?: {
    company: string;
    role: string;
    start_month: number;
    start_year: number;
    end_month: number | null;
    end_year: number | null;
  }[];
  user_educations?: {
    institute: string;
    degree: string;
    major: string;
    start_year: number | null;
    end_year: number | null;
  }[];
};

type RegisterSubtopicRequest = {
  name: string;
};

type PublishRoadmapRequest = {
  author_id: number;
  subtopic_id: number;
  heading: string;
  description: string;
  roadmap_steps: {
    heading: string;
    description: string;
    duration: number;
    linked_roadmap_id?: number | null;
  }[];
};

type PublishRoadmapResponse = {
  success: boolean;
  roadmap_id?: number;
  message?: string;
};

type RequestTopicRequest = {
  name: string;
};

type RequestTopicResponse = {
  success: boolean;
  message?: string;
};

const getTopics = async (navigation?: any) => {
  const client = await webApiClient(navigation);
  const response: GetTopicsResponse = await client.get(endpoint.GET_TOPICS);
  return response && response?.topics;
};

const getTopMaps = async (navigation?: any) => {
  const client = await webApiClient(navigation);
  // TODO: move hardcoded 3 value to contants file once created
  const response: getTopMapsResponse = await client.get(
    endpoint.GET_TOP_MAPS.replace('{{maximumSize}}', '3'),
  );
  return response?.roadmaps || [];
};

const getRecommendedMaps = async (navigation?: any) => {
  try {
    const client = await webApiClient(navigation);
    // TODO: move hardcoded 3 value to contants file once created
    const response: getRecommendedMapsResponse = await client.get(
      endpoint.GET_RECOMMENDED_MAPS.replace('{{maximumSize}}', '3'),
    );
    return response?.roadmaps || [];
  } catch (error) {
    console.error('Error fetching recommended maps:', error);
    return []; // Return empty array on error
  }
};

export const getRecommendedMapsPageable = async (
  offset: number,
  topicId: number = 1, // Default topicId is 1 for recommended
  navigation?: any,
) => {
  try {
    const client = await webApiClient(navigation);
    const pageSize = 2; // Always use page_size=2 as per requirement
    const response: getRecommendedMapsResponse = await client.get(
      endpoint.GET_RECOMMENDED_MAPS_PAGEABLE
        .replace('{{topicId}}', topicId.toString())
        .replace('{{offset}}', offset.toString())
        .replace('{{pageSize}}', pageSize.toString()),
    );
    return response?.roadmaps || [];
  } catch (error) {
    console.error('Error fetching recommended maps pageable:', error);
    throw error; // Throw error to handle in component
  }
};

const getSavedMaps = async (navigation?: any) => {
  try {
    const client = await webApiClient(navigation);
    // TODO: move hardcoded 1000 value to contants file once created
    const response: getSavedMapsResponse = await client.get(
      endpoint.GET_SAVED_MAPS.replace('{{maximumSize}}', '1000'),
    );
    return response?.roadmaps || [];
  } catch (error) {
    console.error('Error fetching saved maps:', error);
    return [];
  }
};

const getUserProfile = async (profileId: string, navigation?: any) => {
  const client = await webApiClient(navigation);
  const response: GetUserProfileResponse = await client.get(
    endpoint.GET_USER_PROFILE + profileId,
  );
  return response && response?.user_profile;
};

const updateUserProfile = async (
  userId: string,
  data: userProfileRequest,
  navigation?: any,
) => {
  const client = await webApiClient(navigation);
  const response = await client.post(`/user/${userId}/update`, data);
  return response;
};

const getSubtopics = async (topicId: string | number, navigation?: any) => {
  const client = await webApiClient(navigation);
  const response: GetSubtopicsResponse = await client.get(
    endpoint.GET_SUBTOPICS.replace('{{topicId}}', topicId.toString()),
  );
  return response?.subTopics || [];
};

export const fetchSubtopicsByTopic = async (
  topicId: string | number,
  navigation?: any,
) => {
  return getSubtopics(topicId, navigation);
};

const registerSubtopic = async (
  topicId: string | number,
  data: RegisterSubtopicRequest,
  navigation?: any,
) => {
  try {
    // Pass null navigation to prevent auto-navigation to ErrorScreen
    // We handle errors in the component instead
    const client = await webApiClient(null);
    const response = await client.post(
      endpoint.REGISTER_SUBTOPIC.replace('{{topicId}}', topicId.toString()),
      data,
    );
    return response;
  } catch (error) {
    console.error('Error registering subtopic:', error);
    throw error;
  }
};

const publishRoadmap = async (data: PublishRoadmapRequest) => {
  try {
    const client = await webApiClient();
    const response: PublishRoadmapResponse = await client.post(
      endpoint.PUBLISH_ROADMAP,
      data,
    );
    return response;
  } catch (error) {
    console.error('Error publishing roadmap:', error);
    throw error;
  }
};

const requestTopic = async (data: RequestTopicRequest, navigation?: any) => {
  try {
    // Pass null navigation to prevent auto-navigation to ErrorScreen
    // We handle errors in the component instead
    const client = await webApiClient(null);
    const response: RequestTopicResponse = await client.post(
      endpoint.REQUEST_TOPIC,
      data,
    );
    return response;
  } catch (error) {
    console.error('Error requesting topic:', error);
    throw error;
  }
};

const likeRoadmap = async (roadmapId: string | number, navigation?: any) => {
  const client = await webApiClient(navigation);
  await client.post(
    endpoint.LIKE_ROADMAP.replace('{{roadmapId}}', roadmapId.toString()),
  );
  return true;
};

const unlikeRoadmap = async (roadmapId: string | number, navigation?: any) => {
  const client = await webApiClient(navigation);
  await client.delete(
    endpoint.UNLIKE_ROADMAP.replace('{{roadmapId}}', roadmapId.toString()),
  );
  return true;
};

const saveRoadmap = async (roadmapId: string | number, navigation?: any) => {
  const client = await webApiClient(navigation);
  await client.post(
    endpoint.SAVE_ROADMAP.replace('{{roadmapId}}', roadmapId.toString()),
  );
  return true;
};

const unsaveRoadmap = async (roadmapId: string | number, navigation?: any) => {
  const client = await webApiClient(navigation);
  await client.delete(
    endpoint.UNSAVE_ROADMAP.replace('{{roadmapId}}', roadmapId.toString()),
  );
  return true;
};

const searchRoadmaps = async (query: string, navigation?: any) => {
  try {
    const client = await webApiClient(navigation);
    const response: SearchResponse = await client.get(
      endpoint.SEARCH_ROADMAPS.replace('{{query}}', encodeURIComponent(query)).replace('{{limit}}', '100'),
    );
    
    // Transform API response to unified search results format
    const results: SearchResult[] = [];
    
    if (response.categories) {
      response.categories.forEach(cat => {
        results.push({
          id: cat.id,
          type: 'category',
          title: cat.name,
          data: cat,
        });
      });
    }
    
    if (response.roadmaps) {
      response.roadmaps.forEach(roadmap => {
        results.push({
          id: roadmap.id,
          type: 'roadmap',
          title: roadmap.heading,
          data: roadmap,
        });
      });
    }
    
    if (response.subcategories) {
      response.subcategories.forEach(subcat => {
        results.push({
          id: subcat.id,
          type: 'sub-category',
          title: subcat.name,
          data: subcat,
        });
      });
    }
    
    if (results.length === 0) {
      return getDummySearchResults(query);
    }
    
    return results;
  } catch (error) {
    console.error('Error searching roadmaps:', error);
    // Return dummy data if API fails
    return getDummySearchResults(query);
  }
};

// Dummy search results for when API is not available
const getDummySearchResults = (query: string): SearchResult[] => {
  const lowerQuery = query.toLowerCase();
  const results: SearchResult[] = [];
  
  // Dummy categories
  const categories = ['Engineering', 'Medical', 'Design', 'Law', 'Technology', 'Art'];
  categories.forEach((cat, index) => {
    if (cat.toLowerCase().includes(lowerQuery)) {
      results.push({
        id: `cat-${index}`,
        type: 'category',
        title: cat,
        data: { id: index, name: cat },
      });
    }
  });
  
  // Dummy roadmaps
  const roadmaps = [
    'Engineer Turned Designer',
    'How To Become An IIT Engineer',
    'How I Landed A Job At Google',
    'My Experience Of Getting Into Tech',
    'Small Town Girl To PM In Apple',
  ];
  roadmaps.forEach((rm, index) => {
    if (rm.toLowerCase().includes(lowerQuery)) {
      results.push({
        id: `rm-${index}`,
        type: 'roadmap',
        title: rm,
        data: {
          id: index,
          author: {
            id: '1',
            full_name: 'John Doe',
            headline: 'Software Engineer',
            description: '',
            linkedin_url: '',
            instagram_url: '',
            city: '',
            country: '',
            user_experiences: [],
            user_educations: [],
            created_roadmaps: [],
          },
          heading: rm,
          description: 'A comprehensive guide',
          created_at: new Date().toISOString(),
          duration_in_seconds: 3600,
          number_of_likes: 0,
          number_of_comments: 0,
          is_saved: false,
          can_edit: false,
          steps: [],
        } as Roadmap,
      });
    }
  });
  
  return results;
};

export function useGetSubtopics(topicId: string | number) {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['subtopics', topicId.toString(), 'get'],
    queryFn: () => getSubtopics(topicId, navigation),
    select: data => {
      if (data && Array.isArray(data)) {
        return data.map(item => ({
          ...item,
          isChecked: false,
        }));
      }
      return data;
    },
  });
}

export function useGetTopMaps() {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['top-maps', 'get'],
    queryFn: () => getTopMaps(navigation),
    select: data => {
      if (data && Array.isArray(data)) {
        return (data || []).map(item => ({
          ...item,
          duration: formatDuration(item.duration_in_seconds),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        }));
      }
      return data;
    },
  });
}

export function useGetRecommendedMaps() {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['recommended-maps', 'get'],
    queryFn: () => getRecommendedMaps(navigation),
    select: data => {
      if (data && Array.isArray(data)) {
        return (data || []).map(item => ({
          ...item,
          duration: formatDuration(item.duration_in_seconds),
          creation_time: getTimeInTwelveHourFormat(item.created_at),
          creation_date: getDayLabel(item.created_at),
        }));
      }
      return data;
    },
  });
}


export function useGetTopics() {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['topics', 'get'],
    queryFn: () => getTopics(navigation),
  });
}

export function useGetUserProfile(profileId: string) {
  const navigation = useNavigation();
  return useQuery({
    queryKey: [profileId, 'user-profile', 'get'],
    queryFn: () => getUserProfile(profileId, navigation),
  });
}

export function useUpdateUserProfile(profileId: string) {
  const queryClient = useQueryClient();
  const navigation = useNavigation();

  return useMutation({
    mutationFn: ({userId, data}: {userId: string; data: userProfileRequest}) =>
      updateUserProfile(userId, data, navigation),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [profileId, 'user-profile', 'get'],
      });
    },
    onError: error => {
      console.error('Error updating user profile:', error);
    },
  });
}

export function useRegisterSubtopic() {
  const queryClient = useQueryClient();
  const navigation = useNavigation();
  return useMutation({
    mutationFn: ({
      topicId,
      data,
    }: {
      topicId: string | number;
      data: RegisterSubtopicRequest;
    }) => registerSubtopic(topicId, data, navigation),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['subtopics', variables.topicId.toString(), 'get'],
      });
    },
    onError: error => {
      console.error('Error registering subtopic:', error);
    },
  });
}

export function usePublishRoadmap() {
  return useMutation({
    mutationFn: (data: PublishRoadmapRequest) => publishRoadmap(data),
    onError: error => {
      console.error('Error publishing roadmap:', error);
    },
  });
}

export function useRequestTopic() {
  return useMutation({
    mutationFn: ({data, navigation}: {data: RequestTopicRequest; navigation?: any}) =>
      requestTopic(data, navigation),
    onError: error => {
      console.error('Error requesting topic:', error);
    },
  });
}

export async function likeRoadmapRequest(roadmapId: string | number, navigation?: any) {
  return likeRoadmap(roadmapId, navigation);
}

export async function unlikeRoadmapRequest(roadmapId: string | number, navigation?: any) {
  return unlikeRoadmap(roadmapId, navigation);
}

export async function saveRoadmapRequest(roadmapId: string | number, navigation?: any) {
  return saveRoadmap(roadmapId, navigation);
}

export async function unsaveRoadmapRequest(roadmapId: string | number, navigation?: any) {
  return unsaveRoadmap(roadmapId, navigation);
}

export function useSearchRoadmaps(query: string) {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['search', query],
    queryFn: () => searchRoadmaps(query, navigation),
    enabled: Boolean(query && query.trim().length > 0),
    retry: false, // Don't retry on error, use dummy data instead
    staleTime: 30000, // Cache for 30 seconds
  });
}

// Comment API functions
const getComments = async (
  roadmapId: string | number,
  navigation?: any,
): Promise<Comment[]> => {
  try {
    const client = await webApiClient(navigation);
    const response: GetCommentsResponse = await client.get(
      endpoint.GET_COMMENTS.replace('{{roadmapId}}', roadmapId.toString()),
    );
    return response?.comments || [];
  } catch (error) {
    console.error('Error fetching comments:', error);
    return [];
  }
};

const addComment = async (
  roadmapId: string | number,
  data: AddCommentRequest,
  navigation?: any,
): Promise<AddCommentResponse> => {
  const client = await webApiClient(navigation);
  const response: AddCommentResponse = await client.post(
    endpoint.ADD_COMMENT.replace('{{roadmapId}}', roadmapId.toString()),
    data,
  );
  return response;
};

const replyToComment = async (
  roadmapId: string | number,
  commentId: string | number,
  data: ReplyToCommentRequest,
  navigation?: any,
): Promise<ReplyToCommentResponse> => {
  const client = await webApiClient(navigation);
  const response: ReplyToCommentResponse = await client.post(
    endpoint.REPLY_TO_COMMENT.replace('{{roadmapId}}', roadmapId.toString())
      .replace('{{commentId}}', commentId.toString()),
    data,
  );
  return response;
};

// Transform API comment to UI format
type TransformedComment = {
  id: number | string;
  userName: string;
  timeAgo: string;
  text: string;
  replies: TransformedComment[];
};

const transformComment = (comment: Comment): TransformedComment | null => {
  if (!comment || !comment.id) {
    return null;
  }
  
  return {
    id: comment.id,
    userName: comment.author?.full_name || 'Unknown User',
    timeAgo: comment.created_at ? getTimeAgo(comment.created_at) || 'now' : 'now',
    text: comment.comment_text || '',
    replies: (comment.replies || [])
      .map(reply => transformComment(reply))
      .filter((reply): reply is TransformedComment => reply !== null),
  };
};

// React Query hooks for comments
export function useGetComments(roadmapId: string | number | undefined) {
  const navigation = useNavigation();
  return useQuery({
    queryKey: ['comments', roadmapId?.toString()],
    queryFn: () => getComments(roadmapId!, navigation),
    enabled: Boolean(roadmapId),
    select: (data: Comment[]): TransformedComment[] => {
      if (data && Array.isArray(data)) {
        return data
          .map(comment => transformComment(comment))
          .filter((comment): comment is TransformedComment => comment !== null);
      }
      return [];
    },
  });
}

export function useAddComment(roadmapId: string | number | undefined) {
  const queryClient = useQueryClient();
  const navigation = useNavigation();

  return useMutation({
    mutationFn: (data: AddCommentRequest) =>
      addComment(roadmapId!, data, navigation),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['comments', roadmapId?.toString()],
      });
    },
    onError: error => {
      console.error('Error adding comment:', error);
    },
  });
}

export function useReplyToComment(
  roadmapId: string | number | undefined,
) {
  const queryClient = useQueryClient();
  const navigation = useNavigation();

  return useMutation({
    mutationFn: ({
      commentId,
      data,
    }: {
      commentId: string | number;
      data: ReplyToCommentRequest;
    }) => replyToComment(roadmapId!, commentId, data, navigation),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['comments', roadmapId?.toString()],
      });
    },
    onError: error => {
      console.error('Error replying to comment:', error);
    },
  });
}
