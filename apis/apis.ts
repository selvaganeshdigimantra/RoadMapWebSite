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

//TODO add ZOD for type check for response
export const getTopics = async () => {
  return await webApiClient
    .get('/topics')
    .then((response: GetTopicsResponse) => {
      return response && response?.topics;
    })
    .catch((error: string) => {
      console.error('Error fetching topics:', error);
    });
};

//TODO userProfile integration is pending
export const getUserProfile = async profileId => {
  return await webApiClient
    .get(`/user/profile/${profileId}`)
    .then((response: GetUserProfileResponse) => {
      return response && response?.data;
    })
    .catch((error: string) => {
      console.error('Error fetching user profile:', error);
    });
};

export function useGetTopics() {
  return useQuery({
    queryKey: ['topics', 'get'],
    queryFn: getTopics,
  });
}

export function useGetUserProfile(profileId) {
  return useQuery({
    queryKey: ['user-profile', 'get'],
    queryFn: () => getUserProfile(profileId),
  });
}
