import React, {useEffect, useState, useCallback} from 'react';
import {useDispatch} from 'react-redux';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from '../utils/webComponents';
import {wp} from '../utils/responsive';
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
import './WelcomeScreen.css';

function WelcomeScreen() {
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
        // Navigation will be handled automatically by AppRouter re-rendering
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
    // Navigation will be handled automatically by AppRouter re-rendering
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
      <ScrollView>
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
                  placeholder={'Ex: John Doe'}
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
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
                  placeholder={'Ex: Product Manager @ Google'}
                  value={bio}
                  onChange={(e) => {
                    setBio(e.target.value);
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
              <textarea
                style={styles.discriptionTextInput}
                placeholder="Start typing here"
                onChange={(e) => handleDescriptionTextInput(e.target.value)}
                value={descriptionText}
                maxLength={maxCharLimitForDescription}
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

const styles = {
  container: {
    display: 'flex',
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
    display: 'flex',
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
    minHeight: wp('65.0667%'),
    margin: wp('4.8%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    resize: 'vertical',
    width: 'calc(100% - ' + wp('9.6%') + ')',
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
    display: 'flex',
    justifyContent: 'center',
    marginTop: wp('2.1334%'),
  },
  textInputInnerView: {
    height: wp('14.934%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textInput: {
    marginLeft: wp('4.8%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    width: '90%',
    border: 'none',
    outline: 'none',
    background: 'transparent',
  },
  subtopicsView: {
    marginTop: wp('4.2667%'),
    display: 'flex',
    justifyContent: 'flex-start',
    marginRight: wp('6.4%'),
    flexDirection: 'row',
    flexWrap: 'wrap',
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
    display: 'flex',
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
    display: 'flex',
    alignItems: 'center',
    marginTop: wp('8.534%'),
  },
};
