import React, {useRef, useMemo, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  TextInput,
  Modal,
} from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import GreaterThanArrow from '../../../assets/Icons/GreaterThanArrow.svg';
import CrossIcon from '../../../assets/Icons/CrossIcon.svg';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Search from '../SearchComponent';
import {useGetTopics, useGetSubtopics, useRequestTopic} from '../../../apis/apis';
import {useDispatch} from 'react-redux';
import BackTitleCrossHeader from '../Headers/BackTitleCrossHeader';
import {
  toggleFilterModalAction,
  updateSelectedFiltersAction,
} from '../../Redux/Actions/HomeScreen-Actions';
import FilterModal from './FilterModal';

const CategoryModal = ({
  visible,
  onClose,
  navigation,
  makeCategoryModalVisible,
}) => {
  const sheetRef = useRef();
  const filterModalRef = useRef();
  const snapPoints = useMemo(() => ['85%'], []);
  const [searchText, setSearchText] = useState('');
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [isNewCategoryModalVisible, setIsNewCategoryModalVisible] =
    useState(false);
  const [newCategoryName, setNewCategoryName] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [inputError, setInputError] = useState('');

  const {data: categories, isLoading} = useGetTopics();
  const {data: subtopics} = useGetSubtopics(selectedCategory?.id ?? -1);
  const requestTopicMutation = useRequestTopic();

  const handleSearch = text => {
    setSearchText(text);
    // Filter logic is handled by the filteredCategories variable
  };

  // Filter categories based on search text
  const filteredCategories = useMemo(() => {
    if (!categories) {
      return [];
    }

    if (!searchText.trim()) {
      return categories;
    }

    return categories.filter(category =>
      category.name.toLowerCase().includes(searchText.toLowerCase()),
    );
  }, [searchText, categories]);

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  const customizedHandleComponent = () => (
    <View style={styles.handleComponentContainer}>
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

  const customBackgroundComponent = ({style}) => (
    <View style={[styles.bottomSheetBackground, style]} />
  );

  const handleCategoryPress = item => {
    setSelectedCategory(item);
    sheetRef.current?.close();
    dispatch(toggleFilterModalAction('OPEN_FILTER_MODAL'));
  };

  const handleFilterApply = (filters, filterCount) => {
    onClose();
    dispatch(updateSelectedFiltersAction([...filters]));
  };

  const handleNewCategoryRequest = () => {
    setIsNewCategoryModalVisible(true);
  };

  const handleCloseNewCategoryModal = () => {
    setIsNewCategoryModalVisible(false);
    setNewCategoryName('');
    setInputError('');
    setToastVisible(false);
    setToastMessage('');
  };

  const handleToastClose = () => {
    setToastVisible(false);
    setToastMessage('');
    // Close the new category modal but keep the main category modal open
    handleCloseNewCategoryModal();
  };

  const validateTopicName = (name) => {
    const trimmedName = name.trim();
    
    if (!trimmedName) {
      return 'Topic name is required';
    }
    
    if (trimmedName.length < 2) {
      return 'Topic name must be at least 2 characters';
    }
    
    if (trimmedName.length > 50) {
      return 'Topic name must be less than 50 characters';
    }
    
    // Check for valid characters (letters, numbers, spaces, hyphens, underscores)
    const validPattern = /^[a-zA-Z0-9\s\-_]+$/;
    if (!validPattern.test(trimmedName)) {
      return 'Topic name can only contain letters, numbers, spaces, hyphens, and underscores';
    }
    
    return '';
  };

  const handleTopicNameChange = (text) => {
    setNewCategoryName(text);
    // Clear error when user starts typing
    if (inputError) {
      setInputError('');
    }
  };

  const handleSubmitNewCategory = async () => {
    // Validate input
    const validationError = validateTopicName(newCategoryName);
    if (validationError) {
      setInputError(validationError);
      return;
    }

    if (requestTopicMutation.isPending) {
      return; // Prevent double submission
    }

    try {
      const response = await requestTopicMutation.mutateAsync({
        data: {name: newCategoryName.trim()},
        navigation,
      });

      if (response?.success) {
        // Show API response message in toast for success only
        const successMessage = response?.message || 'Topic request submitted successfully!';
        setToastMessage(successMessage);
        setToastVisible(true);
        setNewCategoryName('');
        setInputError('');
        
        // Auto-close modal after showing success toast (after 2 seconds)
        setTimeout(() => {
          handleCloseNewCategoryModal();
          setToastVisible(false);
        }, 2000);
      } else {
        // Handle case where success is false but no error was thrown
        // Show error message below input box (like validation)
        // Do NOT auto-close modal for errors
        const errorMessage = response?.message || response?.reason || 'Failed to submit topic request. Please try again.';
        setInputError(errorMessage);
      }
    } catch (error) {
      // Extract error message from different possible error formats
      // Show error message below input box (like validation), NOT in toast
      let errorMessage = 'Failed to submit topic request. Please try again.';
      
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

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.navyBluethemeColor} />
        </View>
      );
    }

    return (
      <BottomSheetFlatList
        data={filteredCategories}
        renderItem={({item}) => (
          <TouchableOpacity
            style={styles.categoryItem}
            activeOpacity={0.7}
            onPress={() => handleCategoryPress(item)}>
            <Text style={styles.categoryText}>{item.name}</Text>
            <View style={styles.rightArrowIcon}>
              <GreaterThanArrow width={'100%'} height={'100%'} />
            </View>
          </TouchableOpacity>
        )}
        keyExtractor={item => item.id}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        style={styles.categoriesList}
        initialNumToRender={10}
        showsVerticalScrollIndicator={true}
        removeClippedSubviews={true}
        windowSize={10}
        maxToRenderPerBatch={10}
        updateCellsBatchingPeriod={50}
      />
    );
  };

  return (
    <>
      <CustomBottomSheetModal
        bottomSheetRef={sheetRef}
        snapPoints={snapPoints}
        handleComponent={customizedHandleComponent}
        backdropComponent={customizedBackdropComponent}
        backgroundComponent={customBackgroundComponent}
        handleHeight={wp('8%')}
        onDismiss={onClose}>
        <BottomSheetView style={styles.mainContainer}>
          <View style={styles.lineIconContainer}>
            <BackTitleCrossHeader
              navigation={navigation}
              title="Roadmap Categories"
              isBackArrowVisible={false}
              onCrossPress={onClose}
            />
            <View style={styles.lineIcon}>
              <ThinLineIcon width={'100%'} height={'100%'} />
            </View>
          </View>
          <Search
            placeholder="Search for categories"
            handleParentFn={handleSearch}
            disableOnFocusNavigation
            marginLeft="0"
            marginRight="0"
            marginTop="4"
          />

          <View style={styles.contentSection}>{renderContent()}</View>

          <View style={styles.footerSection}>
            <View style={styles.requestContainer}>
              <Text style={styles.requestText}>
                Didn't find the category you were looking for?
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={handleNewCategoryRequest}>
                <View style={styles.requestButton}>
                  <Text style={styles.requestButtonText}>
                    Send new category request
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          </View>
        </BottomSheetView>
      </CustomBottomSheetModal>

      <FilterModal
        ref={filterModalRef}
        data={subtopics}
        handleParentFn={handleFilterApply}
        isCategoryModal
        topicName={selectedCategory ? selectedCategory.name : 'Category'}
        topicId={selectedCategory ? selectedCategory.id : null}
        navigation={navigation}
        onCategoryModalClose={onClose}
        makeCategoryModalVisible={makeCategoryModalVisible}
      />

      {/* New Category Request Modal */}
      <Modal
        visible={isNewCategoryModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCloseNewCategoryModal}>
        <View style={styles.modalOverlay}>
          <View style={styles.newCategoryModalContainer}>
            <View style={styles.newCategoryModalHeader}>
              <Text style={styles.newCategoryModalTitle}>
                Add new topic
              </Text>
              <TouchableOpacity
                onPress={handleCloseNewCategoryModal}
                style={styles.closeButton}>
                <CrossIcon width={wp('6%')} height={wp('6%')} />
              </TouchableOpacity>
            </View>

            <Text style={styles.newCategoryModalSubtitle}>
              Please enter the new topic below
            </Text>

            <TextInput
              style={[
                styles.newCategoryInput,
                inputError && styles.newCategoryInputError,
              ]}
              value={newCategoryName}
              onChangeText={handleTopicNameChange}
              placeholder="Enter topic name"
              placeholderTextColor={Colors.greyShadeFontColor}
              autoFocus={true}
            />
            {inputError ? (
              <Text style={styles.inputErrorText}>{inputError}</Text>
            ) : null}

            <TouchableOpacity
              style={[
                styles.submitButton,
                (!newCategoryName?.trim() || requestTopicMutation.isPending) && styles.submitButtonDisabled,
              ]}
              onPress={handleSubmitNewCategory}
              disabled={!newCategoryName?.trim() || requestTopicMutation.isPending}
              activeOpacity={0.8}>
              <Text style={styles.submitButtonText}>
                {requestTopicMutation.isPending ? 'Creating...' : 'Create new topic'}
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

export default CategoryModal;

const styles = StyleSheet.create({
  dragIcon: {
    width: wp('17.6%'),
    height: wp('1.6%'),
    marginTop: wp('3.2%'),
  },
  handleComponentContainer: {
    alignItems: 'center',
    width: wp('100%'),
  },
  topHeaderContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  topHeaderText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    margin: 0,
    color: Colors.blackShadeFontColor,
  },
  bottomSheetBackground: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: wp('5.3334%'),
    borderTopRightRadius: wp('5.3334%'),
    overflow: 'hidden',
  },
  lineIconContainer: {
    marginLeft: -wp('6.4%'),
    marginRight: -wp('6.4%'),
    width: wp('100%'),
  },
  lineIcon: {
    width: wp('100%'),
    height: 1,
  },
  mainContainer: {
    flex: 1,
    paddingTop: wp('4.26%'),
    paddingHorizontal: wp('6.4%'),
    paddingBottom: wp('8%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  headerSection: {
    width: '100%',
  },
  contentSection: {
    flex: 1,
    width: '100%',
    marginTop: wp('4%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  footerSection: {
    width: '100%',
    marginTop: wp('4%'),
  },
  categoriesList: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  categoryItem: {
    paddingVertical: wp('4%'),
    paddingHorizontal: wp('2%'),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    height: wp('14%'),
  },
  categoryText: {
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor,
  },
  rightArrowIcon: {
    width: wp('4.5%'),
    height: wp('6.4%'),
  },
  separator: {
    height: 1,
    backgroundColor: Colors.greyBorderColor,
  },
  requestContainer: {
    marginTop: wp('8%'),
    marginBottom: wp('4%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('4%'),
    padding: wp('3%'),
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: wp('4.267%'),
    color: Colors.blackShadeFontColor,
    fontFamily: 'BeVietnamProSemiBold',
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
    shadowOffset: { width: 0, height: 4 },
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
