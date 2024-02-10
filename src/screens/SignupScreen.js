import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import auth from '@react-native-firebase/auth';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import LoginSignupHeader from '../components/Headers/LoginSignupHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import Loader from '../components/Loader';

function SignupScreen(props) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [loader, setLoading] = useState(false);

  const handleSignUpOnPress = (argEmail, argPassword, argFullName) => {
    setLoading(true);
    auth()
    .createUserWithEmailAndPassword(argEmail, argPassword)
    .then(async (userCredentials) => {
      const user = userCredentials.user; 
      if (user) {
        try {
          await user.updateProfile({ displayName: argFullName });
        } catch (error) {
          // this error can be silently ignored as this will just result in name of user
          // not present in email
          console.log('Error settting full name:', error);
        }
        // Send email verification
        console.log(user);
        user.sendEmailVerification()
        .then(() => {
          console.log(user);
          console.log('Verification email sent. Please check your email.');
          props.navigation.navigate('LoginScreen');
          setFullName('');
          setEmail('');
          setPassword('');
          setLoading(false);
        })
        .catch((error) => {
          console.log('Error sending verification email:', error.message);
          setLoading(false);
        });
      } else {
        console.log('An error Occured while signing In');
      }
      setLoading(false);
    })
    .catch((error) => {
      if (error.code === 'auth/email-already-in-use') {
        console.log('That email address is already in use!');
      } else if (error.code === 'auth/invalid-email') {
        console.log('That email address is invalid!');
      } else if (error.code === 'auth/weak-password') {
        console.log('The given password is invalid! Password should be atleast 6 characters');
      } else {
        console.log('Something went wrong');
        console.log('eror: ', error);
      }
      setLoading(false);
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <LoginSignupHeader 
         backArrowVisible 
         screenName={'Signup'}
      />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      <View style={styles.signInContainer}>
        <Text style={styles.signInText}>
            Register
        </Text>
      </View>
      <View style={styles.signInInputContainer}>
        <View style={styles.fullNameContainer}>
          <Text style={styles.emailText}>Full Name</Text>
          <View style={styles.textInputView}>
            <View 
              style={styles.textInputInnerView}
            >
              <TextInput 
                style={styles.textInput} 
                selectionColor={Colors.greyShadeFontColor}
                placeholder={'Full Name'}
                value={fullName}
                onChangeText={(value) => { setFullName(value); }}
              />
            </View>
          </View> 
        </View>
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
        <TouchableOpacity onPress={() => handleSignUpOnPress(email, password, fullName)} >
          <View style={styles.loginButtonContainer}>
            <Text style={styles.loginText}>Sign Up</Text>
          </View>
        </TouchableOpacity>
      </View>
      <View style={styles.continueWithContainer}>
        <Text style={styles.continueWithText}>or continue with</Text>
      </View>
      <View style={styles.socialCardsContainer}> 
        <GoogleCard
          width={wp('25.6%')} 
          height={wp('14.9334%')}
        />
        <View style={styles.emptyView} />
        <AppleCard
          width={wp('25.6%')}
          height={wp('14.9334%')}  
        />
      </View>
      <View style={styles.noAccountContainer}>
        <Text style={styles.noAccountText}>Already have an account?</Text>
        <TouchableOpacity onPress={() => props.navigation.navigate('LoginScreen')} >
          <Text 
            style={[styles.forgotText, { marginLeft: 0 }]}
          > Sign In.</Text>
        </TouchableOpacity>
      </View>
      {loader ? <Loader /> : <View />}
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
    emailContainer: {
        marginTop: wp('4.267%')
    },
    loginButtonContainer: {
        marginTop: wp('6.4%'),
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
        marginTop: wp('8.534%')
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
