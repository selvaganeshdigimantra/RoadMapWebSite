import React from 'react';
import {View, Text, StyleSheet, TouchableOpacity} from 'react-native';
import {useNavigation, useRoute, CommonActions} from '@react-navigation/native';
import Colors from '../utils/Colors';
import ScreenNames from '../../Constant/ScreenNames';

const ErrorScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {errorType = 'UNKNOWN', message} = route.params || {};

  let title = 'Something Went Wrong';
  let description =
    "We couldn't complete your request. Please try again later.";

  if (errorType === 'NO_INTERNET') {
    title = 'No Internet Connection';
    description = 'Please check your internet connection and try again.';
  } else if (errorType === '400') {
    title = 'Unauthorized';
    description = 'You are not authorized to access this resource.';
  } else if (errorType === '500') {
    title = 'Server Error';
    description = 'A server error occurred. Please try again later.';
  } else if (message) {
    description = message;
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{description}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (navigation.canGoBack()) {
            navigation.goBack();
          } else {
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: 'App',
                    state: {routes: [{name: ScreenNames.HomeScreen}]},
                  },
                ],
              }),
            );
          }
        }}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.whiteBackgroundColor,
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: Colors.navyBluethemeColor,
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: Colors.greyShadeFontColor,
    marginBottom: 32,
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.navyBluethemeColor,
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 8,
  },
  buttonText: {
    color: Colors.whiteBackgroundColor,
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default ErrorScreen;
