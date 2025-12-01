import React, { useState, useRef } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TouchableOpacity,
  Alert,
} from '../utils/webComponents';
import { getAuth, sendPasswordResetEmail } from 'firebase/auth';
import { wp, hp } from '../utils/responsive';
import { useNavigate } from 'react-router-dom';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import Loader from '../components/Loader';
import ValidatedInput from '../components/common/ValidatedInput';
import { FormValidationSchemas, validateFields } from '../utils/ValidationUtils';
import ScreenNames from '../../Constant/ScreenNames';
import './ForgotPasswordScreen.css';

function ForgotPasswordScreen() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [loader, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [emailSent, setEmailSent] = useState(false);

  const emailRef = useRef(null);

  // Clear email error when user starts typing
  const handleEmailChange = (text) => {
    setEmail(text);
    if (errors.email) {
      setErrors((prev) => ({ ...prev, email: '' }));
    }
  };

  // Handle Reset Password Button Click
  const handleResetPassword = () => {
    // Mark email field as touched
    setTouched({ email: true });

    // Validate email
    const formData = {
      email: email?.trim() || '',
    };

    const { errors: validationErrors, isValid } = validateFields(
      { email: formData.email },
      { email: FormValidationSchemas.login.email }
    );

    // Show validation errors if invalid
    if (!isValid) {
      setErrors(validationErrors);
      emailRef.current?.focus();
      return;
    }

    // Clear errors and send reset email
    setErrors({});
    setLoading(true);

    const auth = getAuth();
    sendPasswordResetEmail(auth, email.trim())
      .then(() => {
        setLoading(false);
        setEmailSent(true);
        
        // Show success alert
        Alert.alert(
          'Email Sent!',
          `A password reset link has been sent to ${email}. Please check your email inbox (and spam folder) to reset your password.`,
          [
            {
              text: 'OK',
              onPress: () => {
                // Navigate back to LoginScreen after user acknowledges
                navigate(`/${ScreenNames.LoginScreen}`);
              },
            },
          ]
        );
      })
      .catch((error) => {
        setLoading(false);
        let errorMessage = '';

        switch (error.code) {
          case 'auth/invalid-email':
            errorMessage = 'Please enter a valid email address';
            setErrors({ email: errorMessage });
            break;
          case 'auth/user-not-found':
            errorMessage = 'No account found with this email address';
            setErrors({ email: errorMessage });
            break;
          case 'auth/too-many-requests':
            errorMessage = 'Too many requests. Please try again later';
            setErrors({ email: errorMessage });
            break;
          case 'auth/network-request-failed':
            Alert.alert(
              'Network Error',
              'Please check your internet connection and try again.'
            );
            break;
          default:
            Alert.alert(
              'Error',
              'Failed to send password reset email. Please try again.'
            );
            console.log('Forgot password error:', error.code);
        }
      });
  };

  return (
    <SafeAreaView style={styles.container}>
      <MainLogoHeader backArrowVisible screenName={'Forgot Password'} />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />

      <View style={styles.titleContainer}>
        <Text style={styles.titleText}>Forgot Password?</Text>
        <Text style={styles.subtitleText}>
          Enter your email address and we'll send you a link to reset your password.
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <ValidatedInput
          ref={emailRef}
          label="Email"
          value={email}
          onChangeText={handleEmailChange}
          placeholder="Enter your email"
          validationRules={FormValidationSchemas.login.email}
          keyboardType="email-address"
          autoCapitalize="none"
          autoCorrect={false}
          error={touched.email ? errors.email : ''}
          touched={touched.email || false}
        />

        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleResetPassword}
          disabled={loader}
        >
          <Text style={styles.resetButtonText}>
            {loader ? 'Sending...' : 'Send Reset Link'}
          </Text>
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text style={styles.infoText}>
            Remember your password?{' '}
            <Text
              style={styles.loginLink}
              onClick={() => navigate(`/${ScreenNames.LoginScreen}`)}
            >
              Sign In
            </Text>
          </Text>
        </View>
      </View>

      {loader && <Loader />}
    </SafeAreaView>
  );
}

export default ForgotPasswordScreen;

const styles = {
  container: {
    display: 'flex',
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  horizontalThickRoadIcon: {
    marginTop: wp('2.134%'),
  },
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    marginTop: hp('3%'),
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
  },
  titleText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('6%'),
    color: Colors.blackShadeFontColor,
    marginBottom: hp('1.5%'),
  },
  subtitleText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7%'),
    color: Colors.greyShadeFontColor,
    textAlign: 'center',
    lineHeight: wp('5.5%'),
  },
  inputContainer: {
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    marginTop: hp('4%'),
  },
  resetButton: {
    marginTop: hp('3%'),
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('16%'),
    borderRadius: wp('1.334%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  resetButtonText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.267%'),
    color: Colors.whiteBackgroundColor,
  },
  infoContainer: {
    display: 'flex',
    alignItems: 'center',
    marginTop: hp('3%'),
  },
  infoText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.7%'),
    color: Colors.greyShadeFontColor,
  },
  loginLink: {
    fontFamily: 'BeVietnamProBold',
    color: Colors.navyBluethemeColor,
    cursor: 'pointer',
  },
};
