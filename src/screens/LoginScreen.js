import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TouchableOpacity,
  Modal,
  Platform,
} from 'react-native';
import auth from '@react-native-firebase/auth';
import {
  GoogleSignin,
  statusCodes,
} from '@react-native-google-signin/google-signin';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';
import Loader from '../components/Loader';
import ValidatedInput from '../components/common/ValidatedInput';
import { FormValidationSchemas, validateFields } from '../utils/ValidationUtils';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppleAuth, { isSupported as isAppleAuthSupported, signIn as appleSignIn } from '../utils/AppleAuthWrapper';

function LoginScreen(props) {
  const dispatch = useDispatch();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loader, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // ✅ Create refs for focusing invalid fields
  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  // Clear errors while typing
  const handleEmailChange = (text) => {
    setEmail(text);
    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
  };

  // Configure Google Sign-in
  useEffect(() => {
    GoogleSignin.configure({
      offlineAccess: true,
      androidClientId:
        '947241293509-962jjvoq7efin8fd0hao0c401aokpu27.apps.googleusercontent.com',
      webClientId:
        '947241293509-qniefpo2s35mvc9g863ou5vfcbn2tf49.apps.googleusercontent.com',
      iosClientId:
        '947241293509-0ga5kivija89kq1gm10sm8qr55dve8tp.apps.googleusercontent.com',
      scopes: ['email', 'profile'], // Only request email and profile
      hostedDomain: '', // Optional: specify hosted domain
    });
  }, []);

  // Reset validation and inputs when the screen is focused again
  useFocusEffect(
    useCallback(() => {
      setErrors({});
      setTouched({});
      // Optionally clear inputs as well; uncomment if you want blank fields on return
      // setEmail('');
      // setPassword('');
      return () => {};
    }, [])
  );

  // ✅ Final Validation + Login Logic
  const handleLoginButtonClick = async (argEmail, argPassword) => {
    const formData = {
      email: argEmail?.trim() || '',
      password: argPassword?.trim() || '',
    };

    const { errors: validationErrors, isValid } = validateFields(
      formData,
      FormValidationSchemas.login
    );

    // Mark both fields as touched immediately
    setTouched({ email: true, password: true });

    // If invalid → show errors instantly
    if (!isValid) {
      setErrors(validationErrors);

      if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.password) {
        passwordRef.current?.focus();
      }
      return;
    }

    // If valid → proceed to login
    setErrors({});
    setLoading(true);

    try {
      const usercredentials = await auth().signInWithEmailAndPassword(argEmail, argPassword);
      const user = usercredentials.user;
      
      if (user) {
        // Check if email is verified
        await user.reload(); // Reload to get latest email verification status
        
        if (user.emailVerified) {
          // Clear verification timer after successful login
          await AsyncStorage.removeItem(`verification_timer_${argEmail}`);
          
          setEmail('');
          setPassword('');
          setErrors({});
          setTouched({});
          const idToken = await user.getIdToken();
          console.log('ID Token: ', idToken);
          dispatch(authReducerAction(true));
        } else {
          // Sign out the user since email is not verified
          await auth().signOut();
          
          // Check if verification link has expired (5 minutes)
          const verificationTimerKey = `verification_timer_${argEmail}`;
          const storedTimestamp = await AsyncStorage.getItem(verificationTimerKey);
          
          if (storedTimestamp) {
            const expirationTime = parseInt(storedTimestamp);
            const currentTime = Date.now();
            
            if (currentTime > expirationTime) {
              // Verification link expired - user needs to sign up again
              setToastMessage('Email verification link has expired. Please sign up again to receive a new verification email.');
              setToastVisible(true);
              setTimeout(() => setToastVisible(false), 5000);
            } else {
              // Verification link still valid
              setToastMessage('Please verify your email address before signing in. Check your email for the verification link. The link expires in 5 minutes.');
              setToastVisible(true);
              setTimeout(() => setToastVisible(false), 5000);
            }
          } else {
            // No timer found - show generic message
            setToastMessage('Please verify your email address before signing in. Check your email for the verification link.');
            setToastVisible(true);
            setTimeout(() => setToastVisible(false), 5000);
          }
        }
      }
    } catch (error) {
      let newErrors = {};
      switch (error.code) {
        case 'auth/invalid-email':
          newErrors.email = 'Please enter a valid email address';
          break;
        case 'auth/wrong-password':
          newErrors.password = 'Incorrect password. Please try again';
          break;
        case 'auth/user-not-found':
          newErrors.email =
            'No account found with this email. Please register first';
          break;
        case 'auth/too-many-requests':
          newErrors.password =
            'Too many failed attempts. Please try again later';
          break;
        case 'auth/network-request-failed':
          newErrors.password =
            'Network error. Please check your internet connection';
          break;
        default:
          newErrors.password = 'Login failed. Please try again later';
          console.log('Login error:', error.code);
      }
      setErrors(newErrors);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Google Login
  const handleLoginWithGoogleSign = async () => {
    try {
      setLoading(true);
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const { user } = await auth().signInWithCredential(googleCredential);
      const firebaseIdToken = await user.getIdToken();
      console.log('Firebase ID Token:', firebaseIdToken);
      dispatch(authReducerAction(true));
      setLoading(false);
    } catch (error) {
      console.log('Google Sign-In Error:', error);
      setLoading(false);
    }
  };

  // ✅ Apple Login
  const handleLoginWithAppleSign = async () => {
    try {
      setLoading(true);
      
      // Check if Apple Sign In is available
      const supported = await isAppleAuthSupported();
      if (!supported) {
        console.log('Apple Sign In is not supported on this device');
        setLoading(false);
        return;
      }

      // Request Apple authentication
      const appleCredential = await appleSignIn({
        requestedScopes: [
          AppleAuth.AppleAuthenticationScope?.EMAIL,
          AppleAuth.AppleAuthenticationScope?.FULL_NAME,
        ].filter(Boolean), // Filter out undefined values
      });

      // Create Firebase credential with Apple ID token
      const { identityToken, nonce } = appleCredential;
      
      if (!identityToken) {
        console.log('Apple Sign In failed: No identity token');
        setLoading(false);
        return;
      }

      const appleCredentialObj = auth.AppleAuthProvider.credential(identityToken, nonce);
      const { user } = await auth().signInWithCredential(appleCredentialObj);
      const firebaseIdToken = await user.getIdToken();
      console.log('Firebase ID Token (Apple):', firebaseIdToken);
      dispatch(authReducerAction(true));
      setLoading(false);
    } catch (error) {
      if (error.code === 'E_SIGNIN_CANCELLED' || error.code === 'E_SIGNIN_FAILED') {
        console.log('Apple Sign In cancelled by user');
      } else {
        console.log('Apple Sign-In Error:', error);
      }
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible={false} screenName={'Signin'} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <View style={[
        styles.signInContainer,
        (errors.email || errors.password) && styles.signInContainerCondensed,
      ]}>
        <Text style={styles.signInText}>Sign In</Text>
      </View>

      <View style={styles.signInInputContainer}>
        <ValidatedInput
          ref={emailRef}
          label="Email"
          value={email}
          onChangeText={handleEmailChange}
          placeholder="Enter your email"
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          validationRules={FormValidationSchemas.login.email}
          error={touched.email ? errors.email : ''}
          touched={touched.email || false}
        />

         <ValidatedInput
           ref={passwordRef}
           label="Password"
           value={password}
           onChangeText={handlePasswordChange}
           placeholder="Enter your password"
           secureTextEntry={true}
           validationRules={FormValidationSchemas.login.password}
           error={touched.password ? errors.password : ''}
           touched={touched.password || false}
           rightComponent={
             <TouchableOpacity 
               onPress={() => props.navigation.navigate('ForgotPasswordScreen')}
             >
               <Text style={styles.forgotText}>Forgot?</Text>
             </TouchableOpacity>
           }
         />

        <TouchableOpacity
          onPress={() => handleLoginButtonClick(email, password)}>
          <View style={[
            styles.loginButtonContainer,
            (errors.email || errors.password) && styles.loginButtonContainerCondensed,
          ]}>
            <Text style={styles.loginText}>Login</Text>
          </View>
        </TouchableOpacity>
      </View>

      <View style={[
        styles.continueWithContainer,
        (errors.email || errors.password) && styles.continueWithContainerCondensed,
      ]}>
        <Text style={styles.continueWithText}>or continue with</Text>
      </View>

      <View style={[
        styles.socialCardsContainer,
        (errors.email || errors.password) && styles.socialCardsContainerCondensed,
      ]}>
        <TouchableOpacity onPress={handleLoginWithGoogleSign}>
          <GoogleCard width={wp('25.6%')} height={wp('14.9334%')} />
        </TouchableOpacity>
        <View style={styles.emptyView} />
        {Platform.OS === 'ios' && AppleAuth ? (
          <TouchableOpacity onPress={handleLoginWithAppleSign}>
            <AppleCard width={wp('25.6%')} height={wp('14.9334%')} />
          </TouchableOpacity>
        ) : (
          <AppleCard width={wp('25.6%')} height={wp('14.9334%')} />
        )}
      </View>

      <View style={[
        styles.termsConditionsContainer,
        (errors.email || errors.password) && styles.termsConditionsContainerCondensed,
      ]}>
         {/* <Text style={styles.noAccountText}>Don't have an account?</Text> */}
         <TouchableOpacity
           onPress={() => props.navigation.navigate('TermsAndConditionsScreen')}>
           <Text style={[styles.forgotText, { marginLeft: 0 }]}> Terms & conditions</Text>
         </TouchableOpacity>
       </View>

      <View style={styles.noAccountFixedFooter}>
         <Text style={styles.noAccountText}>Don't have an account?</Text>
         <TouchableOpacity
           onPress={() => props.navigation.navigate('SignupScreen')}>
           <Text style={[styles.forgotText, { marginLeft: 0 }]}> Register.</Text>
         </TouchableOpacity>
       </View>

      {loader ? <Loader /> : <View />}
      
      {/* Toast Message Modal */}
      <Modal
        transparent
        visible={toastVisible}
        animationType="fade"
        onRequestClose={() => setToastVisible(false)}
      >
        <TouchableOpacity
          activeOpacity={1}
          style={styles.toastOverlay}
          onPress={() => setToastVisible(false)}
        >
          <View style={styles.toastContainer} pointerEvents="box-none">
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        </TouchableOpacity>
      </Modal>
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
    marginTop: wp('2.134%'),
  },
  signInContainer: {
    alignItems: 'center',
    marginTop: wp('4.267%'),
  },
  signInContainerCondensed: {
    marginTop: wp('2.4%'),
  },
  signInText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('5.334%'),
    color: Colors.blackShadeFontColor,
  },
  signInInputContainer: {
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    marginTop: wp('4.267%'),
  },
  loginButtonContainer: {
    marginTop: wp('5.667%'),
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('16%'),
    borderRadius: wp('1.334%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonContainerCondensed: {
    marginTop: wp('3.2%'),
  },
  loginText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.267%'),
    color: Colors.whiteBackgroundColor,
  },
  forgotText: {
    marginLeft: wp('2.5%'),
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('3.7334%'),
    color: Colors.navyBluethemeColor,
  },
  continueWithContainer: {
    alignItems: 'center',
    marginTop: wp('12.8%'),
  },
  continueWithContainerCondensed: {
    marginTop: wp('6%'),
  },
  continueWithText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('3.2%'),
    color: Colors.greyShadeFontColor,
  },
  socialCardsContainer: {
    marginTop: wp('4.2667%'),
    flexDirection: 'row',
    justifyContent: 'center',
  },
  socialCardsContainerCondensed: {
    marginTop: wp('2.4%'),
  },
  emptyView: {
    width: wp('5.334%'),
  },
  noAccountText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7334%'),
    color: Colors.greyShadeFontColor,
  },
  termsConditionsContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('5.8%'),
    flexDirection: 'row',
  },
  termsConditionsContainerCondensed: {
    marginTop: wp('3.6%'),
  },
  noAccountFixedFooter: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('4%'),
    flexDirection: 'row',
  },
  toastOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toastContainer: {
    backgroundColor: Colors.navyBluethemeColor,
    paddingHorizontal: wp('6%'),
    paddingVertical: hp('2%'),
    borderRadius: wp('2%'),
    maxWidth: wp('80%'),
    alignItems: 'center',
  },
  toastText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4%'),
    color: Colors.whiteBackgroundColor,
    textAlign: 'center',
  },
});
