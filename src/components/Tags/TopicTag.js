import React from 'react';
import { View, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';


function TopicTag(props) {
  const handleOnPress = () => {
    props.handleParentFn(props.topicItem);
  };

  return (
    <TouchableOpacity 
      onPress={handleOnPress} 
      activeOpacity={1.0} 
    >
      <View style={styles.container}>
        <Text style={styles.tagTextStyle}>{props.topicItem.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default TopicTag;

const styles = StyleSheet.create({
  container: {
    borderRadius: wp('1.334%'),
    borderWidth: wp('0.266%'),
    borderColor: Colors.greyTagBorderColor,
    alignSelf: 'flex-start',
    padding: wp('2.134%'),
    marginRight: wp('2.134%'),
    height: wp('10%')
    },
    
  tagTextStyle: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.2%'),
    color: Colors.blackishGreyShadeButtonColor,
    marginLeft: wp('2.134%'),
    marginRight: wp('2.134%')
  }
  
});

