import {useQuery} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';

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

const getTopics = async () => {
  try {
    const client = await webApiClient();
    const response: GetTopicsResponse = await client.get('/topics');
    return response && response?.topics;
  } catch (error) {
    console.error('Error fetching topics:', error);
  }
};

//TODO userProfile integration is pending
const getUserProfile = async (profileId: string) => {
  try {
    const client = await webApiClient();
    const response: GetUserProfileResponse = await client.get(
      `/user/profile/${profileId}`,
    );
    return response && response?.data;
  } catch (error) {
    console.error('Error fetching topics:', error);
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
    queryKey: ['user-profile', 'get'],
    queryFn: () => getUserProfile(profileId),
  });
}
