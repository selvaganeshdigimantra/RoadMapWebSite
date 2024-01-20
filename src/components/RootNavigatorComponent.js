import React from 'react';
import { useSelector, useDispatch } from 'react-redux'; 
import { RootStackScreen } from '../utils/StackScreensNavigation';
import AuthListener from '../utils/AuthListener';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';

function RootNavigatorComponent() {
  const dispatch = useDispatch();
  const userDetails = AuthListener();
  if (userDetails) {
    dispatch(authReducerAction(true));
} else {
   dispatch(authReducerAction(false));
}

  const loggedIn = useSelector(state => state.authReducer.loggedIn);
  return (
    <RootStackScreen login={loggedIn} />
    
  );
}

export default RootNavigatorComponent;
