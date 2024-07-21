import {createHttpClient} from './http-client';
import {currentUser} from '../../src/utils/AuthListener';

const getHeaders = async () => {
  const token = await currentUser().getIdToken();
  const authHeader = token ? {Authorization: `Bearer ${token}`} : {};
  return authHeader;
};

//TODO add env file and add baseurl in it
export const webApiClient = async () => {
  const headers = await getHeaders();
  return createHttpClient('http://10.0.2.2:8080', headers);
};
