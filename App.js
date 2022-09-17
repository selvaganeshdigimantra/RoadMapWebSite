import React from 'react';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import * as Font from 'expo-font';
import BottomTabNavigator from './src/components/BottomTabNavigatorComponent';
import { configStore, configPersistor } from './src/Redux/configureStore';


const BeVietnamProRegularFilePath = require('./assets/fonts/BeVietnamPro-Regular.ttf');
const BeVietnamProSemiBoldFilePath = require('./assets/fonts/BeVietnamPro-SemiBold.ttf');
const BeVietnamProMediumFilePath = require('./assets/fonts/BeVietnamPro-medium.ttf');

const Drawer = createDrawerNavigator();

export default class App extends React.Component {
	state = {
		isReady: false,
	};

	async componentDidMount() {
		await Font.loadAsync({
    BeVietnamProRegular: BeVietnamProRegularFilePath,
    BeVietnamProSemiBold: BeVietnamProSemiBoldFilePath,
	BeVietnamProMedium: BeVietnamProMediumFilePath
		});
		this.setState({ isReady: true });
	}

	render() {
		if (!this.state.isReady) {
			return <ActivityIndicator />;
		}
		return (			
  <Provider store={configStore}>
    <PersistGate loading={null} persistor={configPersistor}>
      <GestureHandlerRootView style={{ flex: 1 }}>
        <BottomSheetModalProvider>
          <NavigationContainer >
            <Drawer.Navigator initialRouteName="HomeNavigationScreens" useLegacyImplementation >
              <Drawer.Screen 
				name="HomeNavigationScreens" 
				component={BottomTabNavigator} 
				options={{ headerShown: false }}
              />
            </Drawer.Navigator>
          </NavigationContainer>
        </BottomSheetModalProvider>
      </GestureHandlerRootView>
    </PersistGate>
  </Provider>	
		);
	}
}
