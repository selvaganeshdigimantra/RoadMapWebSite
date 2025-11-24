import React, {useState, useRef, useEffect, useCallback} from 'react';
import {
  View,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Image,
} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import BackArrow from '../../../assets/Icons/BlueBackArrowIcon.svg';
import Colors from '../../utils/Colors';

function SearchHeader(props) {
  const [searchedText, setSearchedText] = useState(props.initialValue || '');
  const inputRef = useRef(null);

  const handleSearchedTextChange = useCallback(
    newText => {
      setSearchedText(newText);
      if (props.onSearchedTextChange) {
        props.onSearchedTextChange(newText);
      }
    },
    [props],
  );

  // Update local state when prop changes
  useEffect(() => {
    if (props.initialValue !== undefined) {
      setSearchedText(props.initialValue);
    }
  }, [props.initialValue]);

  useEffect(() => {
    // Focus on the TextInput when the component mounts
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, []);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => props.navigation.goBack()}
          activeOpacity={1.0}
          style={styles.backButton}>
          <View style={styles.BackArrowIcon}>
            <BackArrow width={'100%'} height={'100%'} />
          </View>
        </TouchableOpacity>
        <View style={styles.inputTextContainer}>
          <TextInput
            style={styles.searchTextInput}
            placeholder={props.placeholder || "Search for roadmaps or topics"}
            placeholderTextColor={Colors.greyShadeFontColor}
            selectionColor={Colors.blueLinkButtonColor}
            onChangeText={handleSearchedTextChange}
            value={searchedText}
            ref={inputRef}
          />
        </View>
      </View>
    </SafeAreaView>
  );
}

export default SearchHeader;

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: Colors.whiteBackgroundColor,
  },
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: wp('6.4%'),
    paddingVertical: wp('4%'),
    backgroundColor: Colors.whiteBackgroundColor,
  },
  backButton: {
    marginRight: wp('2.133%'),
  },
  BackArrowIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  inputTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.lightGreyBackgroundColor,
    height: wp('14.933%'), // ~56px height
    borderRadius: wp('2%'), // ~8px border radius
    paddingHorizontal: wp('4.267%'), // ~16px horizontal padding
    marginLeft: wp('2.133%'), // ~8px margin from back button
  },
  searchTextInput: {
    flex: 1,
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackShadeFontColor,
    padding: 0,
    height: '100%',
  },
});
