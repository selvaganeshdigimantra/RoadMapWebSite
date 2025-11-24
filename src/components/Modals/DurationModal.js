import React, {
  useRef,
  useCallback,
  useMemo,
  useImperativeHandle,
  forwardRef,
} from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {BottomSheetModal, BottomSheetBackdrop} from '@gorhom/bottom-sheet';
import {useDispatch, useSelector} from 'react-redux';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import {durationModalVisibleAction} from '../../Redux/Actions/AddRoadmapStepsScreen-Actions';
import {
  roadmapStepsDataLiveUpdaterFunction,
  updateRoadmapStepComponentArrayFromDataArray,
} from '../../utils/AddRoadmapStepsDataUtils';

const DurationModal = (props, ref) => {
  useImperativeHandle(ref, () => ({
    openDurationModal: () => {
      openDurationModal();
    },
  }));

  const sheetRef = useRef();
  const dispatch = useDispatch();

  const customizedHandleComponent = () => (
    <View style={styles.handleComponentConatiner}>
      <View style={styles.dragIcon}>
        <ModalDragRectangle width={'100%'} height={'100%'} />
      </View>
    </View>
  );

  const isModalVisible = useSelector(
    state => state.durationModalVisibleReducer.durationModal.isVisible,
  );
  const stepNumber = useSelector(
    state => state.durationModalVisibleReducer.durationModal.stepNumber,
  );
  const roadmapStepsDataArray = useSelector(
    state => state.addRoadmapStepsDataReducer.roadmapStepsData,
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

  const handleDurationButtonPress = useCallback((durationText) => {
    // Create updated array with new duration value
    const indexOfArrayTobeUpdated = stepNumber;
    const roadmapStepsDataArrayClone = [...roadmapStepsDataArray];
    
    if (!roadmapStepsDataArrayClone[indexOfArrayTobeUpdated]) {
      roadmapStepsDataArrayClone[indexOfArrayTobeUpdated] = {
        stepNo: stepNumber,
        stepTitle: '',
        existingRoadmap: null,
        stepDuration: '',
        stepDurationNumber: null,
        stepDescription: '',
      };
    }
    
    // Update duration in the cloned array
    roadmapStepsDataArrayClone[indexOfArrayTobeUpdated].stepDuration = durationText;
    
    // Update component array and data array with the updated cloned array
    // This function updates both the component array and the data array in Redux
    updateRoadmapStepComponentArrayFromDataArray(
      roadmapStepsDataArrayClone,
      dispatch,
    );
    
    // Close modal and update Redux state
    sheetRef.current?.close();
    const durationModalData = {
      stepNumber: null,
      isVisible: false,
    };
    dispatch(durationModalVisibleAction(durationModalData));
  }, [stepNumber, roadmapStepsDataArray, dispatch]);

  const snapPoints = useMemo(() => ['68%'], []);
  const openDurationModal = useCallback(() => {
    sheetRef.current.present();
  }, []);

  const handleOnClose = () => {
    sheetRef.current.close();
    const durationModalData = {
      stepNumber: null,
      isVisible: false,
    };
    dispatch(durationModalVisibleAction(durationModalData));
  };

  if (isModalVisible) openDurationModal();

  return (
    <BottomSheetModal
      ref={sheetRef}
      index={0}
      snapPoints={snapPoints}
      enablePanDownToClose
      handleComponent={customizedHandleComponent}
      backdropComponent={values => customizedBackdropComponent(values)}
      backgroundComponent={item => bottomSheetBackgroundComponent(item)}
      enableDismissOnClose
      onDismiss={handleOnClose}>
      <View style={styles.bottomSheetModalContainer}>
        <View style={styles.topHeaderContainer}>
          <Text style={styles.topHeaderText}>Select Duration</Text>
          <TouchableOpacity onPress={handleOnClose}>
            <View style={styles.crossIcon}>
              <CrossIconLighter width={'100%'} height={'100%'} />
            </View>
          </TouchableOpacity>
        </View>
        <View style={styles.lineIcon}>
          <ThinLineIcon width={'100%'} height={'100%'} />
        </View>
        <View style={styles.buttonContainer}>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Second')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Second</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Minute')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Minute</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Hour')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Hour</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Day')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Day</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Month')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Month</Text>
            </View>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => handleDurationButtonPress('Year')}>
            <View style={styles.durationButton}>
              <Text style={styles.durationButtonText}>Year</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </BottomSheetModal>
  );
};

export default forwardRef(DurationModal);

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
    marginTop: wp('3.2%'),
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
});
