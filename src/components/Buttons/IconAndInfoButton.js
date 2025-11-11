import React, {useState} from 'react';
import {View, StyleSheet, Text, TouchableOpacity} from 'react-native';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';

function IconAndInfoButton(props) {
  const [pressed, setPressed] = useState(false);

  const handlePress = () => {
    if (props.disabled) {
      return;
    }

    if (props.onPress) {
      props.onPress();
    } else {
      setPressed(!pressed);
    }
  };

  const isFilled =
    typeof props.isFilled === 'boolean' ? props.isFilled : pressed;

  const displayNumber =
    typeof props.number === 'number' ? props.number : Number(props.number) || 0;

  return (
    <TouchableOpacity activeOpacity={props.disabled ? 1 : 1.0} onPress={handlePress}>
      <View style={[styles.container, props.disabled && styles.disabledContainer]}>
        {isFilled ? (
          <View style={styles.iconStyle}>{props.filledIcon}</View>
        ) : (
          <View style={styles.iconStyle}>{props.UnfilledIcon}</View>
        )}

        {props.showNumber ? (
          <Text style={styles.numberStyle}>{displayNumber}</Text>
        ) : (
          <View style={styles.emptyView} />
        )}
      </View>
    </TouchableOpacity>
  );
}

export default IconAndInfoButton;

const styles = StyleSheet.create({
  container: {
    borderColor: Colors.greyBorderColor,
    borderWidth: wp('0.267%'),
    borderRadius: wp('1.34%'),
    height: wp('10.67%'),
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconStyle: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginLeft: wp('2.134%'),
  },
  numberStyle: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackishGreyShadeButtonColor,
    fontWeight: '500',
    marginRight: wp('2.134%'),
    marginLeft: wp('2.134%'),
  },
  numberStyleContainer: {
    marginLeft: wp('2.134%'),
    width: wp('%'),
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyView: {
    marginLeft: wp('2.134%'),
  },
  disabledContainer: {
    opacity: 0.6,
  },
});
