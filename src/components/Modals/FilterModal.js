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
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useDispatch, useSelector} from 'react-redux';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import {
  updateSelectedFiltersAction,
  toggleFilterModalAction,
} from '../../Redux/Actions/HomeScreen-Actions';
import Search from '../SearchComponent';
import SubTopicListComponent from '../SubTopicsListComponent';
import {CustomBottomSheetModal} from './custom-bottom-sheet-modal';
import BackTitleCrossHeader from '../Headers/BackTitleCrossHeader';
const FilterModal = (props, ref) => {
  const [appliedFilters, setAppliedFilters] = useState([]);
  const selectedFilters = useSelector(
    state => state.selectedFiltersReducer.filters,
  );
  const [appliedFiltersCount, setAppliedFiltersCount] = useState(
    selectedFilters.length,
  );
  // TEMPORARY STATE TRACKING: duplicateAppliedFilters tracks items that user has selected
  // but not yet committed (applied). This enables rollback functionality - if user cancels
  // the modal without applying, we can remove these temporary selections and restore
  // the previous state. Essential for "Cancel" vs "Apply" user experience.
  const [duplicateAppliedFilters, setDuplicateAppliedFilters] = useState([]);
  const [duplicateUncheckedFilters, setDuplicateUncheckedFilters] = useState(
    [],
  );
  const [searchInputText, setSearchInputText] = useState('');
  const sheetRef = useRef();
  const dispatch = useDispatch();

  useImperativeHandle(ref, () => ({
    openFilterModal: () => {
      openFilterModal();
    },
  }));

  useEffect(() => {
    setAppliedFilters([...selectedFilters]);
    setAppliedFiltersCount(selectedFilters.length);
  }, [selectedFilters]);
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
      const updatedFilters = [...appliedFilters];

      let existingIndex = updatedFilters.findIndex(
        item => item.id === updatedSubtopicItem.id,
      );

      if (isChecked) {
        if (existingIndex === -1) {
          updatedFilters.push(updatedSubtopicItem);
          duplicateAppliedFilters.push(updatedSubtopicItem);
        }
      } else {
        if (existingIndex > -1) {
          updatedFilters.splice(existingIndex, 1);
          duplicateUncheckedFilters.push(updatedSubtopicItem);
        }
      }

      setAppliedFilters(updatedFilters);
      setAppliedFiltersCount(updatedFilters.length);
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
    handleOnClose(false);
    setTimeout(() => {
      props.makeCategoryModalVisible();
    }, 300);
  };

  const handleSelectAndContinueBtnPress = () => {
    props.handleParentFn(appliedFilters, appliedFilters.length);
    dispatch(updateSelectedFiltersAction([...appliedFilters]));

    const selectedCategory = props.topicName || 'Category';
    const selectedSubtopic =
      appliedFilters.length > 0 ? appliedFilters[0].name : '';

    if (props.navigation) {
      props.navigation.navigate('AddRoadmapScreen', {
        selectedCategory: selectedCategory,
        selectedSubtopic: selectedSubtopic,
      });
    }

    handleOnClose(true);
    setAppliedFilters([]);
  };

  return (
    <CustomBottomSheetModal
      bottomSheetRef={sheetRef}
      index={0}
      snapPoints={snapPoints}
      handleComponent={customizedHandleComponent}
      backdropComponent={values => customizedBackdropComponent(values)}
      backgroundComponent={item => bottomSheetBackgroundComponent(item)}
      enablePanDownToClose={false}
      onDismiss={() => handleOnClose(false)}
      handleOnClose={() => handleOnClose(false)}>
      <View style={styles.bottomSheetModalContainer}>
        {props.isCategoryModal ? (
          <BackTitleCrossHeader
            navigation={props.navigation}
            title={'Select topics for ' + props.topicName}
            isBackArrowVisible
            onCrossPress={handleOnClose}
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
          <TouchableOpacity onPress={handleSelectAndContinueBtnPress}>
            <View style={styles.applyFilterBtnCtn}>
              <Text style={styles.applyFilterText}>Select and Continue</Text>
            </View>
          </TouchableOpacity>
        )}
      </View>
    </CustomBottomSheetModal>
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
    height: wp('16%'),
    width: wp('87.2%'),
    backgroundColor: Colors.navyBluethemeColor,
    marginHorizontal: wp('6.4%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: wp('3%'),
  },
  applyFilterText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor,
  },
});
