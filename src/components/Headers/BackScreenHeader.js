import React from 'react';
import { View, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import BackArrowIcon from '../../../assets/Icons/BackArrowIcon.svg';
import ThreeDots from '../../../assets/Icons/ThreeDots.svg';

function BackScreenHeader(props) {
  return (
    <SafeAreaView>
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <StatusBar
            backgroundColor={Colors.whiteBackgroundColor}
            barStyle="dark-content"
          />
          <View style={styles.contentContainer}>
            <TouchableOpacity onPress={() => props.navigation.goBack()} activeOpacity={1.0}>
              <View style={styles.BackArrowIcon}>
                <BackArrowIcon
                  width={'100%'}
                  height={'100%'}
                />
              </View>
            </TouchableOpacity>
            <ThreeDots
              style={styles.threeDotsIcons} 
              width={wp('6.4')} 
              height={wp('6.4')} 
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default BackScreenHeader;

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
    container: {
        height: wp('14.4%'),
        width: wp('100%'),
        backgroundColor: Colors.whiteBackgroundColor,
        justifyContent: 'center',
    },
    BackArrowIcon: {
        width: wp('6.4'),
        height: wp('6.4%'),
        marginLeft: wp('6.4%'),
    },
    FilterIcon: {
        width: wp('6.4%'),
        height: wp('6.4%'),
        marginRight: wp('6.4%'),
    },
    contentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: wp('100%')
    },
    SortIcon: {
        width: wp('6.4%'),
        height: wp('6.4%'),
        marginRight: wp('4.267%'),
    },
    IconsContainer: {
        flexDirection: 'row'
    },
    threeDotsIcons: {
        marginRight: wp('4.267%')
    }

});

