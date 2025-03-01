import React, { useState, useEffect } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import auth from '@react-native-firebase/auth';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux'; 
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';
import Loader from '../components/Loader';

function LoginScreen(props) {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loader, setLoading] = useState(false);

  //TODO move belows creds to .env
  useEffect(() => {
    GoogleSignin.configure({
      offlineAccess: true,
      androidClientId: '947241293509-962jjvoq7efin8fd0hao0c401aokpu27.apps.googleusercontent.com',
      webClientId: '947241293509-qniefpo2s35mvc9g863ou5vfcbn2tf49.apps.googleusercontent.com',
      iosClientId: '947241293509-0ga5kivija89kq1gm10sm8qr55dve8tp.apps.googleusercontent.com',
    });
  }, []);

  const handleLoginButtonClick = (argEmail, argPassword) => {
    setLoading(true);
    auth().signInWithEmailAndPassword(argEmail, argPassword)
    .then(async (usercredentials) => {
      const user = usercredentials.user;
      if (user) {
        if (user.emailVerified) {
          setEmail('');
          setPassword('');
          const idToken = await user.getIdToken();
          console.log('ID Token: ', idToken);
          dispatch(authReducerAction(true));
        } else {
          console.log('please verify email sent to you on your email address');
        }
      } else {
        console.log('invalid password');
      }
      setLoading(false);
    })
    .catch((error) => {
      const errorCode = error.code;
      if (errorCode === 'auth/invalid-email') {
        console.log('Email is incorrect');
      } else if (errorCode === 'auth/wrong-password') {
        console.log('password is incorrect');
      } else if (errorCode === 'auth/user-not-found') {
        console.log('Please register account, account does not exist');
        console.log('Error code: %s', errorCode);
      } else {
        console.log('Something went wrong try again later');
        console.log('Error code: %s', errorCode);
      }
      setLoading(false);
    });
    dispatch(authReducerAction(true));
  };

  const handleLoginWithGoogleSign = async () => {
    // TODO: in file ios/GoogleService-Info.plist verify the values are proper of IS_ADS_ENABLED
    // and IS_ANALYTICS_ENABLED
    try {
      setLoading(true);
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const { user } = await auth().signInWithCredential(googleCredential);
      const firebaseIdToken = await user.getIdToken();
      console.log('firebase ID Token after login with google: ', firebaseIdToken);
      setLoading(false);
    } catch (error) {
      console.log('error is: ', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
        //TODO add snackbar here
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
        //TODO add activity indicator here
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
        //TODO add snackbar here
      } else {
        // some other error happened
        //TODO add snackbar here
      }
      setLoading(false);
    }
 };

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader
        backArrowVisible={false} 
        screenName={'Signin'}
      />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
            Sign In
        </Text>
      </View>
      <View style={styles.signInInputContainer}>
        <View style={styles.emailContainer}>
          <Text style={styles.emailText}>Email</Text>
          <View style={styles.textInputView}>
            <View 
              style={styles.textInputInnerView}
            >
              <TextInput 
                style={styles.textInput} 
                selectionColor={Colors.greyShadeFontColor}
                placeholder={'Email'}
                value={email}
                onChangeText={(value) => { setEmail(value); }}
              />
            </View>
          </View> 
        </View>
        <View style={styles.passwordContainer}>
          <Text style={styles.emailText}>Password</Text>
          <View style={styles.textInputView}>
            <View 
              style={styles.textInputInnerView}
            >
              <TextInput 
                style={[styles.textInput, { width: '69%' }]}
                secureTextEntry
                selectionColor={Colors.greyShadeFontColor}
                placeholder={'Password'}
                value={password}
                onChangeText={(value) => { setPassword(value); }}
              />
              <View style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Forgot?</Text>
              </View>
            </View>
          </View> 
        </View>
        <TouchableOpacity onPress={() => handleLoginButtonClick(email, password)}>
          <View style={styles.loginButtonContainer}> 
            <Text style={styles.loginText}>Login</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.continueWithContainer}>
        <Text style={styles.continueWithText}>or continue with</Text>
      </View>
      <View style={styles.socialCardsContainer}>
        <TouchableOpacity onPress={handleLoginWithGoogleSign}>
          <GoogleCard
            width={wp('25.6%')} 
            height={wp('14.9334%')}
          />
        </TouchableOpacity> 
        <View style={styles.emptyView} />
        <AppleCard
          width={wp('25.6%')}
          height={wp('14.9334%')}  
        />
      </View>
      <View style={styles.noAccountContainer}>
        <Text style={styles.noAccountText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => props.navigation.navigate('SignupScreen')} >
          <Text 
            style={[styles.forgotText, { marginLeft: 0 }]}
          > Register.</Text>
        </TouchableOpacity>
      </View>
      {loader ? <Loader /> : <View />}
    </SafeAreaView>
    
  );
}

export default LoginScreen;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.whiteBackgroundColor,
    },
    horizontalThickRoadIcon: {
      marginTop: wp('2.134%')
    },
    signInContainer: {
        alignItems: 'center',
        marginTop: wp('4.267%')
    },
    signInText: {
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('5.334%'),
        color: Colors.blackShadeFontColor
    },
    signInInputContainer: {
        marginLeft: wp('6.4%'),
        marginRight: wp('6.4%'),
        marginTop: wp('4.267%')
    },
    emailText: {
        fontFamily: 'BeVietnamProSemiBold',
        fontSize: wp('3.2%'),
        color: Colors.blackShadeFontColor
    },
    textInputView: {
        justifyContent: 'center',
        marginTop: wp('2.1334%')
      },
    textInputInnerView: {
        height: wp('14.934%'),
        backgroundColor: Colors.lightGreyBackgroundColor,
        borderRadius: wp('1.334%'),
        flexDirection: 'row',
        alignItems: 'center',
    },
    textInput: {
        marginLeft: wp('4.8%'),
        fontSize: wp('4.2667%'),
        fontFamily: 'BeVietnamProRegular',
        color: Colors.greyShadeFontColor,
        width: '90%'
    },
    passwordContainer: {
        marginTop: wp('4.267%')
    },
    loginButtonContainer: {
        marginTop: wp('10.667%'),
        backgroundColor: Colors.navyBluethemeColor,
        height: wp('16%'),
        borderRadius: wp('1.334%'),
        alignItems: 'center',
        justifyContent: 'center'
    },
    loginText: {
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('4.267%'),
        color: Colors.whiteBackgroundColor
    },
    forgotText: {
        marginLeft: wp('2.5%'),
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('3.7334%'),
        color: Colors.navyBluethemeColor
    },
    continueWithContainer: {
        alignItems: 'center',
        marginTop: wp('12.8%')
    },
    continueWithText: {
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('3.2%'),
        color: Colors.greyShadeFontColor
    },
    socialCardsContainer: {
        marginTop: wp('4.2667%'),
        flexDirection: 'row',
        justifyContent: 'center'
    },
    emptyView: {
        width: wp('5.334%')
    },
    noAccountText: {
        fontFamily: 'BeVietnamProRegular',
        fontSize: wp('3.7334%'),
        color: Colors.greyShadeFontColor
    },
    noAccountContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: wp('12.8%'),
        flexDirection: 'row'
    }


  });
