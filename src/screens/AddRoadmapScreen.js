import React, {useState, useEffect, useCallback, useRef} from 'react';
import {useNavigate, useLocation} from 'react-router-dom';
import {
  View,
  Text,
  SafeAreaView,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from '../utils/webComponents';
import {useSelector, useDispatch} from 'react-redux';
import {wp} from '../utils/responsive';
import Colors from '../utils/Colors';
import AddRoadmapHeader from '../components/Headers/AddRoadmapHeader';
import AddRoadmapSteps from '../components/AddRoadmapStepsComponent';
import DurationModal from '../components/Modals/DurationModal';
import CategoryModal from '../components/Modals/category-modal';
import {
  roadmapStepsComponentArrayAction,
  roadmapStepsDataAction,
  addRoadmapLastStepAction,
} from '../Redux/Actions/AddRoadmapScreen-Actions';
import {roadmapStepsDataLiveUpdaterFunction} from '../utils/AddRoadmapStepsDataUtils';
import {useGetUserProfile} from '../../apis/apis';
import {currentUser} from '../utils/AuthListener';
import MarkdownToolbar from '../components/MarkdownToolbar';
import ScreenNames from '../../Constant/ScreenNames';
import './AddRoadmapScreen.css';

function AddRoadmapScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [descriptionCharLength, setDescriptionCharLength] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubtopic, setSelectedSubtopic] = useState(null);
  const addRoadmapStepsArray = useSelector(
    state => state.addRoadmapStepsDataReducer.roadmapStepsComponentArray,
  );
  const roadmapStepsDataArray = useSelector(
    state => state.addRoadmapStepsDataReducer.roadmapStepsData,
  );
  const lastStepNoFromReducer = useSelector(
    state => state.addRoadmapLastStepReducer.finalStep,
  );
  const maxDescriptionChars = 2000;
  const dispatch = useDispatch();
  const [isCategoryModalVisible, setCategoryModalVisible] = useState(false);
  const descriptionInputRef = useRef(null);
  const [descriptionSelection, setDescriptionSelection] = useState({start: 0, end: 0});
  const userId = currentUser()?.uid;
  const queryGetUserDetails = useGetUserProfile(userId);
  const user = queryGetUserDetails.data;

  // Get route params from location state
  useEffect(() => {
    if (location.state) {
      if (location.state.selectedCategory) {
        setSelectedCategory(location.state.selectedCategory);
      }
      if (location.state.selectedSubtopic) {
        setSelectedSubtopic(location.state.selectedSubtopic);
      }
      if (location.state.selectedRoadmap && location.state.stepNo) {
        const roadmap = location.state.selectedRoadmap;
        const stepNo = location.state.stepNo;
        const stepIndex = stepNo;
        if (roadmapStepsDataArray && roadmapStepsDataArray[stepIndex]) {
          roadmapStepsDataLiveUpdaterFunction(
            stepNo,
            'existingRoadmap',
            {
              id: roadmap.id,
              name: roadmap.heading || roadmap.title,
              data: roadmap,
            },
            roadmapStepsDataArray,
            dispatch,
          );
        }
      }
    }
  }, [location.state, roadmapStepsDataArray, dispatch]);

  const handleTitleTextInput = (titleText, roadmapStepDataArrayProp) => {
    const stepNo = 0;
    const keyToBeUpdated = 'roadmapTitle';
    const valueOfKeyToBeUpdated = titleText;
    roadmapStepsDataLiveUpdaterFunction(
      stepNo,
      keyToBeUpdated,
      valueOfKeyToBeUpdated,
      roadmapStepDataArrayProp,
      dispatch,
    );
  };

  const handleDescriptionTextInput = (
    descriptionText,
    roadmapStepDataArrayProp,
  ) => {
    const stepNo = 0;
    const keyToBeUpdated = 'roadmapDescription';
    const valueOfKeyToBeUpdated = descriptionText;
    const lengthOfDescription = descriptionText.length;
    setDescriptionCharLength(lengthOfDescription);
    roadmapStepsDataLiveUpdaterFunction(
      stepNo,
      keyToBeUpdated,
      valueOfKeyToBeUpdated,
      roadmapStepDataArrayProp,
      dispatch,
    );
  };

  const insertMarkdownAtCursor = useCallback((markdownSyntax, wrapText = false) => {
    const roadmapData = roadmapStepsDataArray[0];
    const currentText = roadmapData?.roadmapDescription || '';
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
    
    handleDescriptionTextInput(newText, roadmapStepsDataArray);
    
    setTimeout(() => {
      if (descriptionInputRef.current) {
        descriptionInputRef.current.focus();
        descriptionInputRef.current.setSelectionRange(newCursorPosition, newCursorPosition);
        setDescriptionSelection({start: newCursorPosition, end: newCursorPosition});
      }
    }, 100);
  }, [roadmapStepsDataArray, descriptionSelection]);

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

  const handleAddAnotherStep = (
    addRoadmapStepsArrayProp,
    roadmapStepsDataArrayProp,
    lastStepNoProp,
  ) => {
    const addRoadmapComponentData = {
      stepNo: lastStepNoProp + 1,
      stepTitle: '',
      existingRoadmap: null,
      stepDuration: '',
      stepDurationNumber: null,
      stepDescription: '',
    };

    const addRoadmapComponentReducerPayload = [
      ...addRoadmapStepsArrayProp,
      <AddRoadmapSteps {...addRoadmapComponentData} />,
    ];
    const roadmapStepDataReducerPayload = [
      ...roadmapStepsDataArrayProp,
      {...addRoadmapComponentData},
    ];

    dispatch(
      roadmapStepsComponentArrayAction(addRoadmapComponentReducerPayload),
    );
    dispatch(roadmapStepsDataAction(roadmapStepDataReducerPayload));
    dispatch(addRoadmapLastStepAction(lastStepNoProp + 1));
  };

  const makeCategoryModalVisible = () => {
    setCategoryModalVisible(true);
  };

  const handleCategoryModalClose = () => {
    setCategoryModalVisible(false);
  };

  const transformToRoadmap = useCallback(() => {
    if (!roadmapStepsDataArray || roadmapStepsDataArray.length === 0)
      return null;

    const {roadmapTitle, roadmapDescription} = roadmapStepsDataArray[0];
    const roadmapSteps = roadmapStepsDataArray.slice(1);

    const durationToSeconds = (num, unit) => {
      switch (unit.toLowerCase()) {
        case 'hour':
          return num * 3600;
        case 'day':
          return num * 86400;
        case 'week':
          return num * 604800;
        case 'month':
          return num * 2592000;
        default:
          return num;
      }
    };

    const steps = roadmapSteps.map((step, idx) => ({
      id: idx + 1,
      heading: step.stepTitle,
      description: step.stepDescription,
      duration: durationToSeconds(step.stepDurationNumber, step.stepDuration),
      linked_roadmap: step.existingRoadmap || null,
    }));

    const totalDuration = steps.reduce((acc, step) => acc + step.duration, 0);

    const roadmap = {
      id: null,
      author: user,
      heading: roadmapTitle,
      description: roadmapDescription,
      created_at: new Date().toISOString(),
      duration_in_seconds: totalDuration,
      number_of_likes: 0,
      number_of_comments: 0,
      is_saved: false,
      can_edit: true,
      steps,
    };

    return roadmap;
  }, [roadmapStepsDataArray, selectedCategory, selectedSubtopic, user]);

  const validateRoadmapData = useCallback(() => {
    const roadmapData = roadmapStepsDataArray[0];
    const roadmapSteps = roadmapStepsDataArray.slice(1);

    let firstError = '';
    const newFieldErrors = {};

    if (!roadmapData?.roadmapTitle?.trim()) {
      newFieldErrors.title = 'Title is required';
      firstError = firstError || 'Please add a title for your roadmap';
    }

    if (!roadmapData?.roadmapDescription?.trim()) {
      newFieldErrors.description = 'Description is required';
      firstError = firstError || 'Please add a description for your roadmap';
    }

    if (!selectedCategory || !selectedSubtopic) {
      newFieldErrors.category = 'Category & subtopic are required';
      firstError = firstError || 'Please select a category and subtopic';
    } else if (typeof selectedSubtopic === 'object' && (!selectedSubtopic.id || selectedSubtopic.id < 0)) {
      newFieldErrors.category = 'Invalid subtopic selected. Please select a valid subtopic.';
      firstError = firstError || 'Invalid subtopic selected. Please select a valid subtopic.';
    }

    if (roadmapSteps.length === 0) {
      firstError = firstError || 'Please add at least one step to your roadmap';
    }

    for (let i = 0; i < roadmapSteps.length; i++) {
      const step = roadmapSteps[i];
      if (!step.stepTitle?.trim()) {
        firstError = firstError || `Please add a title for Step ${step.stepNo}`;
        break;
      }
      if (!step.stepDescription?.trim()) {
        firstError = firstError || `Please add a description for Step ${step.stepNo}`;
        break;
      }
      if (!step.stepDurationNumber || step.stepDurationNumber <= 0) {
        firstError = firstError || `Please set a duration for Step ${step.stepNo}`;
        break;
      }
      if (!step.stepDuration?.trim()) {
        firstError = firstError || `Please select a duration unit for Step ${step.stepNo}`;
        break;
      }
    }

    setFieldErrors(newFieldErrors);
    if (firstError) {
      setToastMessage(firstError);
      setToastVisible(true);
      return false;
    }
    return true;
  }, [roadmapStepsDataArray, selectedCategory, selectedSubtopic]);

  const handleReviewAndPublish = useCallback(() => {
    setSaveAttempted(true);
    if (validateRoadmapData()) {
      navigate(`/${ScreenNames.ViewRoadmapScreen}`, {
        state: {
          showPublishButton: true,
          selectedCategory,
          selectedSubtopic: selectedSubtopic || location.state?.selectedSubtopic,
          roadmap: transformToRoadmap(),
        },
      });
    }
  }, [validateRoadmapData, navigate, selectedCategory, selectedSubtopic, location.state, transformToRoadmap]);

  return (
    <SafeAreaView style={styles.container}>
      <AddRoadmapHeader />
      <ScrollView style={styles.scrollView}>
        <Text style={styles.createNewRoadmap}>Create New Roadmap</Text>

        <View style={styles.titleContainer}>
          <Text style={styles.headlineText}>Title <Text style={{color: Colors.redColor}}>*</Text></Text>

          <View style={styles.titleTextInputInnerView}>
            <TextInput
              type="text"
              style={styles.titleTextInput}
              placeholder="Ex: How I Landed A Job At Google"
              value={roadmapStepsDataArray[0]?.roadmapTitle || ''}
              onChange={(e) =>
                handleTitleTextInput(e.target.value, roadmapStepsDataArray)
              }
            />
          </View>
          {saveAttempted && fieldErrors.title ? (
            <Text style={styles.errorText}>
              {fieldErrors.title}
            </Text>
          ) : null}
        </View>

        <View style={styles.categoryContainer}>
          <Text style={styles.headlineText}>Category for this roadmap <Text style={{color: Colors.redColor}}>*</Text></Text>
          {selectedCategory && selectedSubtopic ? (
            <View style={styles.selectedCategoryContainer}>
              <Text style={styles.selectedCategoryText}>
                {selectedCategory} | {typeof selectedSubtopic === 'object' ? (selectedSubtopic.name || '') : selectedSubtopic}
              </Text>
              <View>
                <TouchableOpacity onPress={makeCategoryModalVisible}>
                  <Text style={styles.editCategoryText}>Change</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.categoryButton}
              onPress={makeCategoryModalVisible}>
              <Text style={styles.categoryButtonText}>Select category</Text>
            </TouchableOpacity>
          )}
          {saveAttempted && fieldErrors.category ? (
            <Text style={styles.errorText}>
              {fieldErrors.category}
            </Text>
          ) : null}
        </View>

        <View style={styles.descriptionContainer}>
          <View style={styles.headlineContainer}>
            <Text style={styles.headlineText}>Description <Text style={{color: Colors.redColor}}>*</Text></Text>
            <Text style={styles.wordsLimit}>
              {descriptionCharLength}/{maxDescriptionChars} words
            </Text>
          </View>

          <View style={styles.descriptionTextInputInnerView}>
            <MarkdownToolbar
              onBold={handleBoldPress}
              onItalic={handleItalicPress}
              onLink={handleLinkPress}
            />
            <textarea
              ref={descriptionInputRef}
              style={styles.discriptionTextInput}
              placeholder="Start typing your description here. Use markdown: **bold**, *italic*, [link](url)"
              value={roadmapStepsDataArray[0]?.roadmapDescription || ''}
              onChange={(e) =>
                handleDescriptionTextInput(e.target.value, roadmapStepsDataArray)
              }
              onSelect={(e) => {
                const start = e.target.selectionStart;
                const end = e.target.selectionEnd;
                setDescriptionSelection({start, end});
              }}
            />
          </View>
          {saveAttempted && fieldErrors.description ? (
            <Text style={styles.errorText}>
              {fieldErrors.description}
            </Text>
          ) : null}
        </View>

        {addRoadmapStepsArray.map((item, index) => {
          const stepNo = roadmapStepsDataArray[index + 1]?.stepNo || index + 1;
          return (
            <View key={`step-${stepNo}`}>{item}</View>
          );
        })}

        <TouchableOpacity
          onPress={() =>
            handleAddAnotherStep(
              addRoadmapStepsArray,
              roadmapStepsDataArray,
              lastStepNoFromReducer,
            )
          }>
          <View style={styles.addAnotherStepContainer}>
            <Text style={styles.addAnotherStepText}>Add another step</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>

      <TouchableOpacity onPress={handleReviewAndPublish}>
        <View style={styles.reviewAndPublishContainer}>
          <Text style={styles.reviewAndPublishText}>Review And Publish</Text>
        </View>
      </TouchableOpacity>

      {toastVisible && (
        <TouchableOpacity onPress={() => setToastVisible(false)} style={styles.toastOverlay}>
          <View style={styles.toastContainer}>
            <Text style={styles.toastText}>
              {toastMessage}
            </Text>
            <View style={styles.toastCloseArea}>
              <Text style={styles.toastCloseIcon}>×</Text>
            </View>
          </View>
        </TouchableOpacity>
      )}

      <DurationModal />

      {isCategoryModalVisible && (
        <CategoryModal
          visible={isCategoryModalVisible}
          onClose={handleCategoryModalClose}
          makeCategoryModalVisible={makeCategoryModalVisible}
        />
      )}
    </SafeAreaView>
  );
}

export default AddRoadmapScreen;

const styles = {
  createNewRoadmap: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('5.334%'),
    color: Colors.blackShadeFontColor,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
    flexDirection: 'column',
  },
  scrollView: {
    flex: 1,
  },
  toastOverlay: {
    position: 'fixed',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingLeft: wp('6%'),
    paddingRight: wp('6%'),
    zIndex: 999,
  },
  toastContainer: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('3.2%'),
    paddingTop: wp('3.6%'),
    paddingBottom: wp('3.6%'),
    paddingLeft: wp('4.8%'),
    paddingRight: wp('4.8%'),
    boxShadow: '0 4px 8px rgba(0,0,0,0.15)',
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  toastText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.8%'),
    color: Colors.blackShadeFontColor,
    textAlign: 'left',
    flexShrink: 1,
    flexGrow: 1,
  },
  toastCloseArea: {
    marginLeft: wp('3%'),
    alignSelf: 'flex-start',
  },
  toastCloseIcon: {
    fontSize: wp('5.8%'),
    lineHeight: wp('5.8%'),
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
  },
  titleContainer: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    width: wp('87.2%'),
    marginRight: wp('6.4%'),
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
  errorText: {
    color: Colors.redColor,
    marginTop: wp('1.5%'),
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.2%'),
  },
  descriptionContainer: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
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
  reviewAndPublishContainer: {
    marginTop: wp('6.4%'),
    width: wp('87.2%'),
    marginLeft: wp('6.4%'),
    height: wp('16%'),
    backgroundColor: Colors.navyBluethemeColor,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
    marginBottom: wp('6.4%'),
  },
  reviewAndPublishText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor,
  },
  addAnotherStepContainer: {
    width: wp('87.2%'),
    marginLeft: wp('6.4%'),
    height: wp('16%'),
    backgroundColor: Colors.lightBlueButtonColor,
    marginTop: wp('14.9334%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  addAnotherStepText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  categoryContainer: {
    marginTop: wp('6.4%'),
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    borderRadius: wp('1.334%'),
  },
  selectedCategoryContainer: {
    width: wp('87.2%'),
    height: wp('16%'),
    marginTop: wp('2.1334%'),
    display: 'flex',
    alignItems: 'center',
    borderRadius: wp('1.3334%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: Colors.lightGreyBackgroundColor,
    paddingLeft: wp('6.4%'),
    paddingRight: wp('6.4%'),
  },
  editCategoryText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.733%'),
    color: Colors.navyBluethemeColor,
  },
  categoryButton: {
    width: wp('87.2%'),
    height: wp('16%'),
    backgroundColor: Colors.lightBlueButtonColor,
    marginTop: wp('2.1334%'),
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  categoryButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.733%'),
    color: Colors.blackShadeFontColor,
  },
  selectedCategoryText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.733%'),
    color: Colors.blackShadeFontColor,
  },
};
