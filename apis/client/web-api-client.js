import {createHttpClient} from './http-client';
import {currentUser} from '../../src/utils/AuthListener';

const getHeaders = async () => {
  const token = await currentUser().getIdToken();
  const authHeader = token ? {Authorization: `Bearer ${token}`} : {};
  return authHeader;
};

//TODO add env file and add baseurl in it
export const webApiClient = async navigation => {
  const headers = await getHeaders();
  return createHttpClient(
    'http://ec2-43-204-147-143.ap-south-1.compute.amazonaws.com:8080',
    headers,
    undefined,
    navigation,
  );
};
