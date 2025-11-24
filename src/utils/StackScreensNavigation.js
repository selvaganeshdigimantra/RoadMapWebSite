import React from 'react';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {getFocusedRouteNameFromRoute} from '@react-navigation/native';
import {createDrawerNavigator} from '@react-navigation/drawer';
import {widthPercentageToDP as wp} from 'react-native-responsive-screen';
import HomeScreen from '../../src/screens/HomeScreen';
import ProfileScreen from '../../src/screens/ProfileScreen';
import EditProfileScreen from '../screens/EditProfileScreen';
import AddRoadmapScreen from '../screens/AddRoadmapScreen';
import TopicScreen from '../../src/screens/TopicScreen';
import ViewRoadmapScreen from '../screens/ViewRoadmapScreen';
import LoginScreen from '../screens/LoginScreen';
import SignupScreen from '../screens/SignupScreen';
import TermsAndConditionsScreen from '../screens/TermsAndConditionsScreen';
import ForgotPasswordScreen from '../screens/ForgotPasswordScreen';
import BottomTabNavigator from '../components/BottomTabNavigatorComponent';
import Colors from './Colors';
import ScreenNames from '../../Constant/ScreenNames';
import WelcomeScreen from '../screens/WelcomeScreen';
import SearchScreen from '../screens/SearchScreen';
import ErrorScreen from '../screens/ErrorScreen';
import HelpCenterScreen from '../screens/HelpCenterScreen';
import PrivacyPolicyScreen from '../screens/PrivacyPolicyScreen';
import MyRoadmapsScreen from '../screens/MyRoadmapsScreen';
import SavedRoadmapsScreen from '../screens/SavedRoadmapsScreen';

const Stack = createNativeStackNavigator();
const RootStack = createNativeStackNavigator();
const AuthStack = createNativeStackNavigator();
const HomeStack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

export const HomeStackScreens = ({navigation, route}) => {
  React.useLayoutEffect(() => {
    const routeName = getFocusedRouteNameFromRoute(route);
    if (
      routeName === ScreenNames.ViewRoadmapScreen ||
      routeName === ScreenNames.LoginScreen ||
      routeName === ScreenNames.EditProfileScreen ||
      routeName === ScreenNames.AddRoadmapScreen
    ) {
      navigation.setOptions({tabBarStyle: {display: 'none'}});
    } else {
      navigation.setOptions({
        tabBarStyle: {
          height: wp('20.533%'),
          position: 'absolute',
          backgroundColor: Colors.whiteBackgroundColor,
        },
      });
    }
  }, [navigation, route]);

  return (
    <HomeStack.Navigator initialRouteName={ScreenNames.HomeScreen}>
      <Stack.Screen
        name={ScreenNames.WelcomeScreen}
        component={WelcomeScreen}
        options={{headerShown: false}}
      />
      <HomeStack.Screen
        name={ScreenNames.HomeScreen}
        component={HomeScreen}
        options={{headerShown: false}}
      />
      <HomeStack.Screen
        name={ScreenNames.TopicScreen}
        component={TopicScreen}
        options={{headerShown: false}}
      />
      <HomeStack.Screen
        name={ScreenNames.ViewRoadmapScreen}
        component={ViewRoadmapScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScreenNames.ProfileScreen}
        component={ProfileScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScreenNames.EditProfileScreen}
        component={EditProfileScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScreenNames.AddRoadmapScreen}
        component={AddRoadmapScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScreenNames.SearchScreen}
        component={SearchScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={ScreenNames.ErrorScreen}
        component={ErrorScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="HelpCenterScreen"
        component={HelpCenterScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="PrivacyPolicyScreen"
        component={PrivacyPolicyScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="MyRoadmapsScreen"
        component={MyRoadmapsScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name="SavedRoadmapsScreen"
        component={SavedRoadmapsScreen}
        options={{headerShown: false}}
      />
    </HomeStack.Navigator>
  );
};

export function DrawerScreens() {
  return (
    <Drawer.Navigator initialRouteName="TabNavigationScreens">
      <Drawer.Screen
        name="TabNavigationScreens"
        component={BottomTabNavigator}
        options={{headerShown: false}}
      />
    </Drawer.Navigator>
  );
}

const AuthStackScreen = () => (
  <AuthStack.Navigator>
    <AuthStack.Screen
      name={ScreenNames.LoginScreen}
      component={LoginScreen}
      options={{headerShown: false}}
    />
    <AuthStack.Screen
      name="TermsAndConditionsScreen"
      component={TermsAndConditionsScreen}
      options={{headerShown: false}}
    />
    <AuthStack.Screen
      name="ForgotPasswordScreen"
      component={ForgotPasswordScreen}
      options={{headerShown: false}}
    />
    <AuthStack.Screen
      name={ScreenNames.SignupScreen}
      component={SignupScreen}
      options={{headerShown: false}}
    />
  </AuthStack.Navigator>
);

export const RootStackScreen = ({login, shouldWelcome}) => (
  <RootStack.Navigator headerMode="none">
    {login ? (
      shouldWelcome ? (
        <RootStack.Screen
          name="App"
          component={WelcomeScreen}
          options={{headerShown: false}}
        />
      ) : (
        <RootStack.Screen
          name="App"
          component={DrawerScreens}
          options={{headerShown: false}}
        />
      )
    ) : (
      <RootStack.Screen
        name="Auth"
        component={AuthStackScreen}
        options={{headerShown: false}}
      />
    )}
    <RootStack.Screen
      name={ScreenNames.ErrorScreen}
      component={ErrorScreen}
      options={{headerShown: false}}
    />
  </RootStack.Navigator>
);
