import React, { useState, forwardRef } from 'react';
import { View, TextInput, Text, TouchableOpacity } from '../../utils/webComponents';
import { wp, hp } from '../../utils/responsive';
import Colors from '../../utils/Colors';
import { validateField } from '../../utils/ValidationUtils';
import './ValidatedInput.css';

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
  error = '',
  touched = false,
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const [internalError, setInternalError] = useState('');

  const isRequired = validationRules && validationRules.required;
  const displayError = error || internalError;

  const handleBlur = () => {
    setIsFocused(false);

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

  const handleTextChange = (e) => {
    const text = e.target.value;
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

  // Convert keyboardType to HTML input type
  const getInputType = () => {
    if (secureTextEntry) return 'password';
    if (keyboardType === 'email-address') return 'email';
    if (keyboardType === 'numeric' || keyboardType === 'number-pad') return 'number';
    if (keyboardType === 'phone-pad') return 'tel';
    return 'text';
  };

  return (
    <View style={{...styles.container, ...style}}>
      {label && (
        <View style={styles.labelContainer}>
          <Text style={{...styles.label, ...labelStyle}}>
            {label}
            {isRequired && showRequiredIndicator && (
              <Text style={styles.requiredIndicator}> *</Text>
            )}
          </Text>
        </View>
      )}

      <View
        style={{
          ...styles.inputContainer,
          borderColor: getBorderColor(),
          backgroundColor: getBackgroundColor(),
        }}
      >
        <TextInput
          ref={ref}
          type={getInputType()}
          style={{...styles.input, ...inputStyle}}
          value={value}
          onChange={handleTextChange}
          placeholder={placeholder}
          disabled={!editable}
          autoCapitalize={autoCapitalize}
          autoCorrect={autoCorrect ? 'on' : 'off'}
          onBlur={handleBlur}
          onFocus={handleFocus}
          {...props}
        />
        {rightComponent && (
          <View style={styles.rightComponent}>{rightComponent}</View>
        )}
      </View>

      {displayError && (touched || value === '') && (
        <Text style={{...styles.errorText, ...errorStyle}}>{displayError}</Text>
      )}
    </View>
  );
});

ValidatedInput.displayName = 'ValidatedInput';

export default ValidatedInput;

const styles = {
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
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: '1px',
    borderStyle: 'solid',
    borderRadius: wp('1.334%'),
    paddingLeft: wp('4.8%'),
    paddingRight: wp('4.8%'),
    paddingTop: hp('1.5%'),
    paddingBottom: hp('1.5%'),
    minHeight: wp('14.934%'),
  },
  input: {
    flex: 1,
    fontSize: wp('4.2667%'),
    color: Colors.blackShadeFontColor || '#18181B',
    fontFamily: 'BeVietnamProRegular',
    padding: 0,
    margin: 0,
    border: 'none',
    outline: 'none',
    background: 'transparent',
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
};
