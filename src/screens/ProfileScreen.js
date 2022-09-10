import React from 'react';
import { View, Text } from 'react-native';
// import LogoName from '../../assets/Icons/logo.svg'

function ProfileScreen() {
  return (
    <View style={{ marginTop: 500, marginLeft: 100 }}>
      <Text>Profile</Text>
      <View style={{ width: 220, height: 180 }}>
        {/* <LogoName width={'100%'} height={'100%'} /> */}
      </View>
    </View>
    
  );
}

export default ProfileScreen;
