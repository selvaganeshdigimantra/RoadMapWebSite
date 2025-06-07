import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';
import {endpoint} from '../Constant/endpoints';
import {useNavigation} from '@react-navigation/native';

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

const getTopics = async (navigation?: any) => {
  const client = await webApiClient(navigation);
  const response: GetTopicsResponse = await client.get(endpoint.GET_TOPICS);
  return response && response?.topics;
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
