import auth from '@react-native-firebase/auth';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';

function SignOutFirebase(dispatch) {
    auth()
    .signOut()
    .then(() => {
        dispatch(authReducerAction(false));
        //TODO add snackbar for successful signout
        console.log('User signed out!');
    });
}

export default SignOutFirebase;
