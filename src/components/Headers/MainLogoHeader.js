import React from 'react';
import {View, TouchableOpacity} from '../../utils/webComponents';
import {useNavigate} from 'react-router-dom';
import {wp} from '../../utils/responsive';
import Colors from '../../utils/Colors';
import BackArrow from '../../../assets/Icons/BlueBackArrowIcon.svg';
import RoadmapLogo from '../../../assets/Icons/RoadmapLogoIcon.svg';
import ScreenNames from '../../../Constant/ScreenNames';
import './Header.css';

function MainLogoHeader(props) {
  const navigate = useNavigate();
  
  const handleBackPress = () => {
    if (props.screenName === 'Terms & Conditions') {
      navigate(`/${ScreenNames.LoginScreen}`);
    } else {
      navigate(-1);
    }
  };

  return (
    <View
      style={[
        styles.container,
        props.screenName === 'Signin'
          ? {height: wp('32%')}
          : {height: wp('22.40%')},
      ]}>
      {props.backArrowVisible ? (
        <View style={styles.contentContainer}>
          <TouchableOpacity onPress={handleBackPress}>
            <BackArrow width={wp('6.4%')} height={wp('6.4%')} />
          </TouchableOpacity>
          <RoadmapLogo width={wp('41.6%')} height={wp('9.6%')} />
          <View style={styles.emptyView} />
        </View>
      ) : (
        <View style={[styles.contentContainer, {justifyContent: 'center'}]}>
          <RoadmapLogo width={wp('41.6%')} height={wp('9.6%')} />
        </View>
      )}
    </View>
  );
}

export default MainLogoHeader;

const styles = {
  container: {
    height: wp('32%'),
    backgroundColor: Colors.lightBlueButtonColor,
    display: 'flex',
    justifyContent: 'center',
  },
  contentContainer: {
    display: 'flex',
    flexDirection: 'row',
    marginLeft: wp('6.4%'),
    marginRight: wp('6.4%'),
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  emptyView: {
    width: wp('6.4%'),
    height: wp('6.4%'),
  },
};
