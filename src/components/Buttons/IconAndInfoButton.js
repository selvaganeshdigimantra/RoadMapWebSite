import React, { useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator, TouchableOpacity } from 'react-native';
import { useFonts } from 'expo-font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';

const BeVietnamProRegularFilePath = require('../../../assets/fonts/BeVietnamPro-Regular.ttf');

function IconAndInfoButton(props) {
  const [fontsLoaded] = useFonts({
    'BeVietnamPro-Regular': BeVietnamProRegularFilePath,
  });

  const [pressed, setPressed] = useState(false);

  if (!fontsLoaded) {
    return (<ActivityIndicator />);
  }

  return (
    <TouchableOpacity
      activeOpacity={1.0} 
      onPress={() => setPressed(!pressed)}
    >
      <View style={styles.container}>
        {pressed ?
          <View style={styles.iconStyle}>
            {props.filledIcon}
          </View>
          :
          <View style={styles.iconStyle}>
            {props.UnfilledIcon}
          </View>}
      
        { props.showNumber ?
          <Text style={styles.numberStyle}>{props.number}</Text>
      :
          <View style={styles.emptyView} />
      }
      </View>
    </TouchableOpacity>
  );
}

export default IconAndInfoButton;

const styles = StyleSheet.create({
  container: {
      borderColor: Colors.grayBorderColor,
      borderWidth: wp('0.267%'),
      borderRadius: wp('1.34%'),
      height: wp('10.67%'),
      flexDirection: 'row',
      alignItems: 'center',
  },
  iconStyle: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginLeft: wp('2.134%')
  },
  numberStyle: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamPro-Regular',
    color: Colors.buttonInfoColor,
    fontWeight: '500',
    marginRight: wp('2.134%'),
    marginLeft: wp('2.134%')
  },
  numberStyleContainer: {
    marginLeft: wp('2.134%'),
    width: wp('%'),
    justifyContent: 'center',
    alignItems: 'center'
  },
  emptyView: {
    marginLeft: wp('2.134%')
  }
});

