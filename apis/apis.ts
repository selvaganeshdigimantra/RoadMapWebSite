import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';
import {endpoint} from '../Constant/endpoints.js';

type GetTopicsResponse = {
  topics: {
    id: string;
    name: string;
  }[];
};

type GetUserProfileResponse = {
  data: {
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
  success: true;
};

type GetSubtopicsResponse = {
  subTopics: {
    id: string;
    name: string;
  }[];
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
  interests?: number[];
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

const getTopics = async () => {
  try {
    const client = await webApiClient();
    const response: GetTopicsResponse = await client.get(endpoint.GET_TOPICS);
    return response && response?.topics;
  } catch (error) {
    console.error('Error fetching topics:', error);
  }
};

const getUserProfile = async (profileId: string) => {
  try {
    const client = await webApiClient();
    const response: GetUserProfileResponse = await client.get(
      endpoint.GET_USER_PROFILE + profileId,
    );
    return response && response?.data;
  } catch (error) {
    console.error('Error fetching topics:', error);
  }
};

const getSubtopics = async (topicId: string | number) => {
  try {
    const client = await webApiClient();
    const response: GetSubtopicsResponse = await client.get(
      endpoint.GET_SUBTOPICS.replace('{{topicId}}', topicId.toString()),
    );
    return response?.subTopics || [];
  } catch (error) {
    console.error('Error fetching subtopics:', error);
    return [];
  }
};

const updateUserProfile = async (userId: string, data: userProfileRequest) => {
  try {
    const client = await webApiClient();
    const response = await client.post(
      endpoint.UPDATE_USER_PROFILE.replace('{{userId}}', userId),
      data,
    );
    return response;
  } catch (error) {
    console.error('Error updating user profile:', error);
    throw error;
  }
};

const registerSubtopic = async (
  topicId: string | number,
  data: RegisterSubtopicRequest,
) => {
  try {
    const client = await webApiClient();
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

export function useGetTopics() {
  return useQuery({
    queryKey: ['topics', 'get'],
    queryFn: getTopics,
  });
}

export function useGetUserProfile(profileId: string) {
  return useQuery({
    queryKey: [profileId, 'user-profile', 'get'],
    queryFn: () => getUserProfile(profileId),
  });
}

export function useGetSubtopics(topicId: string | number) {
  return useQuery({
    queryKey: ['subtopics', topicId, 'get'],
    queryFn: () => getSubtopics(topicId),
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

export function useUpdateUserProfile(profileId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({userId, data}: {userId: string; data: userProfileRequest}) =>
      updateUserProfile(userId, data),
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

  return useMutation({
    mutationFn: ({
      topicId,
      data,
    }: {
      topicId: string | number;
      data: RegisterSubtopicRequest;
    }) => registerSubtopic(topicId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: ['subtopics', variables.topicId, 'get'],
      });
    },
    onError: error => {
      console.error('Error registering subtopic:', error);
    },
  });
}

export function usePublishRoadmap() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: PublishRoadmapRequest) => publishRoadmap(data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ['topics', 'get'],
      });
    },
    onError: error => {
      console.error('Error publishing roadmap:', error);
    },
  });
}
