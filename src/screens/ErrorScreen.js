import React from 'react';
import {View, Text, TouchableOpacity} from '../utils/webComponents';
import {useNavigate, useLocation} from 'react-router-dom';
import Colors from '../utils/Colors';
import ScreenNames from '../../Constant/ScreenNames';
import './ErrorScreen.css';

const ErrorScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    title = 'Something Went Wrong',
    description = "We couldn't complete your request. Please try again later.",
  } = location.state || {};

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{description}</Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => {
          if (window.history.length > 1) {
            navigate(-1);
          } else {
            navigate(`/${ScreenNames.HomeScreen}`);
          }
        }}>
        <Text style={styles.buttonText}>Go Back</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.whiteBackgroundColor,
    padding: '24px',
    minHeight: '100vh',
  },
  title: {
    fontSize: '28px',
    fontWeight: 'bold',
    color: Colors.navyBluethemeColor,
    marginBottom: '16px',
    textAlign: 'center',
  },
  subtitle: {
    fontSize: '16px',
    color: Colors.greyShadeFontColor,
    marginBottom: '32px',
    textAlign: 'center',
  },
  button: {
    backgroundColor: Colors.navyBluethemeColor,
    paddingTop: '12px',
    paddingBottom: '12px',
    paddingLeft: '32px',
    paddingRight: '32px',
    borderRadius: '8px',
  },
  buttonText: {
    color: Colors.whiteBackgroundColor,
    fontSize: '16px',
    fontWeight: 'bold',
  },
};

export default ErrorScreen;
