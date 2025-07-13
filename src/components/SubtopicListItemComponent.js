import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {
  widthPercentageToDP as wp,
  heightPercentageToDP as hp,
} from 'react-native-responsive-screen';
import CheckedCheckBoxIcon from '../../assets/Icons/CheckedCheckBoxIcon.svg';
import UnCheckedCheckBoxIcon from '../../assets/Icons/UnCheckedCheckBoxIcon.svg';
import Colors from '../utils/Colors';

function SubTopicListItemComponent(props) {
  const handleToggle = (index, isChecked) => {
    props.handleParentFn(index, isChecked);
  };
  return props.subTopicItems && props.subTopicItems.length > 0 ? (
    props.subTopicItems.map((item, index) => (
      <TouchableOpacity
        key={item.id.toString()}
        activeOpacity={1.0}
        onPress={() => handleToggle(index, item.isChecked)}>
        <View style={styles.innerOuterTopicListBox} key={item.id.toString()}>
          <View style={styles.innerTopicListBox}>
            <View style={styles.topicTextContainer}>
              <Text
                style={[
                  styles.topicText,
                  item.isChecked
                    ? {
                        fontFamily: 'BeVietnamProSemiBold',
                        color: Colors.blackShadeFontColor,
                      }
                    : null,
                ]}>
                {item.name}
              </Text>
            </View>
            <View style={styles.checkBoxContainer}>
              {item.isChecked ? (
                <View style={styles.checkboxIcon}>
                  <CheckedCheckBoxIcon width={'100%'} height={'100%'} />
                </View>
              ) : (
                <View style={styles.checkboxIcon}>
                  <UnCheckedCheckBoxIcon width={'100%'} height={'100%'} />
                </View>
              )}
            </View>
          </View>
          <View style={styles.innerTopicListGapBox} />
        </View>
      </TouchableOpacity>
    ))
  ) : (
    <View style={styles.noItemsContainer}>
      <Text style={styles.noItemsText}>No Subtopics found</Text>
    </View>
  );
}

export default SubTopicListItemComponent;

const styles = StyleSheet.create({
  outerTopicListBox: {
    marginTop: wp('6.4%'),
  },
  innerOuterTopicListBox: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: wp('6.4%'),
  },
  innerTopicListBox: {
    flexDirection: 'row',
    marginHorizontal: wp('3.1%'),
  },
  topicTextContainer: {
    width: '100%',
    justifyContent: 'center',
  },
  topicText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.733%'),
    color: Colors.blackishGreyShadeButtonColor,
    textAlign: 'justify',
  },
  innerTopicListGapBox: {
    height: wp('4.266%'),
  },
  checkbox: {
    width: wp('1%'),
  },
  checkboxIcon: {
    width: wp('5.333%'),
    height: wp('5.333%'),
  },
  scrollViewStyle: {
    height: hp('45%'),
  },
  noItemsContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: wp('6.4%'),
  },
  noItemsText: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.733%'),
  },
});
