import React from 'react';
import {useSelector} from 'react-redux';
import {useNavigate} from 'react-router-dom';
import {
  View,
  SafeAreaView,
  TouchableOpacity,
} from '../../utils/webComponents';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import BackCrossIcon from '../../../assets/Icons/BackScreenCrossIcon.svg';
import ScreenNames from '../../../Constant/ScreenNames';
import './Header.css';

function AddRoadmapHeader() {
  const navigate = useNavigate();
  const isModalVisible = useSelector(
    state => state.durationModalVisibleReducer,
  );
  const statusBarColor = isModalVisible?.durationModal?.isVisible
    ? 'rgba(0,0,0,0.5)'
    : Colors.whiteBackgroundColor;

  return (
    <SafeAreaView>
      <View style={styles.shadowContainer}>
        <View style={styles.container}>
          <View style={styles.contentContainer}>
            <TouchableOpacity
              onPress={() => navigate(`/${ScreenNames.HomeScreen}`)}>
              <View style={styles.crossIcon}>
                <BackCrossIcon width={'100%'} height={'100%'} />
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default AddRoadmapHeader;

const styles = {
  shadowContainer: {
    backgroundColor: Colors.whiteBackgroundColor,
    boxShadow: '0 5px 10px rgba(0,0,0,0.1)',
  },
  container: {
    height: wp('16%'),
    backgroundColor: Colors.whiteBackgroundColor,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  contentContainer: {
    marginLeft: wp('6.4%'),
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
  },
  crossIcon: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
};
