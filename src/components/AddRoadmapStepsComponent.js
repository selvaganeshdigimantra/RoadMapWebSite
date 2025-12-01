import React, {useState, useRef, useCallback} from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  TouchableOpacity,
} from '../utils/webComponents';
import {useNavigate} from 'react-router-dom';
import {wp} from '../utils/responsive';
import {useSelector, useDispatch} from 'react-redux';
import Colors from '../utils/Colors';
import Search from './SearchComponent';
import ArrowIcon from '../../assets/Icons/ArrowIcon.svg';
import {durationModalVisibleAction} from '../Redux/Actions/AddRoadmapStepsScreen-Actions';
import CrossIconLighter from '../../assets/Icons/CrossLighterIcon.svg';
import {
  roadmapStepsDataLiveUpdaterFunction,
  deleteRoadmapSteps,
} from '../utils/AddRoadmapStepsDataUtils';
import CrossIcon from '../../assets/Icons/CrossIcon.svg';
import MarkdownToolbar from './MarkdownToolbar';
import ScreenNames from '../../Constant/ScreenNames';
import './AddRoadmapSteps.css';

function AddRoadmapSteps(props) {
  const navigate = useNavigate();
  const [stepTitle, setStepTitle] = useState(props.stepTitle);
  const [stepDurationNumber, setStepDurationNumber] = useState(
    props.stepDurationNumber,
  );
  const [changeStepDescription, setStepDescription] = useState(
    props.stepDescription,
  );
  const [descriptionCharLength, setDescriptionCharLength] = useState(
    props.stepDescription ? props.stepDescription.length : 0,
  );
  const [descriptionSelection, setDescriptionSelection] = useState({start: 0, end: 0});
  const stepDescriptionInputRef = useRef(null);

  const titlePlaceholderForStep = `Start typing title for step ${props.stepNo}`;
  const descriptionPlaceholderForStep = `Start typing description for step ${props.stepNo}`;
  const dispatch = useDispatch();
  const roadmapStepsDataArray = useSelector(
    state => state.addRoadmapStepsDataReducer.roadmapStepsData,
  );

  const currentStepData =
    roadmapStepsDataArray && roadmapStepsDataArray[props.stepNo]
      ? roadmapStepsDataArray[props.stepNo]
      : null;

  const selectedExistingRoadmap =
    currentStepData?.existingRoadmap || props.existingRoadmap || null;

  const handleDurationDyaMonthOnPress = () => {
    const durationModalData = {
      stepNumber: props.stepNo,
      isVisible: true,
    };
    dispatch(durationModalVisibleAction(durationModalData));
  };

  const handleClearExistingRoadmap = () => {
    roadmapStepsDataLiveUpdaterFunction(
      props.stepNo,
      'existingRoadmap',
      null,
      roadmapStepsDataArray,
      dispatch,
    );
  };

  const handleDurationCounter = (counterType, roadmapStepsDataArrayProp) => {
    if (
      counterType === 'UpCounter' &&
      (stepDurationNumber === null || stepDurationNumber >= 0)
    ) {
      setStepDurationNumber(
        stepDurationNumber === null ? 1 : stepDurationNumber + 1,
      );
      roadmapStepsDataLiveUpdaterFunction(
        props.stepNo,
        'stepDurationNumber',
        stepDurationNumber === null ? 1 : stepDurationNumber + 1,
        roadmapStepsDataArrayProp,
        dispatch,
      );
    } else if (
      counterType === 'DownCounter' &&
      (stepDurationNumber === null || stepDurationNumber > 1)
    ) {
      setStepDurationNumber(
        stepDurationNumber === null ? null : stepDurationNumber - 1,
      );
      roadmapStepsDataLiveUpdaterFunction(
        props.stepNo,
        'stepDurationNumber',
        stepDurationNumber === null ? null : stepDurationNumber - 1,
        roadmapStepsDataArrayProp,
        dispatch,
      );
    }
  };

  const handleStepDelete = (
    stepNoProp,
    roadmapStepDataArrayProp,
    dispatchProp,
  ) => {
    deleteRoadmapSteps(stepNoProp, roadmapStepDataArrayProp, dispatchProp);
  };

  const onChangeDescriptionHandler = (
    newDescriptionText,
    roadmapStepsDataArrayProp,
  ) => {
    const descriptionLength = newDescriptionText.length;
    roadmapStepsDataLiveUpdaterFunction(
      props.stepNo,
      'stepDescription',
      newDescriptionText,
      roadmapStepsDataArrayProp,
      dispatch,
    );
    setDescriptionCharLength(descriptionLength);
    setStepDescription(newDescriptionText);
  };

  const insertMarkdownAtCursor = useCallback((markdownSyntax, wrapText = false) => {
    const currentText = changeStepDescription || '';
    const {start, end} = descriptionSelection;
    
    let newText = '';
    let newCursorPosition = start;
    
    if (wrapText && start !== end) {
      const selectedText = currentText.substring(start, end);
      const beforeText = currentText.substring(0, start);
      const afterText = currentText.substring(end);
      
      if (markdownSyntax === '**') {
        newText = beforeText + `**${selectedText}**` + afterText;
        newCursorPosition = start + selectedText.length + 4;
      } else if (markdownSyntax === '*') {
        newText = beforeText + `*${selectedText}*` + afterText;
        newCursorPosition = start + selectedText.length + 2;
      }
    } else {
      const beforeText = currentText.substring(0, start);
      const afterText = currentText.substring(start);
      
      if (markdownSyntax === '**bold text**') {
        newText = beforeText + '**bold text**' + afterText;
        newCursorPosition = start + 4;
      } else if (markdownSyntax === '*italic text*') {
        newText = beforeText + '*italic text*' + afterText;
        newCursorPosition = start + 1;
      } else if (markdownSyntax === '[link text](https://example.com)') {
        newText = beforeText + '[link text](https://example.com)' + afterText;
        newCursorPosition = start + 10;
      }
    }
    
    onChangeDescriptionHandler(newText, roadmapStepsDataArray);
    
    setTimeout(() => {
      if (stepDescriptionInputRef.current) {
        stepDescriptionInputRef.current.focus();
        stepDescriptionInputRef.current.setSelectionRange(newCursorPosition, newCursorPosition);
        setDescriptionSelection({start: newCursorPosition, end: newCursorPosition});
      }
    }, 100);
  }, [changeStepDescription, descriptionSelection, onChangeDescriptionHandler, roadmapStepsDataArray]);

  const handleBoldPress = useCallback(() => {
    const {start, end} = descriptionSelection;
    if (start !== end) {
      insertMarkdownAtCursor('**', true);
    } else {
      insertMarkdownAtCursor('**bold text**', false);
    }
  }, [insertMarkdownAtCursor, descriptionSelection]);

  const handleItalicPress = useCallback(() => {
    const {start, end} = descriptionSelection;
    if (start !== end) {
      insertMarkdownAtCursor('*', true);
    } else {
      insertMarkdownAtCursor('*italic text*', false);
    }
  }, [insertMarkdownAtCursor, descriptionSelection]);

  const handleLinkPress = useCallback(() => {
    insertMarkdownAtCursor('[link text](https://example.com)', false);
  }, [insertMarkdownAtCursor]);

  const onChangeDurationNumberHandler = (
    newDurationNumber,
    roadmapStepsDataArrayProp,
  ) => {
    setStepDurationNumber(Number(newDurationNumber));
    roadmapStepsDataLiveUpdaterFunction(
      props.stepNo,
      'stepDurationNumber',
      newDurationNumber,
      roadmapStepsDataArrayProp,
      dispatch,
    );
  };

  const onChangeStepTitleHandler = (
    newStepTitle,
    roadmapStepsDataArrayProp,
  ) => {
    setStepTitle(newStepTitle);
    roadmapStepsDataLiveUpdaterFunction(
      props.stepNo,
      'stepTitle',
      newStepTitle,
      roadmapStepsDataArrayProp,
      dispatch,
    );
  };

  return (
    <SafeAreaView>
      <View style={styles.stepContainer}>
        <View style={styles.stepHeaderContainer}>
          <View>
            <Text style={styles.stepText}>Step {props.stepNo}</Text>
          </View>
          {props.stepNo > 1 ? (
            <TouchableOpacity
              onPress={() =>
                handleStepDelete(props.stepNo, roadmapStepsDataArray, dispatch)
              }>
              <View style={styles.crossIcon}>
                <CrossIconLighter width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          ) : (
            <View />
          )}
        </View>

        {selectedExistingRoadmap ? (
          <View style={styles.existingRoadmapLinkContainer}>
            <View style={styles.textContainer}>
              <Text style={styles.existingRoadmapLinkConatinerText}>
                {selectedExistingRoadmap?.name ||
                  selectedExistingRoadmap?.heading ||
                  'Selected roadmap'}
              </Text>
            </View>
            <View style={styles.rightArrowIcon}>
              <TouchableOpacity
                onPress={handleClearExistingRoadmap}>
                <CrossIcon width={'100%'} height={'100%'} />
              </TouchableOpacity>
            </View>
          </View>
        ) : (
          <TouchableOpacity
            onPress={() =>
              navigate(`/${ScreenNames.SearchScreen}`, {
                state: {
                  mode: 'selectRoadmap',
                  stepNo: props.stepNo,
                },
              })
            }>
            <Search
              marginLeft={0}
              marginRight={0}
              marginTop={6.4}
              placeholder={'Search for existing roadmaps'}
              disableOnFocusNavigation
              editable={false}
            />
          </TouchableOpacity>
        )}

        <View style={styles.blockContainer}>
          <Text style={styles.headlineText}>Title</Text>
          <View style={styles.titleTextInputInnerView}>
            <TextInput
              type="text"
              style={styles.titleTextInput}
              placeholder={titlePlaceholderForStep}
              value={stepTitle}
              onChange={(e) =>
                onChangeStepTitleHandler(e.target.value, roadmapStepsDataArray)
              }
            />
          </View>
        </View>
        <View style={styles.blockContainer}>
          <Text style={styles.headlineText}>Duration</Text>
          <View style={styles.durationConatiner}>
            <TouchableOpacity
              onPress={handleDurationDyaMonthOnPress}>
              <View style={styles.durationDayMonth}>
                <View style={styles.durationDayMonthTextView}>
                  <Text
                    style={[
                      styles.durationDayMonthText,
                      props.stepDuration === ''
                        ? {color: Colors.greyShadeFontColor}
                        : {color: Colors.blackShadeFontColor},
                    ]}>
                    {props.stepDuration === ''
                      ? 'Select(days,months)'
                      : props.stepDuration}
                  </Text>
                </View>

                <View style={styles.arrowIcon}>
                  <ArrowIcon width={'100%'} height={'100%'} />
                </View>
              </View>
            </TouchableOpacity>

            <View style={styles.durationNumber}>
              <View style={styles.durationNumberOuterTextInput}>
                <TextInput
                  type="number"
                  style={styles.durationNumberTextInput}
                  placeholder="00"
                  maxLength={4}
                  value={
                    stepDurationNumber === null || stepDurationNumber === 0
                      ? ''
                      : `${stepDurationNumber}`
                  }
                  onChange={(e) =>
                    onChangeDurationNumberHandler(e.target.value, roadmapStepsDataArray)
                  }
                />
              </View>
              <View style={styles.durationUpDownArrowContainer}>
                <TouchableOpacity
                  onPress={() =>
                    handleDurationCounter('UpCounter', roadmapStepsDataArray)
                  }>
                  <View style={styles.arrowIconUpCounter}>
                    <ArrowIcon width={'100%'} height={'100%'} />
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() =>
                    handleDurationCounter('DownCounter', roadmapStepsDataArray)
                  }>
                  <View style={styles.arrowIconDownCounter}>
                    <ArrowIcon width={'100%'} height={'100%'} />
                  </View>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineText}>Description</Text>
            <Text style={styles.wordsLimit}>
              {descriptionCharLength}/2000 words
            </Text>
          </View>
          <View style={styles.descriptionTextInputInnerView}>
            <MarkdownToolbar
              onBold={handleBoldPress}
              onItalic={handleItalicPress}
              onLink={handleLinkPress}
            />
            <textarea
              ref={stepDescriptionInputRef}
              style={styles.discriptionTextInput}
              placeholder={`${descriptionPlaceholderForStep}. Use markdown: **bold**, *italic*, [link](url)`}
              value={changeStepDescription}
              onChange={(e) =>
                onChangeDescriptionHandler(e.target.value, roadmapStepsDataArray)
              }
              onSelect={(e) => {
                const start = e.target.selectionStart;
                const end = e.target.selectionEnd;
                setDescriptionSelection({start, end});
              }}
              maxLength={2000}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default AddRoadmapSteps;

const styles = {
  stepContainer: {
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    marginTop: wp('6.667%'),
  },
  stepText: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  blockContainer: {
    marginTop: wp('6.4'),
  },
  headlineText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.2%'),
    fontWeight: '600',
    lineHeight: wp('3.2%'),
    letterSpacing: -0.24,
    color: Colors.blackShadeFontColor,
  },
  titleTextInputInnerView: {
    marginTop: wp('2.1334%'),
    width: wp('87.2%'),
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    display: 'flex',
    justifyContent: 'center',
    borderRadius: wp('1.334%'),
  },
  titleTextInput: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    marginLeft: wp('4.8%'),
    marginRight: wp('4.8%'),
    border: 'none',
    outline: 'none',
    background: 'transparent',
  },
  durationConatiner: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  durationDayMonth: {
    marginTop: wp('2.1334%'),
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    width: wp('62.4%'),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingLeft: wp('4.8%'),
    paddingRight: wp('4.8%'),
  },
  arrowIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  durationDayMonthTextView: {
    width: wp('44.266%'),
  },
  durationDayMonthText: {
    color: Colors.greyShadeFontColor,
    fontSize: wp('4.26666%'),
    fontFamily: 'BeVietnamProRegular',
  },
  durationNumber: {
    marginTop: wp('2.1334%'),
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    width: wp('22.6667%'),
    display: 'flex',
    flexDirection: 'row',
  },
  durationNumberTextInput: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    width: wp('8%'),
    paddingLeft: wp('1.5%'),
    border: 'none',
    outline: 'none',
    background: 'transparent',
  },
  durationNumberOuterTextInput: {
    width: wp('13.0666%'),
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  durationUpDownArrowContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: wp('9.6%'),
  },
  arrowIconDownCounter: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  arrowIconUpCounter: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    transform: 'rotate(180deg)',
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
    overflow: 'hidden',
  },
  discriptionTextInput: {
    minHeight: wp('65.0667%'),
    margin: wp('4.8%'),
    marginTop: wp('2%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    border: 'none',
    outline: 'none',
    background: 'transparent',
    resize: 'vertical',
    width: 'calc(100% - ' + wp('9.6%') + ')',
  },
  crossIcon: {
    width: wp('6%'),
    height: wp('6%'),
  },
  stepHeaderContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  existingRoadmapLinkContainer: {
    backgroundColor: Colors.lightBlueButtonColor,
    width: '100%',
    marginTop: wp('3.2%'),
    borderRadius: wp('1.334%'),
    paddingLeft: wp('3.2%'),
    paddingTop: wp('3.2%'),
    paddingBottom: wp('3.2%'),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    width: '85%',
  },
  existingRoadmapLinkConatinerText: {
    fontFamily: 'BeVietnamProMedium',
    color: Colors.blackShadeFontColor,
    fontSize: wp('3.2%'),
  },
  rightArrowIcon: {
    width: wp('4.267%'),
    height: wp('4.267%'),
    marginLeft: wp('3%'),
  },
};
