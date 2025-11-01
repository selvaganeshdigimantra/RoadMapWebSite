import React, {useState, useRef, useEffect} from 'react';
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
import {widthPercentageToDP as wp, heightPercentageToDP as hp} from 'react-native-responsive-screen';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import Loader from '../components/Loader';
import ValidatedInput from '../components/common/ValidatedInput';
import { FormValidationSchemas, validateFields } from '../utils/ValidationUtils';
import { useDispatch } from 'react-redux';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AppleAuth, { isSupported as isAppleAuthSupported, signIn as appleSignIn } from '../utils/AppleAuthWrapper';

function SignupScreen(props) {
  const dispatch = useDispatch();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loader, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const emailRef = useRef(null);
  const passwordRef = useRef(null);
  const fullNameRef = useRef(null);

  // Clear errors while typing
  const handleEmailChange = (text) => {
    setEmail(text);
    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
  };

  const handleFullNameChange = (text) => {
    setFullName(text);
    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
  };

  // Configure Google Sign-in (same config as LoginScreen)
  useEffect(() => {
    GoogleSignin.configure({
      offlineAccess: true,
      androidClientId:
        '947241293509-962jjvoq7efin8fd0hao0c401aokpu27.apps.googleusercontent.com',
      webClientId:
        '947241293509-qniefpo2s35mvc9g863ou5vfcbn2tf49.apps.googleusercontent.com',
      iosClientId:
        '947241293509-0ga5kivija89kq1gm10sm8qr55dve8tp.apps.googleusercontent.com',
      scopes: ['email', 'profile'], // Only request email and profile (no profile photo)
      hostedDomain: '', // Optional: specify hosted domain
    });
  }, []);

  // Google Sign-Up (actually signs user in with Google)
  const handleLoginWithGoogleSign = async () => {
    try {
      setLoading(true);
      const { idToken } = await GoogleSignin.signIn();
      const googleCredential = auth.GoogleAuthProvider.credential(idToken);
      const { user } = await auth().signInWithCredential(googleCredential);
      const firebaseIdToken = await user.getIdToken();
      console.log('Firebase ID Token (Google Sign-Up):', firebaseIdToken);
      dispatch(authReducerAction(true));
    } catch (error) {
      console.log('Google Sign-In Error (Signup):', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        // operation (e.g. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
      } else {
        // some other error happened
      }
    } finally {
      setLoading(false);
    }
  };

  // ✅ Apple Sign-Up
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
      console.log('Firebase ID Token (Apple Sign-Up):', firebaseIdToken);
      dispatch(authReducerAction(true));
      setLoading(false);
    } catch (error) {
      if (error.code === 'E_SIGNIN_CANCELLED' || error.code === 'E_SIGNIN_FAILED') {
        console.log('Apple Sign In cancelled by user');
      } else {
        console.log('Apple Sign-In Error (Signup):', error);
      }
      setLoading(false);
    }
  };

  const handleSignUpOnPress = async (argEmail, argPassword, argFullName) => {
    // Mark all fields as touched
    setTouched({ email: true, password: true, fullName: true });

    // Validate form
    const formData = {
      email: argEmail?.trim() || '',
      password: argPassword?.trim() || '',
      fullName: argFullName?.trim() || '',
    };

    const validationRules = {
      email: FormValidationSchemas.login.email,
      password: FormValidationSchemas.login.password,
      fullName: { required: true, message: 'Full name is required' }
    };

    const { errors: validationErrors, isValid } = validateFields(
      formData,
      validationRules
    );

    // Show validation errors if invalid
    if (!isValid) {
      setErrors(validationErrors);

      if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.password) {
        passwordRef.current?.focus();
      } else if (validationErrors.fullName) {
        fullNameRef.current?.focus();
      }
      return;
    }

    // Clear errors and proceed with signup
    setErrors({});
    setLoading(true);

    try {
      const userCredentials = await auth().createUserWithEmailAndPassword(argEmail, argPassword);
        const user = userCredentials.user;
      
        if (user) {
          try {
            await user.updateProfile({displayName: argFullName});
          } catch (error) {
          console.log('Error setting full name:', error);
          }

          // Send email verification
        try {
          await user.sendEmailVerification();
          console.log('Verification email sent successfully.');
          
          // Store verification timestamp with 5 minute expiration
          const verificationTimestamp = Date.now() + 5 * 60 * 1000; // 5 minutes from now
          await AsyncStorage.setItem(`verification_timer_${argEmail}`, verificationTimestamp.toString());
          
          // Navigate to login screen
          setToastMessage('Email verification sent successfully! Please check your email.');
          setToastVisible(true);
              setFullName('');
              setEmail('');
              setPassword('');
              setLoading(false);
          
          setTimeout(() => {
            setToastVisible(false);
            props.navigation.navigate('LoginScreen');
          }, 2000);
        } catch (error) {
              console.log('Error sending verification email:', error.message);
          // Show error toast
          setToastMessage('Failed to send verification email. Please try again.');
          setToastVisible(true);
          setTimeout(() => setToastVisible(false), 3000);
              setLoading(false);
        }
        } else {
        console.log('An error occurred while signing up');
        setLoading(false);
        }
    } catch (error) {
      let newErrors = {};
        if (error.code === 'auth/email-already-in-use') {
        // Try to sign in with provided credentials to check verification status
        try {
          const creds = await auth().signInWithEmailAndPassword(argEmail, argPassword);
          const existingUser = creds.user;
          await existingUser.reload();
          if (!existingUser.emailVerified) {
            // Handle 5-min resend window using AsyncStorage
            const timerKey = `verification_timer_${argEmail}`;
            const storedTs = await AsyncStorage.getItem(timerKey);
            const now = Date.now();
            if (storedTs && now < parseInt(storedTs)) {
              // Still within 5 minutes: show info toast, do not resend
              setToastMessage('Verification email already sent. Please check your inbox. The link is valid for 5 minutes.');
              setToastVisible(true);
            } else {
              // Expired or not found: resend verification
              try {
                await existingUser.sendEmailVerification();
                const newExpiry = now + 5 * 60 * 1000;
                await AsyncStorage.setItem(timerKey, newExpiry.toString());
                setToastMessage('Verification email re-sent. Please check your inbox.');
                setToastVisible(true);
                // Redirect to Login after short delay
                setTimeout(() => {
                  setToastVisible(false);
                  props.navigation.navigate('LoginScreen');
                }, 2000);
              } catch (resendErr) {
                setToastMessage('Failed to resend verification email. Please try again.');
                setToastVisible(true);
              }
            }
            // Always sign out temp session
            await auth().signOut();
          } else {
            // Email is verified, show standard message
            newErrors.email = 'This email address is already in use';
          }
        } catch (signinErr) {
          // Could not sign in (likely wrong password) → keep default message
          newErrors.email = 'This email address is already in use';
        }
        } else if (error.code === 'auth/invalid-email') {
        newErrors.email = 'Please enter a valid email address';
        } else if (error.code === 'auth/weak-password') {
        newErrors.password = 'Password should be at least 6 characters';
        } else {
        newErrors.password = 'Something went wrong. Please try again';
        console.log('Signup error:', error);
        }

      setErrors(newErrors);
        setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Signup'} navigation={props.navigation} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      {/* Dynamic spacing when there are validation errors */}
      {/** hasValidationErrors will tighten vertical gaps to pull content up */}
      {(() => {
        const hasValidationErrors = !!(errors.fullName || errors.email || errors.password);
        return (
          <>
      <View style={[
        styles.signInContainer,
        (errors.fullName || errors.email || errors.password) && styles.signInContainerCondensed,
      ]}>
        <Text style={styles.signInText}>Register</Text>
      </View>
        
      <View style={styles.signInInputContainer}>
          <ValidatedInput
            ref={fullNameRef}
            label="Full Name"
            value={fullName}
            onChangeText={handleFullNameChange}
            placeholder="Enter your full name"
            autoCapitalize="words"
            validationRules={{ required: true, message: 'Full name is required' }}
            error={touched.fullName ? errors.fullName : ''}
            touched={touched.fullName || false}
          />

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
          />

        <TouchableOpacity
          onPress={() => handleSignUpOnPress(email, password, fullName)}>
            <View style={[
              styles.loginButtonContainer,
              hasValidationErrors && styles.loginButtonContainerCondensed,
            ]}>
            <Text style={styles.loginText}>Sign Up</Text>
          </View>
        </TouchableOpacity>
      </View>
        
        <View style={[
          styles.continueWithContainer,
          hasValidationErrors && styles.continueWithContainerCondensed,
        ]}>
        <Text style={styles.continueWithText}>or continue with</Text>
      </View>
        
        <View style={[
          styles.socialCardsContainer,
          hasValidationErrors && styles.socialCardsContainerCondensed,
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
        
        {/* Fixed footer at the bottom */}
        <View style={styles.noAccountFixedFooter}>
        <Text style={styles.noAccountText}>Already have an account?</Text>
          <TouchableOpacity onPress={() => props.navigation.navigate('LoginScreen')}>
          <Text style={[styles.forgotText, {marginLeft: 0}]}> Sign In.</Text>
        </TouchableOpacity>
      </View>
          </>
        );
      })()}
      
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

export default SignupScreen;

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
  emailText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.2%'),
    color: Colors.blackShadeFontColor,
  },
  textInputView: {
    justifyContent: 'center',
    marginTop: wp('2.1334%'),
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
    width: '90%',
  },
  passwordContainer: {
    marginTop: wp('4.267%'),
  },
  emailContainer: {
    marginTop: wp('4.267%'),
  },
  loginButtonContainer: {
    marginTop: wp('6.4%'),
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('16%'),
    borderRadius: wp('1.334%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginButtonContainerCondensed: {
    marginTop: wp('1%'),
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
    marginTop: wp('8.534%'),
  },
  continueWithContainerCondensed: {
    marginTop: wp('4%'),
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
  noAccountFixedFooter: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('3%'),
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
