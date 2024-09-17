import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TextInput, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { useSelector, useDispatch } from 'react-redux';
import Colors from '../utils/Colors';
import Search from './SearchComponent';
import ArrowIcon from '../../assets/Icons/ArrowIcon.svg';
import { durationModalVisibleAction } from '../Redux/Actions/AddRoadmapStepsScreen-Actions';
import CrossIconLighter from '../../assets/Icons/CrossLighterIcon.svg';
import { roadmapStepsDataLiveUpdaterFunction, 
  deleteRoadmapSteps } from '../utils/AddRoadmapStepsDataUtils';
import CrossIcon from '../../assets/Icons/CrossIcon.svg';

function AddRoadmapSteps(props) {
  const [stepTitle, setStepTitle] = useState(props.stepTitle);
  const [stepDurationNumber, setStepDurationNumber] = 
    useState(props.stepDurationNumber);
  const [changeStepDescription, setStepDescription] = useState(props.stepDescription);
  const [descriptionCharLength, setDescriptionCharLength] = 
    useState(props.stepDescription ? props.stepDescription.length : 0);
  
  const [hideSearchBar, setHideSearchBar] = useState(false);

  const titlePlaceholderForStep = `Start typing title for step ${props.stepNo}`;
  const descriptionPlaceholderForStep = `Start typing description for step ${props.stepNo}`;
  const dispatch = useDispatch();
  const roadmapStepsDataArray = 
    useSelector(state => state.addRoadmapStepsDataReducer.roadmapStepsData);

  const handleDurationDyaMonthOnPress = () => {
    const durationModalData = {
      stepNumber: props.stepNo,
      isVisible: true
    };
    dispatch(durationModalVisibleAction(durationModalData));
  };


  const handleHideSearchBar = (boolean, roadmapStepsDataArrayProp) => {
    setHideSearchBar(boolean);

    if (boolean === true) {
      const existingRoadmapData = { name: 'Coding Block Course - Algos & Blockchains ++' };
      roadmapStepsDataLiveUpdaterFunction(props.stepNo,
      'existingRoadmap', existingRoadmapData, roadmapStepsDataArrayProp, dispatch);
    } else {
      const existingRoadmapData = null;
      roadmapStepsDataLiveUpdaterFunction(props.stepNo,
      'existingRoadmap', existingRoadmapData, roadmapStepsDataArrayProp, dispatch);
    }
  };

  const handleDurationCounter = (counterType, roadmapStepsDataArrayProp) => {
      if (counterType === 'UpCounter' && 
        (stepDurationNumber === null || stepDurationNumber >= 0)) {
          setStepDurationNumber((stepDurationNumber === null) ? 1 
          : (stepDurationNumber + 1));
          roadmapStepsDataLiveUpdaterFunction(props.stepNo,
            'stepDurationNumber', ((stepDurationNumber === null) ? 1 
            : (stepDurationNumber + 1)), roadmapStepsDataArrayProp, dispatch);
      } else if (counterType === 'DownCounter' 
        && (stepDurationNumber === null || stepDurationNumber > 1)) {
        setStepDurationNumber((stepDurationNumber === null) ? null 
        : (stepDurationNumber - 1));
        roadmapStepsDataLiveUpdaterFunction(props.stepNo, 
          'stepDurationNumber', ((stepDurationNumber === null) ? null 
          : (stepDurationNumber - 1)), roadmapStepsDataArrayProp, dispatch);
      }
  };

  const handleStepDelete 
    = (stepNoProp, roadmapStepDataArrayProp, dispatchProp) => {
      deleteRoadmapSteps(stepNoProp, roadmapStepDataArrayProp, dispatchProp);
    };

  const onChangeDescriptionHandler = (newDescriptionText, roadmapStepsDataArrayProp) => {
    const descriptionLength = newDescriptionText.length;
    roadmapStepsDataLiveUpdaterFunction(props.stepNo, 
      'stepDescription', newDescriptionText, roadmapStepsDataArrayProp, dispatch);
    setDescriptionCharLength(descriptionLength);
    setStepDescription(newDescriptionText);
  };

  const onChangeDurationNumberHandler = (newDurationNumber, roadmapStepsDataArrayProp) => {
    setStepDurationNumber(Number(newDurationNumber)); 
    roadmapStepsDataLiveUpdaterFunction(props.stepNo, 
      'stepDurationNumber', newDurationNumber, roadmapStepsDataArrayProp, dispatch);
  };

  const onChangeStepTitleHandler = (newStepTitle, roadmapStepsDataArrayProp) => {
    setStepTitle(newStepTitle);
    roadmapStepsDataLiveUpdaterFunction(props.stepNo, 
      'stepTitle', newStepTitle, roadmapStepsDataArrayProp, dispatch);
  };

  return (
    <SafeAreaView>
      <View style={styles.stepContainer}>
        <View style={styles.stepHeaderContainer}>
          <View>
            <Text style={styles.stepText}>
          Step {props.stepNo}
            </Text>
          </View>
          { props.stepNo > 1 ?
            <TouchableOpacity 
              onPress={() => handleStepDelete(props.stepNo, roadmapStepsDataArray, dispatch)}
            >
              <View style={styles.crossIcon}>
                <CrossIconLighter
              width={'100%'}
              height={'100%'}
                />
              </View>
            </TouchableOpacity>
          : <View />

        }
        </View>

        { hideSearchBar ? 
          <View 
            style={styles.existingRoadmapLinkContainer}
          >
            <View style={styles.textContainer}>
              <Text style={styles.existingRoadmapLinkConatinerText}>
              Coding Block Course - Algos & Blockchains ++
          </Text>
            </View>
            <View 
              style={styles.rightArrowIcon}  
            >
              <TouchableOpacity onPress={() => handleHideSearchBar(false, roadmapStepsDataArray)}>
                <CrossIcon 
                width={'100%'}
                height={'100%'}
                />
              </TouchableOpacity>
            </View>
          </View>
        :
          <TouchableOpacity onPress={() => handleHideSearchBar(true, roadmapStepsDataArray)}>
            <Search 
              marginLeft={0} 
              marginRight={0} 
              marginTop={6.4}
              placeholder={'Search for existing roadmaps'}
            />
          </TouchableOpacity>
    
    }

        <View style={styles.blockContainer}>
          <Text style={styles.headlineText}>
            Title
          </Text>
          <View style={styles.titleTextInputInnerView}>
            <TextInput 
              style={styles.titleTextInput} 
              selectionColor={Colors.greyShadeFontColor} 
              placeholder={titlePlaceholderForStep}
              placeholderTextColor={Colors.greyShadeFontColor}
              value={stepTitle}
              onChangeText={(value) => onChangeStepTitleHandler(value, roadmapStepsDataArray)}
            />
          </View>
        </View>
        <View style={styles.blockContainer}>
          <Text style={styles.headlineText}>
            Duration
        </Text>
          <View style={styles.durationConatiner}>

            <TouchableOpacity onPress={handleDurationDyaMonthOnPress} activeOpacity={1.0}>

              <View style={styles.durationDayMonth}>
                <View style={styles.durationDayMonthTextView}>
                  <Text 
                    style={[styles.durationDayMonthText, (props.stepDuration === '') ? 
                      { color: Colors.greyShadeFontColor } : { color: Colors.blackShadeFontColor }]}
                  > 
                    {(props.stepDuration === '') ? 'Select(days,months)' : props.stepDuration }
                  </Text>
                </View>

                <View style={styles.arrowIcon}>
                  <ArrowIcon
                  width={'100%'}
                  height={'100%'}
                  />
                </View>
              
              
              </View>
            </TouchableOpacity>

            <View style={styles.durationNumber} >
              <View style={styles.durationNumberOuterTextInput}>
                <TextInput
               style={styles.durationNumberTextInput} 
               selectionColor={Colors.greyShadeFontColor} 
               placeholder='00'
               placeholderTextColor={Colors.greyShadeFontColor}
               keyboardType='numeric'
               maxLength={4}
               value={(stepDurationNumber === null || stepDurationNumber === 0) ? null 
                : `${stepDurationNumber}`} 
               onChangeText={(value) => onChangeDurationNumberHandler(value, roadmapStepsDataArray)}
                />
              </View>
              <View style={styles.durationUpDownArrowContainer}>
                
                <TouchableOpacity 
                  onPress={() => handleDurationCounter('UpCounter', roadmapStepsDataArray)} >
                  <View style={styles.arrowIconUpCounter}>
                    <ArrowIcon
                      width={'100%'}
                      height={'100%'}
                    />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity 
                  onPress={() => handleDurationCounter('DownCounter', roadmapStepsDataArray)} >
                  <View style={styles.arrowIconDownCounter}>
                    <ArrowIcon
                      width={'100%'}
                      height={'100%'}
                    />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
            
          </View>

        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineText}>
              Description
            </Text>
            <Text style={styles.wordsLimit}>
              {descriptionCharLength}/2000 words
            </Text>
          </View>
          <View style={styles.descriptionTextInputInnerView}>
            <TextInput 
              style={styles.discriptionTextInput} 
              selectionColor={Colors.greyShadeFontColor} 
              placeholder={descriptionPlaceholderForStep}
              placeholderTextColor={Colors.greyShadeFontColor}
              multiline
              value={changeStepDescription}
              onChangeText={(value) => onChangeDescriptionHandler(value, roadmapStepsDataArray)}
              maxLength={2000}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default AddRoadmapSteps;

const styles = StyleSheet.create({
    stepContainer: {
        marginLeft: wp('6.4%'),
        marginRight: wp('6.4%'),
        marginTop: wp('6.667%')
    },
    stepText: {
        fontSize: wp('4.8%'),
        fontFamily: 'BeVietnamProSemiBold',
        color: Colors.blackShadeFontColor
    },
    blockContainer: {
        marginTop: wp('6.4')
    },
    headlineText: {
        fontFamily: 'BeVietnamProSemiBold',
        fontSize: wp('3.2%'),
        Color: Colors.blackShadeFontColor
    },
    titleTextInputInnerView: {
        marginTop: wp('2.1334%'),
        width: wp('87.2%'),
        height: wp('14.9334%'),
        backgroundColor: Colors.lightGreyBackgroundColor,
        justifyContent: 'center',
        borderRadius: wp('1.334%')
    },
    titleTextInput: {
        fontSize: wp('4.2667%'),
        fontFamily: 'BeVietnamProRegular',
        color: Colors.blackShadeFontColor,
        marginLeft: wp('4.8%'),
        marginRight: wp('4.8%')
    },
    durationConatiner: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    durationDayMonth: {
        marginTop: wp('2.1334%'),
        height: wp('14.9334%'),
        backgroundColor: Colors.lightGreyBackgroundColor,
        borderRadius: wp('1.334%'),
        width: wp('62.4%'),
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingLeft: wp('4.8%'),
        paddingRight: wp('4.8%')
    },
    arrowIcon: {
      width: wp('6.4%'),
      height: wp('6.4%')
    },
    durationDayMonthTextView: {
      width: wp('44.266%')
    },
    durationDayMonthText: {
      color: Colors.greyShadeFontColor,
      fontSize: wp('4.26666%'),
      fontFamily: 'BeVietnamProRegular'
    },
    durationNumber: {
      marginTop: wp('2.1334%'),
      height: wp('14.9334%'),
      backgroundColor: Colors.lightGreyBackgroundColor,
      borderRadius: wp('1.334%'),
      width: wp('22.6667%'),
      flexDirection: 'row'
      
    },
    durationNumberTextInput: {
      fontSize: wp('4.2667%'),
      fontFamily: 'BeVietnamProRegular',
      color: Colors.blackShadeFontColor,
      width: wp('8%'),
      paddingLeft: wp('1.5%')
    },
    durationNumberOuterTextInput: {
      width: wp('13.0666%'),
      justifyContent: 'center',
      alignItems: 'center'
    },
    durationUpDownArrowContainer: {
      justifyContent: 'center',
      alignItems: 'center',
      width: wp('9.6%')
    },
    arrowIconDownCounter: {
      width: wp('6.4%'),
      height: wp('6.4%'),
    },
    arrowIconUpCounter: {
      width: wp('6.4%'),
      height: wp('6.4%'),
      transform: [{ rotate: '180deg' }]
    },
    descriptionContainer: {
      marginTop: wp('6.4%'),
      borderRadius: wp('1.334%')
    },
    wordsLimit: {
      fontSize: wp('3.2%'),
      fontFamily: 'BeVietnamProRegular',
      color: Colors.greyShadeFontColor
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
    crossIcon: {
      width: wp('6%'),
      height: wp('6%')
    },
    stepHeaderContainer: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-end'
    },
    deleteStepText: {
      margin: wp('1.06666%'),
      fontFamily: 'BeVietnamProSemiBold',
      fontSize: wp('3.2%'),
      Color: Colors.blackShadeFontColor,
      marginLeft: wp('1.8%'),
      marginRight: wp('1.8%')
    },

    existingRoadmapLinkContainer: {
      backgroundColor: Colors.lightBlueButtonColor,
      width: '100%',
      marginTop: wp('3.2%'),
      borderRadius: wp('1.334%'),
      paddingLeft: wp('3.2%'),
      paddingTop: wp('3.2%'),
      paddingBottom: wp('3.2%'),
      flexDirection: 'row',
      alignItems: 'center',
    },
    textContainer: {
      width: '85%' 
    },
    existingRoadmapLinkConatinerText: {
      fontFamily: 'BeVietnamProMedium',
      color: Colors.blackShadeFontColor,
      fontSize: wp('3.2%')
    },
    rightArrowIcon: {
      width: wp('4.267%'),
      height: wp('4.267%'),
      marginLeft: wp('3%')
    },


});

