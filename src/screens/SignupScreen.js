import React, {useState, useRef, useEffect} from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Platform,
} from '../utils/webComponents';
import { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile, sendEmailVerification, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import {wp, hp} from '../utils/responsive';
import {useNavigate} from 'react-router-dom';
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
import ScreenNames from '../../Constant/ScreenNames';
import './SignupScreen.css';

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

function SignupScreen() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = getAuth();
  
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

  useEffect(() => {
    setErrors({});
    setTouched({});
  }, []);

  const handleLoginWithGoogleSign = async () => {
    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      provider.addScope('email');
      provider.addScope('profile');
      
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const firebaseIdToken = await user.getIdToken();
      console.log('Firebase ID Token (Google Sign-Up):', firebaseIdToken);
      dispatch(authReducerAction(true));
      navigate(`/${ScreenNames.HomeScreen}`);
      setLoading(false);
    } catch (error) {
      console.log('Google Sign-In Error (Signup):', error);
      setLoading(false);
    }
  };

  const handleLoginWithAppleSign = async () => {
    try {
      setLoading(true);
      setToastMessage('Apple Sign In is not yet available on web. Please use email or Google sign in.');
      setToastVisible(true);
      setTimeout(() => setToastVisible(false), 5000);
      setLoading(false);
    } catch (error) {
      console.log('Apple Sign-In Error (Signup):', error);
      setLoading(false);
    }
  };

  const handleSignUpOnPress = async (argEmail, argPassword, argFullName) => {
    setTouched({ email: true, password: true, fullName: true });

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

    setErrors({});
    setLoading(true);

    try {
      const userCredentials = await createUserWithEmailAndPassword(auth, argEmail, argPassword);
      const user = userCredentials.user;
      
      if (user) {
        try {
          await updateProfile(user, {displayName: argFullName});
        } catch (error) {
          console.log('Error setting full name:', error);
        }

        try {
          await sendEmailVerification(user);
          console.log('Verification email sent successfully.');
          
          const verificationTimestamp = Date.now() + 5 * 60 * 1000;
          localStorage.setItem(`verification_timer_${argEmail}`, verificationTimestamp.toString());
          
          setToastMessage('Email verification sent successfully! Please check your email.');
          setToastVisible(true);
          setFullName('');
          setEmail('');
          setPassword('');
          setLoading(false);
          
          setTimeout(() => {
            setToastVisible(false);
            navigate(`/${ScreenNames.LoginScreen}`);
          }, 2000);
        } catch (error) {
          console.log('Error sending verification email:', error.message);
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
        try {
          const creds = await signInWithEmailAndPassword(auth, argEmail, argPassword);
          const existingUser = creds.user;
          await existingUser.reload();
          if (!existingUser.emailVerified) {
            const timerKey = `verification_timer_${argEmail}`;
            const storedTs = localStorage.getItem(timerKey);
            const now = Date.now();
            if (storedTs && now < parseInt(storedTs)) {
              setToastMessage('Verification email already sent. Please check your inbox. The link is valid for 5 minutes.');
              setToastVisible(true);
            } else {
              try {
                await sendEmailVerification(existingUser);
                const newExpiry = now + 5 * 60 * 1000;
                localStorage.setItem(timerKey, newExpiry.toString());
                setToastMessage('Verification email re-sent. Please check your inbox.');
                setToastVisible(true);
                setTimeout(() => {
                  setToastVisible(false);
                  navigate(`/${ScreenNames.LoginScreen}`);
                }, 2000);
              } catch (resendErr) {
                setToastMessage('Failed to resend verification email. Please try again.');
                setToastVisible(true);
              }
            }
            await signOut(auth);
          } else {
            newErrors.email = 'This email address is already in use';
          }
        } catch (signinErr) {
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

  const hasValidationErrors = !!(errors.fullName || errors.email || errors.password);

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Signup'} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      
      <View style={[
        styles.signInContainer,
        hasValidationErrors && styles.signInContainerCondensed,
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
        <TouchableOpacity onPress={handleLoginWithAppleSign}>
          <AppleCard width={wp('25.6%')} height={wp('14.9334%')} />
        </TouchableOpacity>
      </View>
        
      <View style={styles.noAccountFixedFooter}>
        <Text style={styles.noAccountText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => navigate(`/${ScreenNames.LoginScreen}`)}>
          <Text style={[styles.forgotText, {marginLeft: 0}]}> Sign In.</Text>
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

export default SignupScreen;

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
    marginTop: wp('6.4%'),
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('16%'),
    borderRadius: wp('1.334%'),
    display: 'flex',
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
    display: 'flex',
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
  noAccountFixedFooter: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: wp('3%'),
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
