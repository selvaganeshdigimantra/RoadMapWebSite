import React from 'react';
import {BottomSheetModalProvider} from '@gorhom/bottom-sheet';
import {GestureHandlerRootView} from 'react-native-gesture-handler';
import {ActivityIndicator} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {Provider} from 'react-redux';
import {PersistGate} from 'redux-persist/integration/react';
import {configStore, configPersistor} from './src/Redux/configureStore';
import RootNavigatorComponent from './src/components/RootNavigatorComponent';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';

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
    // Create a client
    const queryClient = new QueryClient({
      defaultOptions: {
        queries: {
          staleTime: 10 * 60 * 1000, // 10 minutes
          cacheTime: 30 * 60 * 1000, // 30 minutes
        },
      },
    });
    return (
      <Provider store={configStore}>
        <PersistGate loading={null} persistor={configPersistor}>
          <GestureHandlerRootView style={{flex: 1}}>
            <QueryClientProvider client={queryClient}>
              <BottomSheetModalProvider>
                <NavigationContainer>
                  <RootNavigatorComponent />
                </NavigationContainer>
              </BottomSheetModalProvider>
            </QueryClientProvider>
          </GestureHandlerRootView>
        </PersistGate>
      </Provider>
    );
  }
}
