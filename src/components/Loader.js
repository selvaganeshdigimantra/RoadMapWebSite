import React from 'react';
import { StyleSheet, View, ActivityIndicator } from 'react-native';

// custom imports
import Colors from '../utils/Colors';

const Loader = React.memo(() => (
  <View style={[styles.container]}>
    <ActivityIndicator 
        size={60} 
        color={Colors.lightBlueButtonColor} 
        style={styles.activityIndicatorStyle}
    />
  </View>
        

  ));

const styles = StyleSheet.create({
  container: {
    top: 0,
    flex: 1,
    left: 0,
    right: 0,
    bottom: 0,
    elevation: 11,
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'center',
    zIndex: 99,
    opacity: 0.5,
    backgroundColor: 'black'
  },
  activityIndicatorStyle: {
    zIndex: 102,
    opacity: 100
  }
});

export default Loader;
