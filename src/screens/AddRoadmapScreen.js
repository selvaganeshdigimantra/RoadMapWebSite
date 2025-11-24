import React, {useState, useEffect, useCallback, useRef, useLayoutEffect} from 'react';
import {useFocusEffect} from '@react-navigation/native';
import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import {useSelector, useDispatch} from 'react-redux';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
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

function AddRoadmapScreen(props) {
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [saveAttempted, setSaveAttempted] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});
  const [descriptionCharLength, setDescriptionCharLength] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedSubtopic, setSelectedSubtopic] = useState(null); // Store full object with id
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
  const userId = currentUser().uid;
  const queryGetUserDetails = useGetUserProfile(userId);
  const user = queryGetUserDetails.data;

  // Function to hide bottom navigation
  const hideBottomNavigation = useCallback(() => {
    if (props.navigation) {
      // Get the parent navigator (HomeStackScreens)
      const parentNavigator = props.navigation.getParent();
      
      // Always hide bottom navigation on AddRoadmapScreen
      const tabBarStyle = {display: 'none'};
      
      // Set on parent navigator (HomeStackScreens) which controls the tab bar
      if (parentNavigator && parentNavigator.setOptions) {
        parentNavigator.setOptions({tabBarStyle});
      }
      
      // Also try to get the tab navigator (parent's parent)
      if (parentNavigator && parentNavigator.getParent) {
        const tabNavigator = parentNavigator.getParent();
        if (tabNavigator && tabNavigator.setOptions) {
          tabNavigator.setOptions({tabBarStyle});
        }
      }
    }
  }, [props.navigation]);

  // Always hide bottom navigation on AddRoadmapScreen
  useLayoutEffect(() => {
    hideBottomNavigation();
  }, [hideBottomNavigation]);

  // Also hide when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      hideBottomNavigation();
    }, [hideBottomNavigation])
  );

  useEffect(() => {
    if (props.route && props.route.params) {
      if (props.route.params.selectedCategory) {
        setSelectedCategory(props.route.params.selectedCategory);
      }
      // Safely check and set selectedSubtopic - handle both object and undefined cases
      if (props.route.params.selectedSubtopic) {
        // Store the full subtopic object (with id) instead of just the name
        setSelectedSubtopic(props.route.params.selectedSubtopic);
      }
      // Handle selected roadmap from SearchScreen
      if (props.route.params.selectedRoadmap && props.route.params.stepNo) {
        const roadmap = props.route.params.selectedRoadmap;
        const stepNo = props.route.params.stepNo;
        
        // Find the step in the data array (stepNo 1 is at index 1, stepNo 2 is at index 2, etc.)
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
        
        // Clear the params to avoid re-triggering
        if (props.navigation && props.navigation.setParams) {
          props.navigation.setParams({selectedRoadmap: undefined, stepNo: undefined});
        }
      }
    }
  }, [props.route, props.navigation, roadmapStepsDataArray, dispatch]);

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

  // Markdown formatting functions
  const insertMarkdownAtCursor = useCallback((markdownSyntax, wrapText = false) => {
    const roadmapData = roadmapStepsDataArray[0];
    const currentText = roadmapData?.roadmapDescription || '';
    const {start, end} = descriptionSelection;
    
    let newText = '';
    let newCursorPosition = start;
    
    if (wrapText && start !== end) {
      // Wrap selected text with markdown syntax
      const selectedText = currentText.substring(start, end);
      const beforeText = currentText.substring(0, start);
      const afterText = currentText.substring(end);
      
      if (markdownSyntax === '**') {
        // Bold: wrap with **
        newText = beforeText + `**${selectedText}**` + afterText;
        newCursorPosition = start + selectedText.length + 4; // After closing **
      } else if (markdownSyntax === '*') {
        // Italic: wrap with *
        newText = beforeText + `*${selectedText}*` + afterText;
        newCursorPosition = start + selectedText.length + 2; // After closing *
      }
    } else {
      // Insert markdown syntax at cursor position
      const beforeText = currentText.substring(0, start);
      const afterText = currentText.substring(start);
      
      if (markdownSyntax === '**bold text**') {
        newText = beforeText + '**bold text**' + afterText;
        newCursorPosition = start + 4; // Position cursor after **
      } else if (markdownSyntax === '*italic text*') {
        newText = beforeText + '*italic text*' + afterText;
        newCursorPosition = start + 1; // Position cursor after *
      } else if (markdownSyntax === '[link text](https://example.com)') {
        newText = beforeText + '[link text](https://example.com)' + afterText;
        newCursorPosition = start + 10; // Position cursor after [link text
      }
    }
    
    handleDescriptionTextInput(newText, roadmapStepsDataArray);
    
    // Set cursor position after insertion
    setTimeout(() => {
      if (descriptionInputRef.current) {
        descriptionInputRef.current.focus();
        descriptionInputRef.current.setNativeProps({
          selection: {start: newCursorPosition, end: newCursorPosition},
        });
        setDescriptionSelection({start: newCursorPosition, end: newCursorPosition});
      }
    }, 100);
  }, [roadmapStepsDataArray, descriptionSelection, handleDescriptionTextInput]);

  const handleBoldPress = useCallback(() => {
    const {start, end} = descriptionSelection;
    if (start !== end) {
      // Wrap selected text
      insertMarkdownAtCursor('**', true);
    } else {
      // Insert template
      insertMarkdownAtCursor('**bold text**', false);
    }
  }, [insertMarkdownAtCursor, descriptionSelection]);

  const handleItalicPress = useCallback(() => {
    const {start, end} = descriptionSelection;
    if (start !== end) {
      // Wrap selected text
      insertMarkdownAtCursor('*', true);
    } else {
      // Insert template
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

    // TODO: Solve this properly and move to helper method
    const durationToSeconds = (num, unit) => {
      switch (unit.toLowerCase()) {
        case 'hour':
          return num * 3600;
        case 'day':
          return num * 86400;
        case 'week':
          return num * 604800;
        case 'month':
          return num * 2592000; // approx 30 days
        default:
          return num; // fallback (raw value)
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
  }, [roadmapStepsDataArray, selectedCategory, selectedSubtopic]);

  const validateRoadmapData = useCallback(() => {
    //TODO there is no reason we need Array[0] as description and not object, this is just poor code.
    //  We need to store it as object in state.
    const roadmapData = roadmapStepsDataArray[0]; // First object contains title and description
    const roadmapSteps = roadmapStepsDataArray.slice(1); //index 0 contains title and description

    // Replace alerts with toast and inline flags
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
      props.navigation.navigate('ViewRoadmapScreen', {
        showPublishButton: true,
        selectedCategory,
        selectedSubtopic: selectedSubtopic || props?.route?.params?.selectedSubtopic,
        roadmap: transformToRoadmap(),
      });
    }
  }, [
    validateRoadmapData,
    props.navigation,
    selectedCategory,
    props?.route?.params?.selectedSubtopic,
  ]);

  //TODO do not show Review and Publish button when keyboard is visible

  return (
    <SafeAreaView style={styles.container}>
      <AddRoadmapHeader navigation={props.navigation} />
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.createNewRoadmap}>Create New Roadmap</Text>

        <View style={styles.titleContainer}>
          <Text style={styles.headlineText}>Title <Text style={{color: Colors.redColor}}>*</Text></Text>

          <View style={styles.titleTextInputInnerView}>
            <TextInput
              style={styles.titleTextInput}
              selectionColor={Colors.greyShadeFontColor}
              placeholder="Ex: How I Landed A Job At Google"
              placeholderTextColor={Colors.greyShadeFontColor}
              value={roadmapStepsDataArray[0]?.roadmapTitle || ''}
              onChangeText={value =>
                handleTitleTextInput(value, roadmapStepsDataArray)
              }
            />
          </View>
          {saveAttempted && fieldErrors.title ? (
            <Text style={{color: Colors.redColor, marginTop: wp('1.5%'), fontFamily: 'BeVietnamProRegular', fontSize: wp('3.2%')}}>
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
            <Text style={{color: Colors.redColor, marginTop: wp('1.5%'), fontFamily: 'BeVietnamProRegular', fontSize: wp('3.2%')}}>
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
            <TextInput
              ref={descriptionInputRef}
              style={styles.discriptionTextInput}
              selectionColor={Colors.greyShadeFontColor}
              placeholder="Start typing your description here. Use markdown: **bold**, *italic*, [link](url)"
              placeholderTextColor={Colors.greyShadeFontColor}
              multiline
              value={roadmapStepsDataArray[0]?.roadmapDescription || ''}
              onChangeText={value =>
                handleDescriptionTextInput(value, roadmapStepsDataArray)
              }
              onSelectionChange={(event) => {
                const {start, end} = event.nativeEvent.selection;
                setDescriptionSelection({start, end});
              }}
            />
          </View>
          {saveAttempted && fieldErrors.description ? (
            <Text style={{color: Colors.redColor, marginTop: wp('1.5%'), fontFamily: 'BeVietnamProRegular', fontSize: wp('3.2%')}}>
              {fieldErrors.description}
            </Text>
          ) : null}
        </View>

        {addRoadmapStepsArray.map((item, index) => {
          // Use stepNo from roadmapStepsDataArray for unique key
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

      {/* Center Toast for validation errors */}
      {toastVisible && (
        <TouchableOpacity activeOpacity={1} onPress={() => setToastVisible(false)} style={styles.toastOverlay}>
          <View pointerEvents="none" style={styles.toastContainer}>
            <Text style={styles.toastText} numberOfLines={3}>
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
          navigation={props.navigation}
          makeCategoryModalVisible={makeCategoryModalVisible}
        />
      )}
    </SafeAreaView>
  );
}

export default AddRoadmapScreen;

const styles = StyleSheet.create({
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
  },
  toastOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: wp('6%'),
    zIndex: 999,
  },
  toastContainer: {
    width: '100%',
    maxWidth: 720,
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('3.2%'),
    paddingVertical: wp('3.6%'),
    paddingHorizontal: wp('4.8%'),
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 6,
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
    fontSize: wp('3.2%'), // 12px
    fontWeight: '600',
    lineHeight: wp('3.2%'), // 100% of fontSize
    letterSpacing: -0.24, // -2% of 12px
    color: Colors.blackShadeFontColor, // #18181B - Exact color from Figma
  },
  titleTextInputInnerView: {
    marginTop: wp('2.1334%'),
    width: wp('87.2%'),
    height: wp('14.9334%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    borderRadius: wp('1.334%'),
  },
  titleTextInput: {
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    marginLeft: wp('4.8%'),
    marginRight: wp('4.8%'),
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
    textAlignVertical: 'top',
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
  },
  emptyView: {
    marginBottom: wp('20%'),
  },
  reviewAndPublishContainer: {
    marginTop: wp('6.4%'),
    width: wp('87.2%'),
    marginLeft: wp('6.4%'),
    height: wp('16%'),
    backgroundColor: Colors.navyBluethemeColor,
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
});
