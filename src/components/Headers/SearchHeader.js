import React, { useState, useRef, useEffect, useCallback } from 'react';
import { View, SafeAreaView, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import BackArrow from '../../../assets/Icons/BlueBackArrowIcon.svg';
import Colors from '../../utils/Colors';

function SearchHeader(props) {

    const [searchedText, setSearchedText] = useState('');
    const inputRef = useRef(null);

    const handleSearchedTextChange = useCallback((newText) => {
      setSearchedText(newText);
      props.onSearchedTextChange(newText);
    }, [setSearchedText]);

    useEffect(() => {
      // Focus on the TextInput when the component mounts
      inputRef.current.focus();
    }, []);
    
    return (
      <SafeAreaView>
        <View style={styles.shadowContainer}>
          <View style={styles.headerContainer}>
            <View style={styles.contentContainer}>
              <TouchableOpacity onPress={() => props.navigation.goBack()} activeOpacity={1.0}>
                <View style={styles.BackArrowIcon}>
                  <BackArrow width={'100%'} height={'100%'}/>
                </View>
              </TouchableOpacity>
              <View style={styles.inputTextContainer}>
                <TextInput 
                  style={styles.searchTextInput} 
                  placeholder='Search for roadmaps or topics'
                  placeholderTextColor={Colors.greyShadeFontColor}
                  selectionColor={Colors.blueLinkButtonColor}
                  onChangeText={handleSearchedTextChange}
                  ref={inputRef}/>
              </View>
            </View>
          </View>
        </View>
      </SafeAreaView>
    );
}

export default SearchHeader;

const styles = StyleSheet.create({

    //TODO - check ShadowOffset height in iPhone, already checked in iPad 
    shadowContainer: {  
      blackShadeShadowColor: Colors.blackShadowColor,
      shadowOffset: { width: 0, height: 5 },
      shadowOpacity: 0.1,
      backgroundColor: Colors.blackShadowColor,
      elevation: 12,
      shadowRadius: 5,
      zIndex: 1000
    },
    headerContainer: {
        height: wp('22.4%'),
        backgroundColor: Colors.whiteBackgroundColor,
        flexDirection: 'row',
        alignItems: 'center'
    },
    contentContainer: {
        flexDirection: 'row',
        alignItems: 'center'
    },
    BackArrowIcon: {
      width: wp('6.4%'),
      height: wp('6.4%'),
      marginLeft: wp('6.4%'),
    },
    inputTextContainer: {
      color: Colors.greyShadeFontColor,
      backgroundColor: Colors.lightGreyBackgroundColor,
      height: wp('14.933%'),
      marginLeft: wp('2.133%'),
      flexDirection: 'row',
      alignItems: 'center'
    },
    searchTextInput: {
      marginLeft: wp('5.067%'),
      fontSize: wp('4.2667%'),
      fontFamily: 'BeVietnamProRegular',
      color: Colors.blackShadeFontColor,
      width: wp('70%')
    }
});