import React, {useState, useEffect} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import CrossIcon from '../../../assets/Icons/CrossIcon.svg';

function SubtopicTag(props) {
  const [pressed, setPressed] = useState(props.isChecked);

  useEffect(() => {
    setPressed(props.isChecked);
  }, [props.isChecked]);

  const handleOnPress = () => {
    setPressed(!pressed);
    props.handleParentFn(props.item, !pressed);
  };

  return (
    <TouchableOpacity onPress={handleOnPress} activeOpacity={1.0}>
      <View
        style={[
          styles.container,
          pressed
            ? {borderColor: Colors.darkGreyFontColor}
            : {borderColor: Colors.greyTagBorderColor},
        ]}>
        <Text
          style={[
            styles.tagTextStyle,
            pressed
              ? {
                  fontFamily: 'BeVietnamProSemiBold',
                  color: Colors.blackShadeFontColor,
                }
              : {
                  fontFamily: 'BeVietnamProRegular',
                  color: Colors.blackishGreyShadeButtonColor,
                },
          ]}>
          {props.subtopicName}
        </Text>
        {pressed ? (
          <View style={styles.crossIcon}>
            <CrossIcon width={'100%'} height={'100%'} />
          </View>
        ) : (
          <View />
        )}
      </View>
    </TouchableOpacity>
  );
}

export default SubtopicTag;

const styles = StyleSheet.create({
  container: {
    borderRadius: wp('5.3334%'),
    borderWidth: wp('0.266%'),
    borderColor: Colors.greyTagBorderColor,
    alignSelf: 'flex-start',
    padding: wp('2.134%'),
    marginRight: wp('2.134%'),
    height: wp('8.3%'),
    flexDirection: 'row',
  },

  tagTextStyle: {
    fontSize: wp('3.2%'),
    marginLeft: wp('1.5%'),
    marginRight: wp('1.5%'),
    marginTop: -wp('1%'),
  },

  crossIcon: {
    height: wp('3.2%'),
    width: wp('3.2%'),
    marginTop: wp('0.2%'),
  },
});
