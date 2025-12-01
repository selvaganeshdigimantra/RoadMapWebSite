import React from 'react';
import {View} from '../utils/webComponents';
import Colors from '../utils/Colors';
import './Loader.css';

const Loader = React.memo(() => (
  <View style={styles.container}>
    <div className="spinner" style={styles.spinner}></div>
  </View>
));

const styles = {
  container: {
    top: 0,
    flex: 1,
    left: 0,
    right: 0,
    bottom: 0,
    display: 'flex',
    alignItems: 'center',
    position: 'fixed',
    justifyContent: 'center',
    zIndex: 99,
    opacity: 0.5,
    backgroundColor: 'black',
  },
  spinner: {
    zIndex: 102,
    opacity: 1,
  },
};

export default Loader;
