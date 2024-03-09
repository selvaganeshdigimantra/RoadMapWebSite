import React from 'react';
import { View, StyleSheet, Text } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import SearchIcon from '../../assets/Icons/SearchIcon.svg';
import Colors from '../utils/Colors';
import StaticTag from './Tags/StaticTag';

function SearchResult(props) {
    return (
        <View style={styles.searchResultContainer}>
          <View style={styles.searchIcon}>
            <SearchIcon width='100%' height='100%' />
          </View>
          <View style={styles.searchResultContentContainer}>
            <StaticTag type={props.type} />
            <Text style={styles.textStyle}>How to master DSA</Text>
          </View>
        </View>
    );
}

export default SearchResult;

const styles = StyleSheet.create({

    searchResultContainer: {
      marginTop: wp('5.6%'),
      marginHorizontal: wp('6.4%'),
      height: wp('15.734%'),
      flexDirection: 'row',
      alignItems: 'flex-start',
      borderBottomWidth: wp('0.267%'),
      borderBottomColor: Colors.greySearchResultBorderColor
    },
    searchResultContentContainer: {
      flexDirection: 'column',
    },
    searchIcon: {
      width: wp('6.4%'),
      height: wp('6.4%')
    },
    textStyle: {
      marginLeft: wp('9.067%'),
      marginBottom: wp('2.134%'),
      fontFamily: 'BeVietnamProRegular',
      fontSize: wp('4.267%'),
      color: Colors.blackishGreyShadeButtonColor
    }
});