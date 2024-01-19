import { SET, RESET_STORE } from '../Types/authTypes';

export const setInitialState = () => async (dispatch) => {
  dispatch({
    type: RESET_STORE
  });
};

export const updateMoreValues = (values) => (dispatch) => {
  dispatch({
    type: SET,
    payload: values
  });
};