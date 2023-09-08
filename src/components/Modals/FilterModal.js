import React, { useRef, useCallback, useMemo, useImperativeHandle, 
  forwardRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, FlatList, BackHandler } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import { BottomSheetModal, BottomSheetBackdrop } from '@gorhom/bottom-sheet';
import { useDispatch, useSelector } from 'react-redux';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import { filterArrAction, openFilterModalAction } from '../../Redux/Actions/HomeScreen-Actions';
import Search from '../SearchComponent'
import SubTopicListComponent from '../SubTopicsListComponent';

const FilterModal = (props, ref) => {

  const [filterAppliedListArr, setFilterAppliedListArr] = useState([]);
  const checkedFilterArr = useSelector(state => state.filterArrReducer.filterArr);
  const [noOfFilterApllied, setNoOfFilterApplied] = useState(checkedFilterArr.length);
  const [dupFilterApppliedListArr, setDupFilterApppliedListArr] = useState([]);
  const [dupFilterUncheckedListArr, setDupFilterUnCheckedListArr] = useState([]);
  const [searchInputText, setSearchInputText] = useState("");
  const sheetRef = useRef();
  const dispatch = useDispatch();

  useImperativeHandle(ref, () => ({
    openFilterModal: () => { openFilterModal(); }
  }));

  useEffect(() => {
    setFilterAppliedListArr([...checkedFilterArr]);
    setNoOfFilterApplied(checkedFilterArr.length)

  }, [checkedFilterArr]);
  const isFilterModalVisible = 
  useSelector(state => state.openFilterModalReducer.isVisible);

  useEffect(() => {
    const handleBackButton = () => {
      if (isFilterModalVisible) {
        // Modal is open, prevent the default back button action
        return true;
      } else {
        // Modal is not open, allow the default back button action
        return false;
      }
    };

    BackHandler.addEventListener('hardwareBackPress', handleBackButton);

    return () => {
      BackHandler.removeEventListener('hardwareBackPress', handleBackButton);
    };
  }, [isFilterModalVisible]);

  // useEffect(() => {
  //   setRenderSubtopicItem(props.data)
  // }, [props.data])

  const customizedHandleComponent = () => (
    <View style={styles.handleComponentConatiner}>
      <View style={styles.dragIcon}>
        <ModalDragRectangle 
          width={'100%'}
          height={'100%'}
        />
      </View>
    </View>
  ); 

  const customizedBackdropComponent = (values) => (
    <BottomSheetBackdrop
      {...values}
      disappearsOnIndex={-1} 
      appearsOnIndex={0}
    />
  );

  const bottomSheetBackgroundComponent = ({ style }) => (
    <View
      style={[
        styles.bottomSheetBackground,
        { ...style }
      ]}
    />
    );

  const snapPoints = useMemo(() => ['79%'], []);
  const openFilterModal = useCallback(() => {
    sheetRef.current?.present();
  },[]); 

  const handleOnClose = (applyFilterBtnPress) => {
    console.log("indide handle closeeeeeeeeeeeeeeeeeeeeeeeeeee", applyFilterBtnPress)
    dispatch(openFilterModalAction(false));
    sheetRef.current.close();
    if(!applyFilterBtnPress){
      dupFilterApppliedListArr.forEach((item) => {
        const index = filterAppliedListArr.findIndex((obj) => JSON.stringify(obj) === JSON.stringify(item));
        if (index > -1) {
          filterAppliedListArr.splice(index, 1);
        }
      }     
      );
 
      dupFilterUncheckedListArr.forEach((item) => {
        let dupItem = {...item};
        dupItem.isChecked = true;

        filterAppliedListArr.push(dupItem);
 
      })
      setNoOfFilterApplied(noOfFilterApllied - dupFilterApppliedListArr.length + dupFilterUncheckedListArr.length);
    };
    setDupFilterApppliedListArr([])
    setDupFilterUnCheckedListArr([])
    setSearchInputText("");
    
  };

  const handleDataFromSubtopicListCompnt = (updatedSubtopicItem, isChecked) => {
    if(isChecked){
      dupFilterApppliedListArr.push(updatedSubtopicItem)
      filterAppliedListArr.push(updatedSubtopicItem)

    }
    else{
      const dupItem ={...JSON.stringify(updatedSubtopicItem)};
      let index = filterAppliedListArr.indexOf(updatedSubtopicItem);
      if (index > -1) {
        filterAppliedListArr.splice(index, 1);
      }
      dupFilterUncheckedListArr.push(updatedSubtopicItem)

    };
    setNoOfFilterApplied(filterAppliedListArr.length)
  }

  const handleApplyFilterBtnPress = () => {
    props.handleParentFn(filterAppliedListArr, filterAppliedListArr.length)
    dispatch(filterArrAction([...filterAppliedListArr]));  
    handleOnClose(true);
    setFilterAppliedListArr([]);
  }

  const handleSearchText = (inputText) => {
    setSearchInputText(inputText) 
  }

if (isFilterModalVisible){
    openFilterModal();
  };
 

  return (
    <BottomSheetModal
        ref={sheetRef}
        index={0}
        snapPoints={snapPoints}
        handleComponent={customizedHandleComponent}
        backdropComponent={(values) => customizedBackdropComponent(values)}
        backgroundComponent={(item) => bottomSheetBackgroundComponent(item)}
        enablePanDownToClose={false}
        onDismiss={() => handleOnClose(false)}
        handleOnClose={() => handleOnClose(false)}
    >
      <View style={styles.bottomSheetModalContainer}>
        <View style={styles.topHeaderContainer}>
          <Text style={styles.topHeaderText}>Filters: {props.topicName}</Text>
          <TouchableOpacity onPress={() => handleOnClose(false)}>
            <View style={styles.crossIcon}>
              <CrossIconLighter 
                width={'100%'}
                height={'100%'}
              />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.lineIcon}>
          <ThinLineIcon
          width={'100%'}
          height={'100%'} 
          />
        </View> 
        <Search 
          marginLeft={6.4} 
          marginRight={6.4} 
          marginTop={6.4} 
          placeholder={'Search'}
          handleParentFn={handleSearchText}
        />        
          <SubTopicListComponent 
            inputSearchText={searchInputText}
            data={props.data}
            handleDataFromParentModal={handleDataFromSubtopicListCompnt}
          />
          <TouchableOpacity onPress={handleApplyFilterBtnPress}>
            <View style={styles.applyFilterBtnCtn}>
              <Text style={styles.applyFilterText}>Apply Filters ({noOfFilterApllied}) </Text>
            </View>
        </TouchableOpacity>
      </View> 
    </BottomSheetModal>
    
  );
};

export default forwardRef(FilterModal);

const styles = StyleSheet.create({
  dragIcon: {
    width: wp('17.6%'),
    height: wp('1.6%'),
    marginTop: wp('3.2%')
  },
  handleComponentConatiner: {
    alignItems: 'center',
    width: wp('100%')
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
    marginRight: wp('6.4%') 
  },
  topHeaderText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.8%'),
    marginLeft: wp('6.4%')
  },
  bottomSheetBackground: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: wp('5.3334%'),
    borderTopRightRadius: wp('5.3334%')
  },
  lineIcon: {
    marginTop: wp('3.2%'),
    width: wp('100%'),
    height: 1
  },
  durationButton: {
    width: wp('87.2%'),
    height: wp('16%'),
    marginTop: wp('3.2%'),
    backgroundColor: Colors.lightBlueButtonColor,
    borderRadius: wp('1.3334%'),
    alignItems: 'center',
    justifyContent: 'center'
  },
  buttonContainer: {
    alignItems: 'center'
  },
  durationButtonText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor 
  },
  applyFilterBtnCtn: {
    height: wp('16%'),
    width: wp('87.2%'),
    backgroundColor: Colors.navyBluethemeColor,
    marginHorizontal: wp('6.4%'),
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: wp('3%')
  },
  applyFilterText: {
    fontFamily: 'BeVietnamProBold',
    fontSize: wp('4.2667%'),
    color: Colors.whiteBackgroundColor
  }
});
