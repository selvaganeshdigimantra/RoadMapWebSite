import React, { useState, forwardRef } from 'react';
import {
  View,
  TextInput,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { widthPercentageToDP as wp, heightPercentageToDP as hp } from 'react-native-responsive-screen';
import Colors from '../../utils/Colors';
import { validateField } from '../../utils/ValidationUtils';

// ✅ Wrapped in forwardRef so parent can call .focus()
const ValidatedInput = forwardRef(({
  label,
  value,
  onChangeText,
  placeholder,
  validationRules,
  secureTextEntry = false,
  keyboardType = 'default',
  editable = true,
  autoCapitalize = 'sentences',
  autoCorrect = true,
  style,
  inputStyle,
  labelStyle,
  errorStyle,
  showRequiredIndicator = true,
  onBlur,
  onFocus,
  rightComponent,
  error = '', // external error
  touched = false, // ✅ NEW prop from parent to control when to show error
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalError, setInternalError] = useState('');

  const isRequired = validationRules && validationRules.required;
  const displayError = error || internalError;

  const handleBlur = () => {
    setIsFocused(false);

    // Validate on blur if parent didn’t already provide error
    if (validationRules && !error) {
      const errors = validateField(value, validationRules);
      setInternalError(errors.length > 0 ? errors[0] : '');
    }

    onBlur?.();
  };

  const handleFocus = () => {
    setIsFocused(true);
    onFocus?.();
  };

  const handleTextChange = (text) => {
    onChangeText(text);
    if (internalError) setInternalError('');
  };

  const getBorderColor = () => {
    if ((displayError && touched) || (displayError && value === '')) {
      return Colors.redColor || '#FF0000';
    }
    if (isFocused) return Colors.navyBluethemeColor || '#03045E';
    return Colors.greyBorderColor || '#E4E4E7';
  };

  const getBackgroundColor = () => {
    return editable
      ? Colors.lightGreyBackgroundColor || '#FAFAFA'
      : Colors.lightGreyBackgroundColor || '#FAFAFA';
  };

  return (
    <View style={[styles.container, style]}>
      {/* Label */}
      {label && (
        <View style={styles.labelContainer}>
          <Text style={[styles.label, labelStyle]}>
            {label}
            {isRequired && showRequiredIndicator && (
              <Text style={styles.requiredIndicator}> *</Text>
            )}
          </Text>
        </View>
      )}

      {/* Input container */}
      <View
        style={[
          styles.inputContainer,
          {
            borderColor: getBorderColor(),
            backgroundColor: getBackgroundColor(),
          },
        ]}
      >
        <TextInput
          ref={ref} // ✅ forwardRef connected here
          style={[styles.input, inputStyle]}
          value={value}
          onChangeText={handleTextChange}
          placeholder={placeholder}
          placeholderTextColor={Colors.greyShadeFontColor || '#9292A0'}
          secureTextEntry={secureTextEntry}
          keyboardType={keyboardType}
          editable={editable}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect}
          onBlur={handleBlur}
          onFocus={handleFocus}
          selectionColor={Colors.greyShadeFontColor}
          {...props}
        />
        {rightComponent && (
          <View style={styles.rightComponent}>{rightComponent}</View>
        )}
      </View>

      {/* Error */}
      {displayError && (touched || value === '') && (
        <Text style={[styles.errorText, errorStyle]}>{displayError}</Text>
      )}
    </View>
  );
});

export default ValidatedInput;

const styles = StyleSheet.create({
  container: {
    marginBottom: hp('2%'),
  },
  labelContainer: {
    marginBottom: hp('1%'),
  },
  label: {
    fontSize: wp('3.2%'),
    fontWeight: '600',
    color: Colors.blackShadeFontColor || '#18181B',
    fontFamily: 'BeVietnamProSemiBold',
  },
  requiredIndicator: {
    color: Colors.redColor || '#FF0000',
    fontSize: wp('3.2%'),
    fontWeight: 'bold',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: wp('1.334%'),
    paddingHorizontal: wp('4.8%'),
    paddingVertical: hp('1.5%'),
    minHeight: wp('14.934%'),
  },
  input: {
    flex: 1,
    fontSize: wp('4.2667%'),
    color: Colors.greyShadeFontColor || '#9292A0',
    fontFamily: 'BeVietnamProRegular',
    padding: 0,
    margin: 0,
  },
  rightComponent: {
    marginLeft: wp('2%'),
  },
  errorText: {
    fontSize: wp('3%'),
    color: Colors.redColor || '#FF0000',
    fontFamily: 'BeVietnamProRegular',
    marginTop: hp('0.5%'),
    marginLeft: wp('1%'),
  },
});
