import React, {useState} from 'react';
import {View, TextInput} from '../utils/webComponents';
import {wp} from '../utils/responsive';
import SearchIcon from '../../assets/Icons/SearchIcon.svg';
import Colors from '../utils/Colors';
import ScreenNames from '../../Constant/ScreenNames';
import './SearchComponent.css';

function Search(props) {
  const [text, setText] = useState('');

  const handleOnChange = (e) => {
    const inputText = e.target.value;
    setText(inputText);
    if (typeof props.handleParentFn === 'function') {
      props.handleParentFn(inputText);
    }
  };

  return (
    <View style={styles.searchTextInputView}>
      <View
        style={{
          ...styles.searchTextInputInnerView,
          marginLeft: props.marginLeft ? wp(props.marginLeft) : 0,
          marginRight: props.marginRight ? wp(props.marginRight) : 0,
          marginTop: props.marginTop ? wp(props.marginTop) : 0,
        }}>
        <View style={styles.searchIcon}>
          <SearchIcon width="100%" height="100%" />
        </View>
        <TextInput
          type="text"
          style={styles.searchTextInput}
          placeholder={props.placeholder}
          value={text}
          onChange={handleOnChange}
          disabled={props.editable === false}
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

const styles = {
  searchTextInputView: {
    display: 'flex',
    justifyContent: 'center',
  },
  searchTextInputInnerView: {
    height: wp('14.934%'),
    backgroundColor: Colors.lightGreyBackgroundColor,
    borderRadius: wp('1.334%'),
    display: 'flex',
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
    border: 'none',
    outline: 'none',
    background: 'transparent',
  },
};
