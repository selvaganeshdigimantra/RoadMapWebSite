import React, {useState} from 'react';
import {View, StyleSheet, TextInput} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import SearchIcon from '../../assets/Icons/SearchIcon.svg';
import Colors from '../utils/Colors';
import ScreenNames from '../../Constant/ScreenNames';

function Search(props) {
  const [text, setText] = useState('');

  const handleOnChange = inputText => {
    setText(inputText);
    if (typeof props.handleParentFn === 'function') {
      props.handleParentFn(inputText);
    }
  };

  return (
    <View style={styles.searchTextInputView} pointerEvents={props.editable === false ? 'box-none' : 'auto'}>
      <View
        style={[
          styles.searchTextInputInnerView,
          {
            marginLeft: wp(`${props.marginLeft}`),
            marginRight: wp(`${props.marginRight}`),
            marginTop: wp(`${props.marginTop}`),
          },
        ]}>
        <View style={styles.searchIcon}>
          <SearchIcon width="100%" height="100%" />
        </View>
        <TextInput
          style={styles.searchTextInput}
          selectionColor={Colors.greyShadeFontColor}
          placeholder={props.placeholder}
          value={text}
          onChangeText={handleOnChange}
          editable={props.editable !== false}
          pointerEvents={props.editable === false ? 'none' : 'auto'}
          onFocus={() => {
            if (props?.disableOnFocusNavigation) {
              return;
            }

            if (props?.navigation?.navigate) {
              props.navigation.navigate(ScreenNames.SearchScreen);
            }
          }}
        />
      </View>
    </View>
  );
}

export default Search;

const styles = StyleSheet.create({
  searchTextInputView: {
    justifyContent: 'center',
  },
  searchTextInputInnerView: {
    height: wp('14.934%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  searchIcon: {
    marginLeft: wp('4.267%'),
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
  searchTextInput: {
    marginLeft: wp('3%'),
    fontSize: wp('4.2667%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.greyShadeFontColor,
    width: wp('70%'),
  },
});
