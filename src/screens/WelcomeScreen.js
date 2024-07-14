import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  StyleSheet,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
//TODO AuthenticationHeader url has to be changed after previous PR merge
import AuthenticationHeader from '../components/Headers/AuthenticationHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import SubtopicTag from '../components/Tags/SubtopicTag';
import Loader from '../components/Loader';
import ScreenNames from '../../Constant/ScreenNames';
import {useGetTopics} from '../../apis/apis';

function WelcomeScreen(props) {
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [loader, setLoading] = useState(false);
  const [descriptionCharLength, setDescriptionCharLength] = useState(0);
  const [descriptionText, setDescriptionText] = useState('');
  const [renderTopicsListArr, setRenderTopicsListArr] = useState([]);

  //TODO API loader is yet to implement
  const queryGetTopics = useGetTopics();
  const topicsData = queryGetTopics.data;

  const handleTopicItemsAPI = async argQueryResponse => {
    const topicItemsData = [...argQueryResponse];
    topicItemsData &&
      topicItemsData.length > 0 &&
      topicItemsData?.map(item => {
        return (item.isChecked = false);
      });
    setRenderTopicsListArr(topicItemsData);
  };

  useEffect(() => {
    handleTopicItemsAPI(topicsData);
  }, [topicsData]);

  const maxCharLimitForDescription = 2000;

  const handleDescriptionTextInput = descriptionText => {
    const lengthOfDescription = descriptionText.length;
    setDescriptionCharLength(lengthOfDescription);
    if (lengthOfDescription <= maxCharLimitForDescription) {
      //TODO Show Toast message : If descriptionText goes beyond 2000 words
      setDescriptionText(descriptionText);
    }
  };

  const handleTopicTagFn = (item, isChecked) => {
    //TODO Complete this function: it should include logic to take place after topic tag is clicked
  };

  //TODO userProfileAPI integration is pending
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <AuthenticationHeader backArrowVisible screenName={'Signup'} />
        <HorizontalThickRoad
          width={'100%'}
          height={wp('10%')}
          style={styles.horizontalThickRoadIcon}
        />
        <View style={styles.welcomeContainer}>
          <Text style={styles.welcomeText}>Welcome to Roadmap!</Text>
        </View>
        <Text style={styles.detailsText}>
          Please enter your details below to get started
        </Text>
        <View style={styles.signInInputContainer}>
          <View style={styles.fullNameContainer}>
            <Text style={styles.nameText}>Full Name</Text>
            <View style={styles.textInputView}>
              <View style={styles.textInputInnerView}>
                <TextInput
                  style={styles.textInput}
                  selectionColor={Colors.greyShadeFontColor}
                  placeholder={'Ex: John Doe'}
                  value={fullName}
                  onChangeText={value => {
                    setFullName(value);
                  }}
                />
              </View>
            </View>
          </View>
          <View style={styles.bioContainer}>
            <Text style={styles.nameText}>Bio</Text>
            <View style={styles.textInputView}>
              <View style={styles.textInputInnerView}>
                <TextInput
                  style={styles.textInput}
                  selectionColor={Colors.greyShadeFontColor}
                  placeholder={'Ex: Product Manager @ Google'}
                  value={bio}
                  onChangeText={value => {
                    setBio(value);
                  }}
                />
              </View>
            </View>
          </View>

          <View style={styles.descriptionContainer}>
            <View style={styles.headlineContainer}>
              <Text style={styles.nameText}>Write about yourself</Text>
              <Text style={styles.wordsLimit}>
                {descriptionCharLength}/{maxCharLimitForDescription} words
              </Text>
            </View>

            <View style={styles.descriptionTextInputInnerView}>
              <TextInput
                style={styles.discriptionTextInput}
                selectionColor={Colors.greyShadeFontColor}
                placeholder="Start typing your description here"
                placeholderTextColor={Colors.greyShadeFontColor}
                multiline
                onChangeText={value => handleDescriptionTextInput(value)}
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
              {renderTopicsListArr.map(item => (
                <View style={styles.subtopicItem}>
                  <SubtopicTag
                    key={item.id}
                    item={item}
                    subtopicName={item.name}
                    isChecked={item.isChecked}
                    handleParentFn={handleTopicTagFn}
                  />
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity
            onPress={() => props.navigation.navigate(ScreenNames.HomeScreen)}>
            <View style={styles.letsGetStartedContainer}>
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
    marginTop: wp('2.134%'),
  },
  welcomeContainer: {
    marginLeft: wp('6.4%'),
    marginTop: wp('4.267%'),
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
    lineHeight: wp('6.94%'),
  },
  bioContainer: {
    marginTop: wp('6.4%'),
  },
  descriptionContainer: {
    marginTop: wp('6.4%'),
    borderRadius: wp('1.334%'),
  },
  wordsLimit: {
    fontSize: wp('3.2%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
  headlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  descriptionTextInputInnerView: {
    marginTop: wp('2.1334%'),
    width: wp('87.2%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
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
    marginTop: wp('4.267%'),
  },
  nameText: {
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
    color: Colors.blackShadeFontColor,
    width: '90%',
  },
  subtopicsView: {
    marginTop: wp('4.2667%'),
    justifyContent: 'flex-start',
    marginRight: wp('6.4%'),
    flexDirection: 'row',
    flexWrap: 'wrap',
    lineHeight: wp('45%'),
  },
  subtopicItem: {
    marginBottom: wp('2%'),
  },
  passwordContainer: {
    marginTop: wp('4.267%'),
  },
  emailContainer: {
    marginTop: wp('4.267%'),
  },
  letsGetStartedContainer: {
    marginTop: wp('6.4%'),
    backgroundColor: Colors.navyBluethemeColor,
    height: wp('16%'),
    borderRadius: wp('1.334%'),
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: wp('20%'),
  },
  loginText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.267%'),
    color: Colors.whiteBackgroundColor,
  },
  contentText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    color: Colors.blackShadeFontColor,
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
});
