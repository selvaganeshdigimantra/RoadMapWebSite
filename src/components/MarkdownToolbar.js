import React from 'react';
import {View, Text, TouchableOpacity} from '../utils/webComponents';
import {wp} from '../utils/responsive';
import Colors from '../utils/Colors';
import './MarkdownToolbar.css';

const MarkdownToolbar = ({onBold, onItalic, onLink}) => {
  return (
    <View style={styles.toolbarContainer}>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Bold</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onBold}>
          <Text style={styles.toolbarButtonText}>B</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Italic</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onItalic}>
          <Text style={[styles.toolbarButtonText, styles.italicText]}>I</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.toolbarItem}>
        <Text style={styles.toolbarLabel}>Link</Text>
        <TouchableOpacity
          style={styles.toolbarButton}
          onPress={onLink}>
          <Text style={styles.toolbarButtonText}>🔗</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = {
  toolbarContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingTop: wp('2%'),
    paddingBottom: wp('2%'),
    paddingLeft: wp('2%'),
    paddingRight: wp('2%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderTopLeftRadius: wp('1.334%'),
    borderTopRightRadius: wp('1.334%'),
    borderBottomWidth: '1px',
    borderBottomStyle: 'solid',
    borderBottomColor: Colors.greyBorderColor || '#E0E0E0',
  },
  toolbarItem: {
    display: 'flex',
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
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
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
};

export default MarkdownToolbar;
