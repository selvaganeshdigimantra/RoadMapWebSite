import React from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { useFonts } from 'expo-font';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';

//This screen content is temporary as now, will change later
const BeVietnamProRegularFilePath = require('../Tags/TopicTag');

function TopicTag(props) {
  const [fontsLoaded] = useFonts({
    'BeVietnamPro-Regular': BeVietnamProRegularFilePath
  });

  if (!fontsLoaded) {
    return (<ActivityIndicator />);
  } 

  return (
    <View style={styles.container}>
      <Text style={styles.tagTextStyle}>{props.topicName}</Text>
    </View>
  );
}

export default TopicTag;

const styles = StyleSheet.create({
  container: {
    borderRadius: wp('1.334%'),
    borderWidth: wp('0.266%'),
    borderColor: Colors.grayTagBorderColor,
    alignSelf: 'flex-start',
    padding: wp('2.134%'),
    marginRight: wp('2.134%')
    },
    
  tagTextStyle: {
    fontFamily: 'BeVietnamPro-Regular',
    fontSize: wp('3.2%'),
    color: Colors.buttonInfoColor,
    marginLeft: wp('2.134%'),
    marginRight: wp('2.134%')
  }
  
});

