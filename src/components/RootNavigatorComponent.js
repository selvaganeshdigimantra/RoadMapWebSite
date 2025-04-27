import React from 'react';
import {useSelector, useDispatch} from 'react-redux';
import {RootStackScreen} from '../utils/StackScreensNavigation';

function RootNavigatorComponent() {
  const loggedIn = useSelector(state => state.authReducer.loggedIn);
  const shouldWelcomeUser = useSelector(
    state => state.authReducer.shouldWelcome,
  );
  // const shouldWelcomeUser = false;
  console.log('login user: ' + loggedIn);
  console.log('welcome user: ' + shouldWelcomeUser);
  return <RootStackScreen login={loggedIn} shouldWelcome={shouldWelcomeUser} />;
}

export default RootNavigatorComponent;
