import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../utils/Colors';

const MarkdownToolbar = ({onBold, onItalic, onLink}) => {
  return (
    <View style={styles.toolbarContainer}>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Bold</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onBold}
          activeOpacity={0.7}>
          <Text style={styles.toolbarButtonText}>B</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Italic</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onItalic}
          activeOpacity={0.7}>
          <Text style={[styles.toolbarButtonText, styles.italicText]}>I</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Link</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onLink}
          activeOpacity={0.7}>
          <Text style={styles.toolbarButtonText}>🔗</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  toolbarContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingVertical: wp('2%'),
    paddingHorizontal: wp('2%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderTopLeftRadius: wp('1.334%'),
    borderTopRightRadius: wp('1.334%'),
    borderBottomWidth: 1,
    borderBottomColor: Colors.greyBorderColor || '#E0E0E0',
  },
  toolbarItem: {
    alignItems: 'center',
    marginRight: wp('3%'),
  },
  toolbarLabel: {
    fontSize: wp('2.5%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    marginBottom: wp('1%'),
  },
  toolbarButton: {
    width: wp('8%'),
    height: wp('8%'),
    borderRadius: wp('1%'),
    backgroundColor: Colors.whiteBackgroundColor,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.greyBorderColor || '#E0E0E0',
  },
  toolbarButtonText: {
    fontSize: wp('4.5%'),
    fontFamily: 'BeVietnamProSemiBold',
    color: Colors.blackShadeFontColor,
    fontWeight: 'bold',
  },
  italicText: {
    fontStyle: 'italic',
    fontWeight: 'normal',
  },
});

export default MarkdownToolbar;

