import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';
import {endpoint} from '../Constant/endpoints';

type GetTopicsResponse = {
  topics: {
    id: string;
    name: string;
  }[];
};

type GetUserProfileResponse = {
  user_profile: {
    id: string;
    full_name: string;
    headline: string;
    description: string;
    linkedin_url: string;
    instagram_url: string;
    city: string;
    country: string;
    is_new_user: boolean;
    user_experiences: [];
    user_educations: [];
    created_roadmaps: [];
    user_interests: number[];
  };
  success: true;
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
    return response && response?.user_profile;
  } catch (error) {
    console.error('Error fetching topics:', error);
  }
};

const updateUserProfile = async (userId: string, data: userProfileRequest) => {
  try {
    const client = await webApiClient();
    const response = await client.post(`/user/${userId}/update`, data);
    return response;
  } catch (error) {
    console.error('Error updating user profile:', error);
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
