import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from '../utils/webComponents';
import { getAuth, signInWithEmailAndPassword, GoogleAuthProvider, signOut, signInWithPopup } from 'firebase/auth';
import { wp, hp } from '../utils/responsive';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';
import Loader from '../components/Loader';
import ValidatedInput from '../components/common/ValidatedInput';
import { FormValidationSchemas, validateFields } from '../utils/ValidationUtils';
import ScreenNames from '../../Constant/ScreenNames';
import './LoginScreen.css';

// Web Modal Component
const Modal = ({ transparent, visible, animationType, onRequestClose, children }) => {
  if (!visible) return null;
  
  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: transparent ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.8)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
      }}
      onClick={onRequestClose}
    >
      <div onClick={(e) => e.stopPropagation()}>
        {children}
      </div>
    </div>
  );
};

function LoginScreen() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = getAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loader, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const emailRef = useRef(null);
  const passwordRef = useRef(null);

  const handleEmailChange = (text) => {
    setEmail(text);
    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
  };

  const handlePasswordChange = (text) => {
    setPassword(text);
    if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
  };

  // Reset validation when component mounts
  useEffect(() => {
    setErrors({});
    setTouched({});
  }, []);

  const handleLoginButtonClick = async (argEmail, argPassword) => {
    const formData = {
      email: argEmail?.trim() || '',
      password: argPassword?.trim() || '',
    };

    const { errors: validationErrors, isValid } = validateFields(
      formData,
      FormValidationSchemas.login
    );

    setTouched({ email: true, password: true });

    if (!isValid) {
      setErrors(validationErrors);

      if (validationErrors.email) {
        emailRef.current?.focus();
      } else if (validationErrors.password) {
        passwordRef.current?.focus();
      }
      return;
    }

    setErrors({});
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, argEmail, argPassword);
      const user = userCredential.user;
      
      if (user) {
        await user.reload();
        
        if (user.emailVerified) {
          localStorage.removeItem(`verification_timer_${argEmail}`);
          
          setEmail('');
          setPassword('');
          setErrors({});
          setTouched({});
          const idToken = await user.getIdToken();
          console.log('ID Token: ', idToken);
          dispatch(authReducerAction(true));
          navigate(`/${ScreenNames.HomeScreen}`);
        } else {
          await signOut(auth);
          
          const verificationTimerKey = `verification_timer_${argEmail}`;
          const storedTimestamp = localStorage.getItem(verificationTimerKey);
          
          if (storedTimestamp) {
            const expirationTime = parseInt(storedTimestamp);
            const currentTime = Date.now();
            
            if (currentTime > expirationTime) {
              setToastMessage('Email verification link has expired. Please sign up again to receive a new verification email.');
              setToastVisible(true);
              setTimeout(() => setToastVisible(false), 5000);
            } else {
              setToastMessage('Please verify your email address before signing in. Check your email for the verification link. The link expires in 5 minutes.');
              setToastVisible(true);
              setTimeout(() => setToastVisible(false), 5000);
            }
          } else {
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

  // Google Login for Web
  const handleLoginWithGoogleSign = async () => {
    try {
      setLoading(true);
      const { signInWithPopup } = await import('firebase/auth');
      const provider = new GoogleAuthProvider();
      provider.addScope('email');
      provider.addScope('profile');
      
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const firebaseIdToken = await user.getIdToken();
      console.log('Firebase ID Token:', firebaseIdToken);
      dispatch(authReducerAction(true));
      navigate(`/${ScreenNames.HomeScreen}`);
      setLoading(false);
    } catch (error) {
      console.log('Google Sign-In Error:', error);
      setLoading(false);
    }
  };

  // Apple Login for Web (limited support)
  const handleLoginWithAppleSign = async () => {
    try {
      setLoading(true);
      // Note: Apple Sign In for web requires additional setup
      // This is a placeholder - implement Apple Sign In web flow
      setToastMessage('Apple Sign In is not yet available on web. Please use email or Google sign in.');
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 5000);
      setLoading(false);
    } catch (error) {
      console.log('Apple Sign-In Error:', error);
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
               onPress={() => navigate('/ForgotPasswordScreen')}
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
        <TouchableOpacity onPress={handleLoginWithAppleSign}>
          <AppleCard width={wp('25.6%')} height={wp('14.9334%')} />
        </TouchableOpacity>
      </View>

      <View style={[
        styles.termsConditionsContainer,
        (errors.email || errors.password) && styles.termsConditionsContainerCondensed,
      ]}>
         <TouchableOpacity
           onPress={() => navigate('/TermsAndConditionsScreen')}>
           <Text style={[styles.forgotText, { marginLeft: 0 }]}> Terms & conditions</Text>
         </TouchableOpacity>
       </View>

      <View style={styles.noAccountFixedFooter}>
         <Text style={styles.noAccountText}>Don't have an account?</Text>
         <TouchableOpacity
           onPress={() => navigate(`/${ScreenNames.SignupScreen}`)}>
           <Text style={[styles.forgotText, { marginLeft: 0 }]}> Register.</Text>
         </TouchableOpacity>
       </View>

      {loader ? <Loader /> : <View />}
      
      <Modal
        transparent
        visible={toastVisible}
        animationType="fade"
        onRequestClose={() => setToastVisible(false)}
      >
        <TouchableOpacity
          onPress={() => setToastVisible(false)}
          style={styles.toastOverlay}
        >
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>{toastMessage}</Text>
          </View>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

export default LoginScreen;

const styles = {
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
    flexDirection: 'column',
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  signInContainer: {
    display: 'flex',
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
    display: 'flex',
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
    display: 'flex',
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
    display: 'flex',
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
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('5.8%'),
    flexDirection: 'row',
  },
  termsConditionsContainerCondensed: {
    marginTop: wp('3.6%'),
  },
  noAccountFixedFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('4%'),
    flexDirection: 'row',
  },
  toastOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  toastContainer: {
    backgroundColor: Colors.navyBluethemeColor,
    paddingLeft: wp('6%'),
    paddingRight: wp('6%'),
    paddingTop: hp('2%'),
    paddingBottom: hp('2%'),
    borderRadius: wp('2%'),
    maxWidth: wp('80%'),
    display: 'flex',
    alignItems: 'center',
  },
  toastText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4%'),
    color: Colors.whiteBackgroundColor,
    textAlign: 'center',
  },
};
