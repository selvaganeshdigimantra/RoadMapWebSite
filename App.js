import React from 'react';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ActivityIndicator} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
// import * as Font from 'expo-font';
import {configStore, configPersistor} from './src/Redux/configureStore';
import RootNavigatorComponent from './src/components/RootNavigatorComponent';

export default class App extends React.Component {
  constructor() {
    super();
    this.state = {
      isReady: false,
      loggedIn: false,
    };
  }

  async componentDidMount() {
    this.setState({isReady: true});
  }

  render() {
    if (!this.state.isReady) {
      return <ActivityIndicator />;
    }
    return (
      <Provider store={configStore}>
        <PersistGate loading={null} persistor={configPersistor}>
          <GestureHandlerRootView style={{flex: 1}}>
            <BottomSheetModalProvider>
              <NavigationContainer>
                <RootNavigatorComponent />
              </NavigationContainer>
            </BottomSheetModalProvider>
          </GestureHandlerRootView>
        </PersistGate>
      </Provider>
    );
  }
}
