import React from 'react';
import {View, Text, TouchableOpacity} from '../utils/webComponents';
import {wp} from '../utils/responsive';
import CategoriesFrame from '../../assets/Icons/CategoriesFrame.png';
import Colors from '../utils/Colors';
import './CategoryChip.css';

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
      style={[
        styles.container,
        isSelected && styles.selectedContainer,
      ]}>
      <img
        src={CategoriesFrame}
        alt="Category"
        style={[
          styles.icon,
          isSelected && styles.selectedIcon,
        ]}
      />
      <Text
        style={[
          styles.text,
          isSelected && styles.selectedText,
        ]}>
        {category?.name || category}
      </Text>
    </TouchableOpacity>
  );
}

export default CategoryChip;

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: wp('3.2%'),
    paddingRight: wp('3.2%'),
    paddingTop: wp('2.134%'),
    paddingBottom: wp('2.134%'),
    borderRadius: wp('5.334%'),
    borderWidth: wp('0.267%'),
    borderStyle: 'solid',
    borderColor: Colors.greyTagBorderColor,
    backgroundColor: Colors.whiteBackgroundColor,
    marginRight: wp('2.134%'),
    marginBottom: wp('2.134%'),
    minHeight: wp('9.067%'),
    gap: wp('2.134%'),
  },
  selectedContainer: {
    backgroundColor: Colors.blueLinkButtonColor,
    borderColor: Colors.blueLinkButtonColor,
  },
  icon: {
    width: wp('4.8%'),
    height: wp('4.8%'),
    objectFit: 'contain',
  },
  selectedIcon: {
    filter: 'brightness(0) invert(1)',
  },
  text: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.734%'),
    color: Colors.blackishGreyShadeButtonColor,
    fontWeight: '400',
    letterSpacing: wp('-0.2%'),
    lineHeight: wp('4.267%'),
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  selectedText: {
    color: Colors.whiteBackgroundColor,
  },
};
