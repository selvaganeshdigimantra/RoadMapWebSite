import React, {
  useRef,
  useCallback,
  useMemo,
  useImperativeHandle,
  forwardRef,
  useState,
  useEffect,
} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  BackHandler,
  TextInput,
  Modal,
  ActivityIndicator,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useDispatch, useSelector} from 'react-redux';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import CrossIcon from '../../../assets/Icons/CrossIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import {
  updateSelectedFiltersAction,
  toggleFilterModalAction,
} from '../../Redux/Actions/HomeScreen-Actions';
import Search from '../SearchComponent';
import SubTopicListComponent from '../SubTopicsListComponent';
import {CustomBottomSheetModal} from './custom-bottom-sheet-modal';
import BackTitleCrossHeader from '../Headers/BackTitleCrossHeader';
import {useRegisterSubtopic, useGetSubtopics} from '../../../apis/apis';
import {useQueryClient} from '@tanstack/react-query';
const FilterModal = (props, ref) => {
  const selectedFilters = useSelector(
    state => state.selectedFiltersReducer.filters,
  );
  const [appliedFilters, setAppliedFilters] = useState([]);
  const [appliedFiltersCount, setAppliedFiltersCount] = useState(0);
  // Used to force-remount the subtopics list so any internal checkbox
  // state (isChecked flags) is fully reset when needed
  const [subtopicsListKey, setSubtopicsListKey] = useState(0);
  // TEMPORARY STATE TRACKING: duplicateAppliedFilters tracks items that user has selected
  // but not yet committed (applied). This enables rollback functionality - if user cancels
  // the modal without applying, we can remove these temporary selections and restore
  // the previous state. Essential for "Cancel" vs "Apply" user experience.
  const [duplicateAppliedFilters, setDuplicateAppliedFilters] = useState([]);
  const [duplicateUncheckedFilters, setDuplicateUncheckedFilters] = useState(
    [],
  );
  const [searchInputText, setSearchInputText] = useState('');
  const [isNewSubtopicModalVisible, setIsNewSubtopicModalVisible] = useState(false);
  const [newSubtopicName, setNewSubtopicName] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [inputError, setInputError] = useState('');
  const sheetRef = useRef();
  const dispatch = useDispatch();
  
  // Get topicId from props or default to 1
  const topicId = props.topicId || 1;
  const registerSubtopicMutation = useRegisterSubtopic();
  const queryClient = useQueryClient();

  useImperativeHandle(ref, () => ({
    openFilterModal: () => {
      openFilterModal();
    },
  }));

  useEffect(() => {
    // Only initialize from Redux if we're not in category modal mode
    // For category modal, we want to start fresh each time
    if (!props.isCategoryModal) {
      setAppliedFilters([...selectedFilters]);
      setAppliedFiltersCount(selectedFilters.length);
    } else {
      // For category modal, always start with empty selection
      setAppliedFilters([]);
      setAppliedFiltersCount(0);
    }
  }, [selectedFilters, props.isCategoryModal]);

  // Reset state when modal opens (for category modal)
  // Use a ref to track if we've already reset for this modal opening
  const hasResetForThisOpen = useRef(false);
  useEffect(() => {
    if (props.isCategoryModal && isFilterModalVisible && !hasResetForThisOpen.current) {
      // Reset to empty selection when modal opens for the first time
      setAppliedFilters([]);
      setAppliedFiltersCount(0);
      setDuplicateAppliedFilters([]);
      setDuplicateUncheckedFilters([]);
      setSearchInputText('');
      hasResetForThisOpen.current = true;
    } else if (!isFilterModalVisible) {
      // Reset the flag when modal closes
      hasResetForThisOpen.current = false;
    }
  }, [isFilterModalVisible, props.isCategoryModal]);

  // Whenever subtopics list (data) changes in category modal,
  // also clear the selection so the "Select and Continue" button
  // state always matches the currently rendered subtopics.
  useEffect(() => {
    if (props.isCategoryModal) {
      setAppliedFilters([]);
      setAppliedFiltersCount(0);
    }
  }, [props.data, props.isCategoryModal]);
  const isFilterModalVisible = useSelector(
    state => state.toggleFilterModalReducer.isVisible,
  );

  useEffect(() => {
    const isBackButtonEnabled = () => {
      if (isFilterModalVisible) {
        // Modal is open, prevent the default back button action
        return true;
      } else {
        // Modal is not open, allow the default back button action
        return false;
      }
    };

    BackHandler.addEventListener('hardwareBackPress', isBackButtonEnabled);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', isBackButtonEnabled);
    };
  }, [isFilterModalVisible]);

  // useEffect(() => {
  //   setRenderSubtopicItem(props.data)
  // }, [props.data])

  const customizedHandleComponent = () => (
    <View style={styles.handleComponentConatiner}>
      <View style={styles.dragIcon}>
        <ModalDragRectangle width={'100%'} height={'100%'} />
      </View>
    </View>
  );

  const customizedBackdropComponent = values => (
    <BottomSheetBackdrop
      {...values}
      disappearsOnIndex={-1}
      appearsOnIndex={0}
    />
  );

  const bottomSheetBackgroundComponent = ({style}) => (
    <View style={[styles.bottomSheetBackground, {...style}]} />
  );

  const snapPoints = useMemo(() => ['79%'], []);
  const openFilterModal = useCallback(() => {
    sheetRef.current?.present();
  }, []);

  const handleOnClose = applyFilterBtnPress => {
    if (props.isCategoryModal) {
      props.onCategoryModalClose();
    }
    dispatch(toggleFilterModalAction('CLOSE_FILTER_MODAL'));
    sheetRef.current?.close();
    if (!applyFilterBtnPress) {
      // When back/close is clicked, clear all selected values and reset state
      setAppliedFilters([]);
      setAppliedFiltersCount(0);
      setDuplicateAppliedFilters([]);
      setDuplicateUncheckedFilters([]);
      setSearchInputText('');
      // Also clear from Redux if needed
      dispatch(updateSelectedFiltersAction([]));
    } else {
      // When Apply/Select and Continue is clicked, keep the selections
      duplicateAppliedFilters.forEach(item => {
        const index = appliedFilters.findIndex(
          obj => JSON.stringify(obj) === JSON.stringify(item),
        );
        if (index > -1) {
          appliedFilters.splice(index, 1);
        }
      });

      duplicateUncheckedFilters.forEach(item => {
        let dupItem = {...item};
        dupItem.isChecked = true;

        appliedFilters.push(dupItem);
      });
      setAppliedFiltersCount(appliedFilters.length);
    }
    setDuplicateAppliedFilters([]);
    setDuplicateUncheckedFilters([]);
    setSearchInputText('');
  };

  const handleDataFromSubtopicListCompnt = (updatedSubtopicItem, isChecked) => {
    if (props.isCategoryModal) {
      if (isChecked) {
        // SINGLE SELECTION MODE: For category modals, only one item can be selected at a time
        // This ensures that when a user selects a new category/topic, it replaces any previously selected one
        // rather than adding to a collection of selected items
        const singleSelectedFilter = [updatedSubtopicItem];
        setAppliedFilters(singleSelectedFilter);
        setAppliedFiltersCount(1);

        // Track this selection for state management and potential rollback scenarios
        // duplicateAppliedFilters keeps track of newly selected items that haven't been committed yet
        setDuplicateAppliedFilters([updatedSubtopicItem]);

        // Clear any previously unchecked items since we're now selecting something new
        setDuplicateUncheckedFilters([]);
      } else {
        // DESELECTION: When user unchecks the currently selected item in category modal
        // Clear all selections since category modal only allows single selection
        setAppliedFilters([]);
        setAppliedFiltersCount(0);

        // Clear the applied filters tracking since nothing is selected anymore
        setDuplicateAppliedFilters([]);

        // Track this item as unchecked for potential state rollback if user cancels the modal
        setDuplicateUncheckedFilters([updatedSubtopicItem]);
      }
    } else {
      // MULTI-SELECTION MODE: For filter modals, multiple items can be selected
      setAppliedFilters(prevFilters => {
        const updatedFilters = [...prevFilters];
        const existingIndex = updatedFilters.findIndex(
          item => item.id === updatedSubtopicItem.id,
        );

        if (isChecked) {
          if (existingIndex === -1) {
            updatedFilters.push(updatedSubtopicItem);
            // Update duplicateAppliedFilters using functional update
            setDuplicateAppliedFilters(prev => [...prev, updatedSubtopicItem]);
          }
        } else {
          if (existingIndex > -1) {
            updatedFilters.splice(existingIndex, 1);
            // Update duplicateUncheckedFilters using functional update
            setDuplicateUncheckedFilters(prev => [...prev, updatedSubtopicItem]);
          }
        }

        // Update count based on the new filters array
        setAppliedFiltersCount(updatedFilters.length);
        
        return updatedFilters;
      });
    }
  };

  const handleApplyFilterBtnPress = () => {
    props.handleParentFn(appliedFilters, appliedFilters.length);
    dispatch(updateSelectedFiltersAction([...appliedFilters]));
    handleOnClose(true);
    setAppliedFilters([]);
  };

  const handleSearchText = inputText => {
    setSearchInputText(inputText);
  };

  if (isFilterModalVisible) {
    openFilterModal();
  }

  const onBackPress = () => {
    // Clear all selected values before closing
    setAppliedFilters([]);
    setAppliedFiltersCount(0);
    setDuplicateAppliedFilters([]);
    setDuplicateUncheckedFilters([]);
    setSearchInputText('');
    dispatch(updateSelectedFiltersAction([]));
    
    handleOnClose(false);
    setTimeout(() => {
      props.makeCategoryModalVisible();
    }, 300);
  };

  const handleSelectAndContinueBtnPress = () => {
    // Prevent action if no topic is selected
    if (appliedFilters.length === 0) {
      return;
    }

    props.handleParentFn(appliedFilters, appliedFilters.length);
    dispatch(updateSelectedFiltersAction([...appliedFilters]));

    const selectedCategory = props.topicName || 'Category';
    const selectedSubtopic = appliedFilters.length > 0 ? appliedFilters[0] : '';

    if (props.navigation) {
      props.navigation.navigate('AddRoadmapScreen', {
        selectedCategory: selectedCategory,
        selectedSubtopic: selectedSubtopic,
      });
    }

    handleOnClose(true);
    setAppliedFilters([]);
  };

  const handleNewSubtopicRequest = () => {
    setIsNewSubtopicModalVisible(true);
  };

  const handleCloseNewSubtopicModal = () => {
    setIsNewSubtopicModalVisible(false);
    setNewSubtopicName('');
    setInputError('');
    setToastVisible(false);
    setToastMessage('');
    
    // Refresh subtopics list when modal closes
    // This ensures the newly added subtopic appears in the list
    if (topicId) {
      queryClient.invalidateQueries({
        queryKey: ['subtopics', topicId.toString(), 'get'],
      });
    }

    // Also fully reset selection and force the subtopics list component
    // to remount so that any previous checkbox UI state is cleared.
    setAppliedFilters([]);
    setAppliedFiltersCount(0);
    setDuplicateAppliedFilters([]);
    setDuplicateUncheckedFilters([]);
    setSearchInputText('');
    setSubtopicsListKey(prev => prev + 1);
  };

  const validateSubtopicName = (name) => {
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      return 'Subtopic name is required';
    }
    
    if (trimmedName.length < 2) {
      return 'Subtopic name must be at least 2 characters';
    }
    
    if (trimmedName.length > 50) {
      return 'Subtopic name must be less than 50 characters';
    }
    
    // Check for valid characters (letters, numbers, spaces, hyphens, underscores)
    const validPattern = /^[a-zA-Z0-9\s\-_]+$/;
    if (!validPattern.test(trimmedName)) {
      return 'Subtopic name can only contain letters, numbers, spaces, hyphens, and underscores';
    }
    
    return '';
  };

  const handleSubtopicNameChange = (text) => {
    setNewSubtopicName(text);
    // Clear error when user starts typing
    if (inputError) {
      setInputError('');
    }
  };

  const handleSubmitNewSubtopic = async () => {
    // Validate input
    const validationError = validateSubtopicName(newSubtopicName);
    if (validationError) {
      setInputError(validationError);
      return;
    }

    if (registerSubtopicMutation.isPending) {
      return; // Prevent double submission
    }

    try {
      const response = await registerSubtopicMutation.mutateAsync({
        topicId: topicId,
        data: {name: newSubtopicName.trim()},
        navigation: null, // Pass null to prevent auto-navigation to ErrorScreen
      });

      if (response?.success) {
        // Show API response message in toast for success only
        const successMessage = response?.message || 'Subtopic request submitted successfully!';
        setToastMessage(successMessage);
        setToastVisible(true);
        setNewSubtopicName('');
        setInputError('');
        
        // Auto-close modal after showing success toast (after 2 seconds)
        setTimeout(() => {
          handleCloseNewSubtopicModal();
          setToastVisible(false);
        }, 2000);
      } else {
        // Handle case where success is false but no error was thrown
        // Show error message below input box (like validation)
        // Do NOT auto-close modal for errors
        const errorMessage = response?.message || response?.reason || 'Failed to submit subtopic request. Please try again.';
        setInputError(errorMessage);
      }
    } catch (error) {
      // Extract error message from different possible error formats
      // Show error message below input box (like validation), NOT in toast
      let errorMessage = 'Failed to submit subtopic request. Please try again.';
      
      // HttpError has json property with parsed response
      if (error?.json?.reason) {
        errorMessage = error.json.reason;
      } else if (error?.response?.data?.reason) {
        // Handle API error response with reason field
        errorMessage = error.response.data.reason;
      } else if (error?.message) {
        // Handle error message string (may contain JSON)
        try {
          // Try to parse if error message contains JSON
          const jsonMatch = error.message.match(/\{.*\}/);
          if (jsonMatch) {
            const parsed = JSON.parse(jsonMatch[0]);
            if (parsed.reason) {
              errorMessage = parsed.reason;
            } else if (parsed.message) {
              errorMessage = parsed.message;
            }
          } else {
            // If no JSON found, use the message but remove the status prefix if present
            errorMessage = error.message.replace(/^\d+\s+\w+:\s*/, '');
          }
        } catch (parseError) {
          // If parsing fails, use the original message but remove status prefix
          errorMessage = error.message.replace(/^\d+\s+\w+:\s*/, '');
        }
      }
      
      // Show error below input box instead of toast
      setInputError(errorMessage);
    }
  };

  const handleToastClose = () => {
    setToastVisible(false);
    setToastMessage('');
    // Close the new subtopic modal but keep the main filter modal open
    handleCloseNewSubtopicModal();
  };

  return (
    <>
    <CustomBottomSheetModal
      bottomSheetRef={sheetRef}
      index={0}
      snapPoints={snapPoints}
      handleComponent={customizedHandleComponent}
      backdropComponent={values => customizedBackdropComponent(values)}
      backgroundComponent={item => bottomSheetBackgroundComponent(item)}
      enablePanDownToClose={false}
      onDismiss={() => {
        // Clear all selected values when dismissed
        setAppliedFilters([]);
        setAppliedFiltersCount(0);
        setDuplicateAppliedFilters([]);
        setDuplicateUncheckedFilters([]);
        setSearchInputText('');
        dispatch(updateSelectedFiltersAction([]));
        handleOnClose(false);
      }}
      handleOnClose={() => {
        // Clear all selected values when closed via handle
        setAppliedFilters([]);
        setAppliedFiltersCount(0);
        setDuplicateAppliedFilters([]);
        setDuplicateUncheckedFilters([]);
        setSearchInputText('');
        dispatch(updateSelectedFiltersAction([]));
        handleOnClose(false);
      }}>
      <View style={styles.bottomSheetModalContainer}>
        {props.isCategoryModal ? (
          <BackTitleCrossHeader
            navigation={props.navigation}
            title={'Select topics for ' + props.topicName}
            isBackArrowVisible
            onCrossPress={() => {
              // Clear all selected values before closing
              setAppliedFilters([]);
              setAppliedFiltersCount(0);
              setDuplicateAppliedFilters([]);
              setDuplicateUncheckedFilters([]);
              setSearchInputText('');
              dispatch(updateSelectedFiltersAction([]));
              handleOnClose(false);
            }}
            onBackPress={onBackPress}
          />
        ) : (
          <View style={styles.topHeaderContainer}>
            <Text style={styles.topHeaderText}>Filters: {props.topicName}</Text>
            <TouchableOpacity onPress={() => handleOnClose(false)}>
              <View style={styles.crossIcon}>
                <CrossIconLighter width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>
        )}
        <View style={styles.lineIcon}>
          <ThinLineIcon width={'100%'} height={'100%'} />
        </View>
        <Search
          marginLeft={6.4}
          marginRight={6.4}
          marginTop={6.4}
          placeholder={
            props.isCategoryModal
              ? 'Search for topics in ' + props.topicName
              : 'Search'
          }
          handleParentFn={handleSearchText}
          disableOnFocusNavigation
        />
        <SubTopicListComponent
          key={subtopicsListKey}
          inputSearchText={searchInputText}
          data={props.data ?? []}
          handleDataFromParentModal={handleDataFromSubtopicListCompnt}
          isCategoryModal={props.isCategoryModal}
          isButtonVisible
        />
        {!props.isCategoryModal ? (
          <TouchableOpacity onPress={handleApplyFilterBtnPress}>
            <View style={styles.applyFilterBtnCtn}>
              <Text style={styles.applyFilterText}>
                Apply Filters ({appliedFiltersCount}){' '}
              </Text>
            </View>
          </TouchableOpacity>
        ) : (
          <>
            {/* Send new subcategory request section */}
            <View style={styles.requestContainer}>
              <Text style={styles.requestText}>
                Didn't find the subcategory you were looking for?
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleNewSubtopicRequest}>
                <View style={styles.requestButton}>
                  <Text style={styles.requestButtonText}>
                    Register new subcategory
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
            
            {useMemo(() => {
              const isDisabled = appliedFilters.length === 0;
              return (
                <TouchableOpacity 
                  onPress={handleSelectAndContinueBtnPress}
                  disabled={isDisabled}
                  activeOpacity={isDisabled ? 1 : 0.8}>
                  <View style={[
                    styles.applyFilterBtnCtn,
                    isDisabled && styles.applyFilterBtnCtnDisabled
                  ]}>
                    <Text style={[
                      styles.applyFilterText,
                      isDisabled && styles.applyFilterTextDisabled
                    ]}>Select and Continue</Text>
                  </View>
                </TouchableOpacity>
              );
            }, [appliedFilters.length, handleSelectAndContinueBtnPress])}
          </>
        )}
      </View>
    </CustomBottomSheetModal>

    {/* New Subtopic Request Modal */}
    <Modal
      visible={isNewSubtopicModalVisible}
      transparent={true}
      animationType="fade"
      onRequestClose={handleCloseNewSubtopicModal}>
      <View style={styles.modalOverlay}>
        <View style={styles.newCategoryModalContainer}>
          <View style={styles.newCategoryModalHeader}>
            <Text style={styles.newCategoryModalTitle}>
              Add new subtopic
            </Text>
            <TouchableOpacity
              onPress={handleCloseNewSubtopicModal}
              style={styles.closeButton}>
              <CrossIcon width={wp('6%')} height={wp('6%')} />
            </TouchableOpacity>
          </View>

          <Text style={styles.newCategoryModalSubtitle}>
            Please enter the new subtopic for {props.topicName || 'this category'} below
          </Text>

          <TextInput
            style={[
              styles.newCategoryInput,
              inputError && styles.newCategoryInputError,
            ]}
            value={newSubtopicName}
            onChangeText={handleSubtopicNameChange}
            placeholder="Enter subtopic name"
            placeholderTextColor={Colors.greyShadeFontColor}
            autoFocus={true}
          />
          {inputError ? (
            <Text style={styles.inputErrorText}>{inputError}</Text>
          ) : null}

          <TouchableOpacity
            style={[
              styles.submitButton,
              (!newSubtopicName?.trim() || registerSubtopicMutation.isPending) && styles.submitButtonDisabled,
            ]}
            onPress={handleSubmitNewSubtopic}
            disabled={!newSubtopicName?.trim() || registerSubtopicMutation.isPending}
            activeOpacity={0.8}>
            <Text style={styles.submitButtonText}>
              {registerSubtopicMutation.isPending ? 'Creating...' : 'Create new subtopic'}
            </Text>
          </TouchableOpacity>
          
          {/* Toast for success/error messages */}
          {toastVisible && (
            <View style={styles.toastOverlay}>
              <View style={styles.toastContainer}>
                <Text style={styles.toastText} numberOfLines={3}>
                  {toastMessage}
                </Text>
                <TouchableOpacity
                  onPress={handleToastClose}
                  style={styles.toastCloseButton}
                  activeOpacity={0.7}>
                  <CrossIcon width={wp('5%')} height={wp('5%')} />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </View>
      </View>
    </Modal>
  </>
  );
};

export default forwardRef(FilterModal);

const styles = StyleSheet.create({
  dragIcon: {
    width: wp('17.6%'),
    height: wp('1.6%'),
    marginTop: wp('3.2%'),
  },
  handleComponentConatiner: {
    alignItems: 'center',
    width: wp('100%'),
  },
  topHeaderContainer: {
    marginTop: wp('4%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginRight: wp('6.4%'),
  },
  topHeaderText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    marginLeft: wp('6.4%'),
  },
  bottomSheetBackground: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: wp('5.3334%'),
    borderTopRightRadius: wp('5.3334%'),
  },
  lineIcon: {
    width: wp('100%'),
    height: 1,
  },
  durationButton: {
    width: wp('87.2%'),
    height: wp('16%'),
    marginTop: wp('3.2%'),
    backgroundColor: Colors.lightBlueButtonColor,
    borderRadius: wp('1.3334%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonContainer: {
    alignItems: 'center',
  },
  durationButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  applyFilterBtnCtn: {
    height: wp('15%'),
    width: wp('81.2%'),
    backgroundColor: Colors.navyBluethemeColor,
    marginHorizontal: wp('9.4%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: wp('2%'),
  },
  applyFilterText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor,
  },
  applyFilterBtnCtnDisabled: {
    backgroundColor: Colors.greyBorderColor || '#E0E0E0',
  },
  applyFilterTextDisabled: {
    color: Colors.greyShadeFontColor || '#9E9E9E',
  },
  requestContainer: {
    marginTop: wp('0%'),
    marginBottom: wp('0%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('4%'),
    padding: wp('3%'),
    marginHorizontal: wp('6.4%'),
  },
  requestText: {
    fontSize: wp('4.267%'),
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
    marginBottom: wp('4%'),
    textAlign: 'left',
  },
  requestButton: {
    width: '100%',
    paddingVertical: wp('4.267%'),
    backgroundColor: Colors.lightBlueButtonColor,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: wp('1.3334%'),
  },
  requestButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('3.733%'),
    color: Colors.blackShadeFontColor,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: wp('5%'),
  },
  newCategoryModalContainer: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('4%'),
    padding: wp('6%'),
    width: '100%',
    maxWidth: wp('90%'),
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  newCategoryModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: wp('4%'),
  },
  newCategoryModalTitle: {
    fontSize: wp('5.3%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  closeButton: {
    padding: wp('1%'),
  },
  newCategoryModalSubtitle: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('6%'),
    lineHeight: wp('5.5%'),
  },
  newCategoryInput: {
    borderWidth: 1,
    borderColor: Colors.greyBorderColor,
    borderRadius: wp('2%'),
    padding: wp('4%'),
    fontSize: wp('4.2%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('2%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  newCategoryInputError: {
    borderColor: Colors.redColor || '#FF0000',
    borderWidth: 1.5,
  },
  inputErrorText: {
    fontSize: wp('3.5%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.redColor || '#FF0000',
    marginBottom: wp('4%'),
    marginTop: wp('1%'),
    paddingLeft: wp('1%'),
  },
  submitButton: {
    backgroundColor: Colors.navyBluethemeColor,
    borderRadius: wp('2%'),
    paddingVertical: wp('4%'),
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitButtonDisabled: {
    backgroundColor: Colors.greyBorderColor,
  },
  submitButtonText: {
    fontSize: wp('4.2%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.whiteBackgroundColor,
  },
  toastOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    zIndex: 1000,
  },
  toastContainer: {
    width: '85%',
    maxWidth: wp('90%'),
    backgroundColor: Colors.whiteBackgroundColor,
    borderRadius: wp('3.2%'),
    paddingVertical: wp('4%'),
    paddingHorizontal: wp('5%'),
    shadowColor: '#000',
    shadowOpacity: 0.25,
    shadowOffset: {width: 0, height: 4},
    shadowRadius: 8,
    elevation: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  toastText: {
    fontSize: wp('4%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    textAlign: 'left',
    flex: 1,
    marginRight: wp('3%'),
  },
  toastCloseButton: {
    padding: wp('1%'),
    alignSelf: 'flex-start',
  },
});
