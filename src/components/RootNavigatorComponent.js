import React from 'react';
import { useSelector } from 'react-redux'; 
import { RootStackScreen } from '../utils/StackScreensNavigation';

function RootNavigatorComponent() {
  const loggedIn = useSelector(state => state.authReducer.loggedIn);
  return (
    <RootStackScreen login={loggedIn} />
    
  );
}

export default RootNavigatorComponent;
