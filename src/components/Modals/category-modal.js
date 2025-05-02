import React, {useRef, useMemo, useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import {
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import GreaterThanArrow from '../../../assets/Icons/GreaterThanArrow.svg';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Search from '../SearchComponent';
import {useGetTopics} from '../../../apis/apis';
import {useDispatch, useSelector} from 'react-redux';
import {
  toggleFilterModalAction,
  updateSelectedFiltersAction,
} from '../../Redux/Actions/HomeScreen-Actions';
import FilterModal from './FilterModal';

const CategoryModal = ({visible, onClose, navigation}) => {
  const sheetRef = useRef();
  const filterModalRef = useRef();
  const snapPoints = useMemo(() => ['85%'], []);
  const [searchText, setSearchText] = useState('');
  const dispatch = useDispatch();
  const [selectedCategory, setSelectedCategory] = useState(null);

  // Sample subtopic items for the filter modal - this would typically come from an API based on the category
  const [subTopicItems, setSubTopicItems] = useState([
    {id: 1, name: 'DSA', isChecked: false},
    {id: 2, name: 'Python', isChecked: false},
    {id: 3, name: 'Java', isChecked: false},
    {id: 4, name: 'Web3', isChecked: false},
    {id: 5, name: 'NFTs', isChecked: false},
    {id: 6, name: 'C++', isChecked: false},
    {id: 7, name: 'Backend', isChecked: false},
    {id: 8, name: 'Full Stack Web', isChecked: false},
    {id: 9, name: 'Ruby', isChecked: false},
    {id: 10, name: 'Data Structures', isChecked: false},
    {id: 11, name: 'Object Oriented Programming', isChecked: false},
  ]);

  const {data: categories, isLoading, error} = useGetTopics();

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

  // Create a custom navigation object that overrides the navigate method
  // This prevents the Search component from navigating away from the modal
  const modalNavigationRef = useMemo(() => {
    return {
      ...navigation,
      navigate: () => {
        // Do nothing when navigate is called, keeping the user in the modal
        // This prevents the search component from navigating away
      },
    };
  }, [navigation]);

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
    dispatch(updateSelectedFiltersAction([...filters]));
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.primaryColor} />
        </View>
      );
    }

    if (error) {
      return (
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>
            Something went wrong. Please try again later.
          </Text>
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
          <View style={styles.headerSection}>
            <View style={styles.topHeaderContainer}>
              <Text style={styles.topHeaderText}>Roadmap Categories</Text>
              <View style={styles.crossIcon}>
                <TouchableOpacity onPress={onClose} activeOpacity={0.7}>
                  <CrossIconLighter width={'100%'} height={'100%'} />
                </TouchableOpacity>
              </View>
            </View>
            <View style={styles.lineIconContainer}>
              <View style={styles.lineIcon}>
                <ThinLineIcon width={'100%'} height={'100%'} />
              </View>
            </View>
            <Search
              placeholder="Search for categories"
              handleParentFn={handleSearch}
              navigation={modalNavigationRef}
              marginLeft="0"
              marginRight="0"
              marginTop="4"
            />
          </View>

          <View style={styles.contentSection}>{renderContent()}</View>

          <View style={styles.footerSection}>
            <View style={styles.requestContainer}>
              <Text style={styles.requestText}>
                Didn't find the category you were looking for?
              </Text>
              <TouchableOpacity activeOpacity={0.8}>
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
        data={subTopicItems}
        handleParentFn={handleFilterApply}
        isCategoryModal
        topicName={selectedCategory ? selectedCategory.name : 'Category'}
      />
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
    marginTop: wp('3.2%'),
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
    color: Colors.errorColor,
    fontFamily: 'BeVietnamProSemiBold',
  },
});
