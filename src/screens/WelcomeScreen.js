import React, {useEffect, useState, useCallback} from 'react';
import {useDispatch} from 'react-redux';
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
import {userWelcomed} from '../Redux/Actions/AppJS-Actions';
import MainLogoHeader from '../components/Headers/MainLogoHeader';
import HorizontalThickRoad from '../../assets/Icons/NoGapHorizontalLineRoad.svg';
import Colors from '../utils/Colors';
import SubtopicTag from '../components/Tags/SubtopicTag';
import Loader from '../components/Loader';
import ScreenNames from '../../Constant/ScreenNames';

import {
  useGetTopics,
  useGetUserProfile,
  useUpdateUserProfile,
} from '../../apis/apis';
import {currentUser} from '../utils/AuthListener';

function WelcomeScreen(props) {
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [loader, setLoading] = useState(false);
  const [descriptionText, setDescriptionText] = useState('');
  const [renderTopicsListArr, setRenderTopicsListArr] = useState([]);
  const userId = currentUser().uid;
  const dispatch = useDispatch();

  //TODO API loader is yet to implement
  const queryGetTopics = useGetTopics();
  const queryGetUserDetails = useGetUserProfile(userId);
  const updateProfileMutation = useUpdateUserProfile(userId);
  const topicsData = queryGetTopics.data;
  const userData = queryGetUserDetails.data;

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

  useEffect(() => {
    if (userData) {
      if (userData.is_new_user) {
        dispatch(userWelcomed());
        // Navigation will be handled automatically by RootStackScreen re-rendering
        // when shouldWelcome state changes to false
      }
      setFullName(userData?.full_name);
    }
  }, [userData, dispatch]);

  const maxCharLimitForDescription = 2000;

  const handleDescriptionTextInput = descriptionText => {
    const lengthOfDescription = descriptionText.length;
    if (lengthOfDescription <= maxCharLimitForDescription) {
      setDescriptionText(descriptionText);
    }
  };

  const handleTopicTagFn = useCallback(
    (item, isChecked) => {
      const updatedTopics = renderTopicsListArr.map(topic => {
        if (topic.id === item.id) {
          return {...topic, isChecked};
        }
        return topic;
      });
      setRenderTopicsListArr(updatedTopics);
    },
    [renderTopicsListArr],
  );

  const handleGetStarted = useCallback(async () => {
    const [firstName, lastName] = fullName.split(' ');
    const selectedInterests = renderTopicsListArr
      .filter(topic => topic.isChecked)
      .map(topic => parseInt(topic.id));

    const updateData = {
      first_name: firstName || '',
      last_name: lastName || '',
      headline: bio,
      description: descriptionText,
      user_interests: selectedInterests,
      user_experiences: [],
      user_educations: [],
    };

    await updateProfileMutation.mutateAsync({
      userId,
      data: updateData,
    });

    dispatch(userWelcomed());
    // Navigation will be handled automatically by RootStackScreen re-rendering
    // when shouldWelcome state changes to false
  }, [
    fullName,
    renderTopicsListArr,
    bio,
    descriptionText,
    updateProfileMutation,
    userId,
    dispatch,
  ]);

  if (queryGetTopics.isLoading || queryGetUserDetails.isLoading) {
    return <Loader />;
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <MainLogoHeader backArrowVisible screenName={'Signup'} />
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
        <View style={styles.welcomeFormContainer}>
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
                {descriptionText.length}/{maxCharLimitForDescription} words
              </Text>
            </View>

            <View style={styles.descriptionTextInputInnerView}>
              <TextInput
                style={styles.discriptionTextInput}
                selectionColor={Colors.greyShadeFontColor}
                placeholder="Start typing here"
                placeholderTextColor={Colors.greyShadeFontColor}
                multiline
                onChangeText={value => handleDescriptionTextInput(value)}
                value={descriptionText}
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
                <View style={styles.subtopicItem} key={item.id}>
                  <SubtopicTag
                    item={item}
                    subtopicName={item.name}
                    isChecked={item.isChecked}
                    handleParentFn={handleTopicTagFn}
                  />
                </View>
              ))}
            </View>
          </View>

          <TouchableOpacity onPress={handleGetStarted}>
            <View style={styles.letsGetStartedContainer}>
              <Text style={styles.loginText}>Let's get Started!</Text>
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
  welcomeFormContainer: {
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
