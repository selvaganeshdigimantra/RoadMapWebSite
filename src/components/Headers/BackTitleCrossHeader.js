import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  StyleSheet,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import BackArrowIcon from '../../../assets/Icons/BackArrowIcon.svg';
import CrossIcon from '../../../assets/Icons/CrossIcon.svg';

const BackTitleCrossHeader = ({
  isBackArrowVisible,
  title,
  onCrossPress,
  navigation,
  onBackPress,
}) => {
  return (
    <SafeAreaView>
      <View style={styles.container}>
        <StatusBar
          backgroundColor={Colors.whiteBackgroundColor}
          barStyle="dark-content"
        />
        <View style={styles.contentContainer}>
          {isBackArrowVisible && (
            <TouchableOpacity
              onPress={() =>
                onBackPress ? onBackPress() : navigation.goBack()
              }
              activeOpacity={1.0}>
              <View style={styles.backArrowIcon}>
                <BackArrowIcon width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          )}
          {!isBackArrowVisible && title && <View style={styles.marginLeft} />}
          {title && (
            <View style={styles.titleContainer}>
              <Text style={styles.titleText}>{title}</Text>
            </View>
          )}
          <TouchableOpacity
            onPress={() =>
              onCrossPress ? onCrossPress() : navigation.goBack()
            }
            activeOpacity={1.0}>
            <View style={styles.crossIcon}>
              <CrossIcon width={'100%'} height={'100%'} />
            </View>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    height: wp('14.4%'),
    width: wp('100%'),
    backgroundColor: Colors.whiteBackgroundColor,
    justifyContent: 'center',
  },
  backArrowIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginLeft: wp('6.4%'),
  },
  contentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: wp('100%'),
  },
  titleContainer: {
    flex: 1,
    alignItems: 'flex-start',
    marginLeft: wp('2%'),
  },
  titleText: {
    fontSize: wp('4.3%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginRight: wp('6.4%'),
  },
  marginLeft: {
    marginLeft: wp('6.4%'),
  },
});

export default BackTitleCrossHeader;
