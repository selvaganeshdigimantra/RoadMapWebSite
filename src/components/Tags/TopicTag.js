import React from 'react';
import {View, Text, TouchableOpacity} from '../../utils/webComponents';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import './Tag.css';

function TopicTag(props) {
  const handleOnPress = () => {
    props.handleParentFn(props.topicItem);
  };

  return (
    <TouchableOpacity onPress={handleOnPress}>
      <View style={styles.container}>
        <Text style={styles.tagTextStyle}>{props.topicItem.name}</Text>
      </View>
    </TouchableOpacity>
  );
}

export default TopicTag;

const styles = {
  container: {
    borderRadius: wp('1.334%'),
    borderWidth: wp('0.266%'),
    borderStyle: 'solid',
    borderColor: Colors.greyTagBorderColor,
    alignSelf: 'flex-start',
    padding: wp('2.134%'),
    marginRight: wp('2.134%'),
    height: wp('10%'),
  },
  tagTextStyle: {
    fontFamily: 'BeVietnamProRegular',
    fontSize: wp('3.2%'),
    color: Colors.blackishGreyShadeButtonColor,
    marginLeft: wp('2.134%'),
    marginRight: wp('2.134%'),
  },
};
