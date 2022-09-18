import React from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useDispatch } from 'react-redux'; 
import LoginSignupHeader from '../components/Headers/LoginSignupHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import GoogleCard from '../../assets/Icons/GoogleIcon.svg';
import AppleCard from '../../assets/Icons/AppleIcon.svg';
import { authReducerAction } from '../Redux/Actions/AppJS-Actions';

function LoginScreen(props) {
  const dispatch = useDispatch();  

  const handleLoginButtonClick = () => {
    dispatch(authReducerAction(true));
  };

  return (
    <SafeAreaView style={styles.container}>
      <LoginSignupHeader 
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
              />
              <View style={styles.forgotContainer}>
                <Text style={styles.forgotText}>Forgot?</Text>
              </View>
            </View>
          </View> 
        </View>
        <TouchableOpacity onPress={handleLoginButtonClick}>
          <View style={styles.loginButtonContainer}> 
            <Text style={styles.loginText}>Login</Text>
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
        <Text style={styles.noAccountText}>Don't have an account?</Text>
        <TouchableOpacity onPress={() => props.navigation.navigate('SignupScreen')} >
          <Text 
            style={[styles.forgotText, { marginLeft: 0 }]}
          > Register.</Text>
        </TouchableOpacity>
      </View>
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
