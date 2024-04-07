import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, View, Text, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import auth from '@react-native-firebase/auth';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import LoginSignupHeader from '../components/Headers/LoginSignupHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import SubtopicTag from '../components/Tags/SubtopicTag';
import Loader from '../components/Loader';
import ScreenNames from '../../Constant/ScreenNames';

function WelcomeScreen(props) {

    const subTopicItems = [
        { id: 1, name: 'DSA', isChecked: false },
        { id: 2, name: 'Python', isChecked: false },
        { id: 3, name: 'Java', isChecked: false },
        { id: 4, name: 'Web3', isChecked: false },
        { id: 5, name: 'NFTs', isChecked: false },
        { id: 6, name: 'C++', isChecked: false },
        { id: 7, name: 'Backend', isChecked: false },
        { id: 8, name: 'Full Stack Web', isChecked: false },
        { id: 9, name: 'Ruby', isChecked: false },
        { id: 10, name: 'Data Structures', isChecked: false },
        { id: 11, name: 'Object Oriented Programming', isChecked: false }
    ];

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('')
  const [loader, setLoading] = useState(false);
  const [descriptionCharLength, setDescriptionCharLength] = useState(0)
  const [descriptionText, setDescriptionText] = useState('')
  const [renderTopicsListArr, setRenderTopicsListArr] = useState(subTopicItems);

  const maxCharLimitForDescription = 2000;

  const handleDescriptionTextInput = (descriptionText) => {
    const lengthOfDescription = descriptionText.length;
    setDescriptionCharLength(lengthOfDescription);
    if(lengthOfDescription <= maxCharLimitForDescription)
    setDescriptionText(descriptionText)

  }; 

  const handleSubtopicTagFn = (item, isChecked) => {
    //TODO Complete this function at the API integration
    return null
    }

  return (
    <SafeAreaView style={styles.container}>
        <ScrollView showsVerticalScrollIndicator={false} >
      <LoginSignupHeader 
         backArrowVisible 
         screenName={'Signup'}
      />
      <HorizontalThickRoad
        width={'100%'}
        height={wp('10%')}
        style={styles.horizontalThickRoadIcon}
      />
      <View style={styles.welcomeContainer}>
        <Text style={styles.welcomeText}>
            Welcome to Roadmap!
        </Text>
      </View>
        <Text style={styles.detailsText}>
            Please enter your details below to get started
        </Text>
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
                placeholder={'John Doe'}
                value={fullName}
                onChangeText={(value) => { setFullName(value); }}
              />
            </View>
          </View> 
        </View>
        <View style={styles.bioContainer}>
          <Text style={styles.emailText}>Bio</Text>
          <View style={styles.textInputView}>
            <View 
              style={styles.textInputInnerView}
            >
              <TextInput 
                style={styles.textInput} 
                selectionColor={Colors.greyShadeFontColor}
                placeholder={'Ex: Product Manager @ Google'}
                value={bio}
                onChangeText={(value) => { setBio(value); }}
              />
            </View>
          </View> 
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.headlineContainer}>
            <Text style={styles.emailText}>
              Write about yourself
            </Text>
            <Text style={styles.wordsLimit}>
            {descriptionCharLength}/{maxCharLimitForDescription} words
            </Text>
          </View>

          <View style={styles.descriptionTextInputInnerView}>
            <TextInput 
              style={styles.discriptionTextInput} 
              selectionColor={Colors.greyShadeFontColor} 
              placeholder='Start typing your description here'
              placeholderTextColor={Colors.greyShadeFontColor}
              multiline
              onChangeText={(value) => handleDescriptionTextInput(value)}
            />
          </View>
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.headlineContainer}>
            <Text style={styles.contentText}>
              Select your content interests
            </Text>
          </View>
          <View style={styles.subtopicsView}>
            
            {renderTopicsListArr.map((item) => (
                <View style={styles.subtopicItem}>
                <SubtopicTag
                    key={item.id}
                    item={item} 
                    subtopicName={item.name} 
                    isChecked={item.isChecked}
                    handleParentFn={handleSubtopicTagFn}
                />
                </View>
                ))}               
            </View>
        </View>



        <TouchableOpacity onPress={() => props.navigation.navigate(ScreenNames.HomeScreen)} >
          <View style={styles.loginButtonContainer}>
            <Text style={styles.loginText}>Lets's get Started!</Text>
          </View>
        </TouchableOpacity>
      </View>

      {loader ? <Loader /> : <View />}
      </ScrollView>
    </SafeAreaView>
    
  );
}

export default WelcomeScreen;

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: Colors.whiteBackgroundColor,
    },
    horizontalThickRoadIcon: {
      marginTop: wp('2.134%')
    },
    welcomeContainer: {
        marginLeft: wp('6.4%'),
        marginTop: wp('4.267%')
    },
    welcomeText: {
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('5.334%'),
        color: Colors.blackShadeFontColor,
    },
    detailsText: {
        fontFamily: 'BeVietnamProRegular',
        fontSize: wp('4.27%'),
        marginLeft: wp('6.4%'),
        color: Colors.lightBlackFontDescriptionColor,
        lineHeight: wp('6.94%')
    },
    bioContainer: {
        marginTop: wp('6.4%')
    },
    descriptionContainer: {
        marginTop: wp('6.4%'),
        borderRadius: wp('1.334%')
      },
      wordsLimit: {
        fontSize: wp('3.2%'),
        fontFamily: 'BeVietnamProRegular',
        color: Colors.greyShadeFontColor,
        
      },
      headlineContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between'
      },
      descriptionTextInputInnerView: {
        marginTop: wp('2.1334%'),
        width: wp('87.2%'),
        backgroundColor: Colors.lightGreyBackgroundColor,
        borderRadius: wp('1.334%')
      },
      discriptionTextInput: {
        height: wp('65.0667%'),
        margin: wp('4.8%'),
        textAlignVertical: 'top',
        fontSize: wp('4.2667%'),
        fontFamily: 'BeVietnamProRegular',
        color: Colors.blackShadeFontColor,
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
        color: Colors.blackShadeFontColor,
        width: '90%',
    },
    subtopicsView: {
        marginTop: wp('4.2667%'),
        justifyContent: 'flex-start',
        marginRight: wp('6.4%'),
        flexDirection: 'row',
        flexWrap: 'wrap',
        lineHeight: wp('45%')
    },
    subtopicItem: {
        marginBottom: wp('2%')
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
        justifyContent: 'center',
        marginBottom: wp('20%')
    },
    loginText: {
        fontFamily: 'BeVietnamProBold',
        fontSize: wp('4.267%'),
        color: Colors.whiteBackgroundColor
    },
    contentText: {
        fontFamily: 'BeVietnamProSemiBold',
        fontSize: wp('4.8%'),
        color: Colors.blackShadeFontColor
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
    

  });
