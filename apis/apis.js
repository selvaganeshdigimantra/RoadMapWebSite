import {useQuery} from '@tanstack/react-query';
import {webApiClient} from './client/web-api-client';

//TODO add ZOD for type check for response
export const getTopics = async () => {
  return await webApiClient
    .get('/topics')
    .then(response => {
      return response && response?.topics;
    })
    .catch(error => {
      console.error('Error fetching topics:', error);
    });
};

//TODO userProfile integration is pending
export const getUserProfile = async profileId => {
  return await webApiClient
    .get(`/user/profile/${profileId}`)
    .then(response => {
      return response && response?.user_profile;
    })
    .catch(error => {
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
