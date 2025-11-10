import React from 'react';
import {View, StyleSheet, Text, TouchableOpacity, Image} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import SearchIcon from '../../assets/Icons/Search.png';
import Colors from '../utils/Colors';
import StaticTag from './Tags/StaticTag';

function escapeRegExp(string = '') {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function SearchResult(props) {
  const {result, onPress, showTag = true, highlightText = ''} = props;
  
  // Handle null/undefined result
  if (!result) {
    return null;
  }
  
  const handlePress = () => {
    if (onPress && result) {
      onPress(result);
    }
  };

  const tagType = result?.type === 'category' ? 'topic' : result?.type === 'sub-category' ? 'subTopic' : 'roadmap';

  const title = result?.title || 'How to master DSA';

  const renderTitle = () => {
    const trimmedHighlight = highlightText ? highlightText.trim() : '';

    if (!trimmedHighlight) {
      return title;
    }

    try {
      const regex = new RegExp(`(${escapeRegExp(trimmedHighlight)})`, 'ig');
      const parts = title.split(regex);

      return parts.map((part, index) => {
        if (part.toLowerCase() === trimmedHighlight.toLowerCase()) {
          return (
            <Text key={`highlight-${index}`} style={styles.highlightText}>
              {part}
            </Text>
          );
        }

        return part;
      });
    } catch (error) {
      return title;
    }
  };

  return (
    <View style={styles.searchResultContainer}>
      <TouchableOpacity 
        style={styles.searchResultContent}
        onPress={handlePress}
        activeOpacity={0.7}>
        <View style={styles.searchIconContainer}>
          <Image source={SearchIcon} style={styles.searchIcon} />
        </View>
        <View style={styles.searchResultContentContainer}>
          {showTag && result?.type && (
            <StaticTag type={tagType} />
          )}
          <Text 
            style={[
              styles.textStyle,
              !showTag && styles.suggestedTextStyle
            ]} 
            numberOfLines={1}
            ellipsizeMode="tail">
            {renderTitle()}
          </Text>
        </View>
      </TouchableOpacity>
      <View style={styles.separatorLine} />
    </View>
  );
}

export default SearchResult;

const styles = StyleSheet.create({
  searchResultContainer: {
    marginHorizontal: wp('6.4%'),
  },
  searchResultContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingTop: wp('3.2%'), // 12px top padding
    paddingBottom: wp('3.2%'), // 12px bottom padding
    minHeight: wp('8.933%'),
  },
  separatorLine: {
    height: wp('0.20%'), // 1px high
    backgroundColor: Colors.greyShadeFontColor,
    opacity: 0.3, // 30% opacity for separator line
    // marginLeft: wp('6.4%'), // Start from left edge of text (icon 6.4% + spacing 2.67% = 9.067%)
    // marginRight: -wp('6.4%'), // Extend to right edge (compensate for container's right margin)
  },
  searchResultContentContainer: {
    flex: 1,
    flexDirection: 'column',
    marginTop: wp('1.50%'),
    marginLeft: wp('8.67%'), // 10px spacing from icon
    justifyContent: 'flex-start',
  },
  searchIconContainer: {
    width: wp('6.4%'), // 24px
    height: wp('6.4%'), // 24px
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    width: wp('6.4%'), // 24px
    height: wp('6.4%'), // 24px
    resizeMode: 'contain',
    tintColor: Colors.greyShadeFontColor,
  },
  textStyle: {
    marginTop: wp('1.067%'), // 4px spacing from tag (only when tag is shown)
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('4.267%'), // 16px
    color: Colors.blackShadeFontColor,
    fontWeight: '400',
    lineHeight: wp('4.267%'), // 16px line height (100%)
    letterSpacing: -0.32,
  },
  highlightText: {
    fontFamily: 'BeVietnamProSemiBold',
    fontWeight: '600',
  },
  suggestedTextStyle: {
    marginTop: 0, // No top margin for suggested roadmaps (no tag)
  },
});
