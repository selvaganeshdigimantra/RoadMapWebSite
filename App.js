import React from 'react';
import { ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import * as Font from 'expo-font';
import BottomTabNavigator from './src/components/BottomTabNavigator';

const BeVietnamProRegularFilePath = require('./assets/fonts/BeVietnamPro-Regular.ttf');
const BeVietnamProSemiBoldFilePath = require('./assets/fonts/BeVietnamPro-SemiBold.ttf');

const Drawer = createDrawerNavigator();

export default class App extends React.Component {
	state = {
		isReady: false,
	};

	async componentDidMount() {
		await Font.loadAsync({
    BeVietnamProRegular: BeVietnamProRegularFilePath,
    BeVietnamProSemiBold: BeVietnamProSemiBoldFilePath
		});
		this.setState({ isReady: true });
	}

	render() {
		if (!this.state.isReady) {
			return <ActivityIndicator />;
		}
		return (
  <NavigationContainer >
    <Drawer.Navigator initialRouteName="HomeNavigationScreens" useLegacyImplementation >
      <Drawer.Screen 
        name="HomeNavigationScreens" 
        component={BottomTabNavigator} 
        options={{ headerShown: false }} 
      />
    </Drawer.Navigator>
  </NavigationContainer>
		);
	}
}
