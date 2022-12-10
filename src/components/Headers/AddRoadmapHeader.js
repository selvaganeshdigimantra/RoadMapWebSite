import React from 'react';
import { useSelector } from 'react-redux';
import { View, StyleSheet, StatusBar, SafeAreaView, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import BackCrossIcon from '../../../assets/Icons/BackScreenCrossIcon.svg';

function AddRoadmapHeader(props) {
  const isModalVisible = useSelector(state => state.durationModalVisibleReducer);
  const statusBarColor = 
    isModalVisible.durationModal.isVisible ? 'rgba(0,0,0,0.5)' : Colors.whiteBackgroundColor;
  
  //TODO BackCrossIcon not functioning properly 
  return (
    <SafeAreaView >
      {StatusBar.setBackgroundColor(statusBarColor, true) }
      <StatusBar           
            barStyle="dark-content"
      />
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            <TouchableOpacity onPress={() => props.navigation.navigate('HomeScreen')} >
              <View style={styles.crossIcon} >
                <BackCrossIcon
                  width={'100%'}
                  height={'100%'}
                />  
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default AddRoadmapHeader;

const styles = StyleSheet.create({
    //TODO - check ShadowOffset height in iPhone, already checked in iPad 
    shadowContainer: {  
        blackShadeShadowColor: Colors.blackShadowColor,
        shadowOffset: { width: 0, height: 5 },
        shadowOpacity: 0.1,
        backgroundColor: Colors.blackShadowColor,
        elevation: 12,
        shadowRadius: 5,
        zIndex: 1000,
    },
    container: {
        height: wp('14.4%'),
        width: wp('100%'),
        backgroundColor: Colors.whiteBackgroundColor,
        justifyContent: 'center',
    },
    crossIcon: {
        width: wp('6.4'),
        height: wp('6.4%'),
        marginLeft: wp('6.4%')
    },
    contentContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        width: wp('100%'),
    },
    SortIcon: {
        width: wp('6.4%'),
        height: wp('6.4%'),
        marginRight: wp('4.267%'),
    },
    IconsContainer: {
        flexDirection: 'row'
    }
    
});

