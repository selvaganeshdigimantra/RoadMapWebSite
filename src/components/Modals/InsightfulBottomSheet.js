import React, {useRef, useMemo, useCallback, useEffect} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import {
  BottomSheetBackdrop,
  BottomSheetView,
  BottomSheetFlatList,
} from '@gorhom/bottom-sheet';
import CustomBottomSheetModal from './custom-bottom-sheet-modal';
import Colors from '../../utils/Colors';
import ModalDragRectangle from '../../../assets/Icons/ModalDragRectangleIcon.svg';
import CrossIconLighter from '../../../assets/Icons/CrossLighterIcon.svg';
import ThinLineIcon from '../../../assets/Icons/ThinLineIcon.svg';
import ProfileIcon from '../../Icons/ProfileIcon';

// Hardcoded data matching Figma design
const INSIGHTFUL_USERS = [
  {
    id: 1,
    name: 'John Doe',
    headline: 'Software Engineer @ Dunout',
  },
  {
    id: 2,
    name: 'Wade Warren',
    headline: 'Design @ Google',
  },
  {
    id: 3,
    name: 'Ronald Richards',
    headline: 'Product @ Yahoo!',
  },
  {
    id: 4,
    name: 'Theresa Webb',
    headline: 'Product @ Twitch',
  },
  {
    id: 5,
    name: 'Ralph Edwards',
    headline: 'Marketing @ Google',
  },
  {
    id: 6,
    name: 'Kristin Watson',
    headline: 'Talent Acquisition @ Meta',
  },
];

const InsightfulBottomSheet = ({
  visible,
  onClose,
}) => {
  const sheetRef = useRef();
  const snapPoints = useMemo(() => ['85%'], []);

  const customizedHandleComponent = useCallback(
    () => (
      <View style={styles.handleComponentContainer}>
        <View style={styles.dragIcon}>
          <ModalDragRectangle width={'100%'} height={'100%'} />
        </View>
      </View>
    ),
    [],
  );

  const customizedBackdropComponent = useCallback(
    values => (
      <BottomSheetBackdrop
        {...values}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    [],
  );

  const customBackgroundComponent = useCallback(
    ({style}) => <View style={[styles.bottomSheetBackground, style]} />,
    [],
  );

  const renderUser = useCallback(
    ({item}) => {
      return (
        <View style={styles.userContainer}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <ProfileIcon
                width={'100%'}
                height={'100%'}
                color={Colors.greyShadeFontColor}
              />
            </View>
          </View>
          <View style={styles.userInfo}>
            <Text style={styles.userName} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.userHeadline} numberOfLines={1}>
              {item.headline}
            </Text>
          </View>
        </View>
      );
    },
    [],
  );

  useEffect(() => {
    if (visible) {
      sheetRef.current?.present();
    } else {
      sheetRef.current?.close();
    }
  }, [visible]);

  return (
    <CustomBottomSheetModal
      bottomSheetRef={sheetRef}
      snapPoints={snapPoints}
      handleComponent={customizedHandleComponent}
      backdropComponent={customizedBackdropComponent}
      backgroundComponent={customBackgroundComponent}
      handleHeight={wp('8%')}
      onDismiss={onClose}>
      <BottomSheetView style={styles.mainContainer}>
        <View style={styles.headerContainerWrapper}>
          <View style={styles.headerContainer}>
            <Text style={styles.headerTitle}>Found insightful by</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <View style={styles.crossIcon}>
                <CrossIconLighter width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>

          <View style={styles.lineIcon}>
            <ThinLineIcon width={'100%'} height={'100%'} />
          </View>
        </View>

        <View style={styles.contentContainer}>
          <BottomSheetFlatList
            data={INSIGHTFUL_USERS}
            renderItem={renderUser}
            keyExtractor={item => item.id.toString()}
            showsVerticalScrollIndicator={false}
            style={styles.usersList}
            contentContainerStyle={styles.usersListContent}
          />
        </View>
      </BottomSheetView>
    </CustomBottomSheetModal>
  );
};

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
  bottomSheetBackground: {
    backgroundColor: Colors.whiteBackgroundColor,
    borderTopLeftRadius: wp('5.3334%'),
    borderTopRightRadius: wp('5.3334%'),
    overflow: 'hidden',
  },
  mainContainer: {
    flex: 1,
    backgroundColor: Colors.whiteBackgroundColor,
  },
  headerContainerWrapper: {
    display: 'flex',
    alignItems: 'center',
  },
  headerContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: wp('3.5%'),
    paddingBottom: wp('2%'),
    paddingHorizontal: wp('6%'),
    width: wp('100%'),
  },
  headerTitle: {
    fontSize: wp('4.8%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  closeButton: {
    padding: wp('1%'),
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  lineIcon: {
    width: wp('100%'),
    height: 1,
    marginBottom: wp('4%'),
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: wp('6.4%'),
  },
  usersList: {
    flex: 1,
  },
  usersListContent: {
    paddingBottom: wp('4%'),
  },
  userContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: wp('4%'),
  },
  avatarContainer: {
    marginRight: wp('3%'),
  },
  avatar: {
    width: wp('10.67%'),
    height: wp('10.67%'),
    borderRadius: wp('5.33%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    padding: wp('3%'),
  },
  userInfo: {
    flex: 1,
  },
  userName: {
    fontSize: wp('4.267%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    marginBottom: wp('0.5%'),
  },
  userHeadline: {
    fontSize: wp('3.733%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
  },
});

export default InsightfulBottomSheet;

