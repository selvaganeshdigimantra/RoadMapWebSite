import React, {useState} from 'react';
import {View, Text, TouchableOpacity} from '../../utils/webComponents';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import './IconAndInfoButton.css';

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

  const handleNumberPress = (e) => {
    e.stopPropagation();
    if (props.disabled) {
      return;
    }

    if (props.onNumberPress) {
      props.onNumberPress();
    }
  };

  const isFilled =
    typeof props.isFilled === 'boolean' ? props.isFilled : pressed;

  const displayNumber =
    typeof props.number === 'number' ? props.number : Number(props.number) || 0;

  return (
    <View style={[styles.container, props.disabled && styles.disabledContainer]}>
      <TouchableOpacity 
        onPress={handlePress}
        style={styles.iconTouchable}>
        {isFilled ? (
          <View style={styles.iconStyle}>{props.filledIcon}</View>
        ) : (
          <View style={styles.iconStyle}>{props.UnfilledIcon}</View>
        )}
      </TouchableOpacity>

      {props.showNumber ? (
        props.onNumberPress ? (
          <TouchableOpacity 
            onPress={handleNumberPress}
            style={styles.numberTouchable}>
            <Text style={styles.numberStyle}>{displayNumber}</Text>
          </TouchableOpacity>
        ) : (
          <Text style={styles.numberStyle}>{displayNumber}</Text>
        )
      ) : (
        <View style={styles.emptyView} />
      )}
    </View>
  );
}

export default IconAndInfoButton;

const styles = {
  container: {
    borderColor: Colors.greyBorderColor,
    borderWidth: wp('0.267%'),
    borderStyle: 'solid',
    borderRadius: wp('1.34%'),
    height: wp('10.67%'),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconTouchable: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconStyle: {
    width: wp('6.4%'),
    height: wp('6.4%'),
    marginLeft: wp('2.134%'),
  },
  numberTouchable: {
    paddingLeft: wp('2.134%'),
    paddingRight: wp('2.134%'),
    paddingTop: wp('1%'),
    paddingBottom: wp('1%'),
  },
  numberStyle: {
    fontSize: wp('3.734%'),
    fontFamily: 'BeVietnamProRegular',
    color: Colors.blackishGreyShadeButtonColor,
    fontWeight: '500',
    marginRight: wp('2.134%'),
    marginLeft: wp('2.134%'),
  },
  emptyView: {
    marginLeft: wp('2.134%'),
  },
  disabledContainer: {
    opacity: 0.6,
  },
};
