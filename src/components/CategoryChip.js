import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity, Image} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import CategoriesFrame from '../../assets/Icons/CategoriesFrame.png';
import Colors from '../utils/Colors';

function CategoryChip(props) {
  const {category, isSelected = false, onPress} = props;

  const handlePress = () => {
    if (onPress) {
      onPress(category);
    }
  };

  return (
    <TouchableOpacity
      onPress={handlePress}
      activeOpacity={0.7}
      style={[
        styles.container,
        isSelected && styles.selectedContainer,
      ]}>
      <Image
        source={CategoriesFrame}
        style={[
          styles.icon,
          isSelected && styles.selectedIcon,
        ]}
        resizeMode="contain"
      />
      <Text
        style={[
          styles.text,
          isSelected && styles.selectedText,
        ]}
        numberOfLines={1}>
        {category?.name || category}
      </Text>
    </TouchableOpacity>
  );
}

export default CategoryChip;

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('3.2%'), // 12px
    paddingVertical: wp('2.134%'), // 8px
    borderRadius: wp('5.334%'), // 20px border radius
    borderWidth: wp('0.267%'), // 1px
    borderColor: Colors.greyTagBorderColor,
    backgroundColor: Colors.whiteBackgroundColor,
    marginRight: wp('2.134%'), // 8px right margin
    marginBottom: wp('2.134%'), // 8px bottom margin for wrapping
    minHeight: wp('9.067%'), // 34px (Hug height)
    gap: wp('2.134%'), // 8px gap between icon and text
  },
  selectedContainer: {
    backgroundColor: Colors.blueLinkButtonColor,
    borderColor: Colors.blueLinkButtonColor,
  },
  icon: {
    width: wp('4.8%'), // 18px
    height: wp('4.8%'), // 18px
    // No tintColor to preserve blue color from CategoriesFrame.png
  },
  selectedIcon: {
    tintColor: Colors.whiteBackgroundColor, // Only apply tint when selected
  },
  text: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.734%'), // 14px
    color: Colors.blackishGreyShadeButtonColor,
    fontWeight: '400',
    letterSpacing: wp('-0.2%'),
    lineHeight: wp('4.267%'), // ~16px line height
  },
  selectedText: {
    color: Colors.whiteBackgroundColor,
  },
});

