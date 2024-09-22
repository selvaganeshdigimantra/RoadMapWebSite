import { useState, useEffect } from 'react';
import auth from '@react-native-firebase/auth';
  
export default function AuthListener() {
  // Set an initializing state whilst Firebase connects
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState();

  // Handle user state changes
  function onAuthStateChanged(userArg) {
    setUser(userArg);
    if (initializing) setInitializing(false);
  } 

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged(onAuthStateChanged);
    return subscriber; // unsubscribe on unmount
  }, []);

  if (initializing) return null;

  if (!user) {
    return null;
  }

  return user;
}

export const currentUser = () => {
  return auth().currentUser;
};
