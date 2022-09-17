import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { getFocusedRouteNameFromRoute } from '@react-navigation/native';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import HomeScreen from '../../src/screens/HomeScreen';
import ProfileScreen from '../../src/screens/ProfileScreen';
import AddRoadmapScreen from '../screens/AddRoadmapScreen';
import TopicScreen from '../../src/screens/TopicScreen';
import ViewRoadmapScreen from '../screens/ViewRoadmapScreen';

const Stack = createNativeStackNavigator();

export const HomeStackScreens = ({ navigation, route }) => {
  React.useLayoutEffect(() => {
    const routeName = getFocusedRouteNameFromRoute(route);
    if (routeName === 'ViewRoadmapScreen') {
        navigation.setOptions({ tabBarStyle: { display: 'none' } });
    } else {
        navigation.setOptions({ tabBarStyle: { height: wp('20.533%'), position: 'absolute', backgroundColor: '#ffffff' } });
}
}, [navigation, route]);

  return (
    <Stack.Navigator initialRouteName="HomeScreen">
      <Stack.Screen
        name="HomeScreen"
        component={HomeScreen}
        options={{ headerShown: false }}
      />  
      <Stack.Screen
        name="TopicScreen" 
        component={TopicScreen} 
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ViewRoadmapScreen" 
        component={ViewRoadmapScreen} 
        options={{ headerShown: false }}
      />  
    </Stack.Navigator>
  ); 
};


export function ProfileStackScreens() {
    return (
      <Stack.Navigator initialRouteName="ProfileScreen">
        <Stack.Screen
          name="ProfileScreen" 
          component={ProfileScreen} 
          options={{ headerShown: false }}
        />  
      </Stack.Navigator> 
    );
  }

export function AddRoadmapStackScreens() {
    return (
      <Stack.Navigator initialRouteName="AddRoadmapScreen">
        <Stack.Screen
          name="AddRoadmapScreen" 
          component={AddRoadmapScreen} 
          options={{ headerShown: false }}
        />  
      </Stack.Navigator>
    );
  }  
