// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore/lite';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
//import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyBNiNiOpRq2xqID2SHq8dkxtIAB_XMXg7Y',
  authDomain: 'roadmap-464bc.firebaseapp.com',
  projectId: 'roadmap-464bc',
  storageBucket: 'roadmap-464bc.appspot.com',
  messagingSenderId: '947241293509',
  appId: '1:947241293509:web:c64350f5b4f9b91c4542ac',
  measurementId: 'G-YSRBRW3RR9'
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
//const analytics = getAnalytics(app);
