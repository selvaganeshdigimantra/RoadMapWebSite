import {configureStore, combineReducers} from '@reduxjs/toolkit';
import {persistStore, persistReducer} from 'redux-persist';
import thunk from 'redux-thunk';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {durationModalVisibleReducer} from './Reducers/AddRoadmapStepsComponent-Reducers';
import {
  addRoadmapStepsDataReducer,
  addRoadmapLastStepReducer,
} from './Reducers/AddRoadmapScreen-Reducers';
import {authReducer} from './Reducers/AppJS-Reducers';
import {
  toggleFilterModalReducer,
  selectedFiltersReducer,
} from './Reducers/HomeScreen-Reducer';

const whitelistStateArray = ['authReducer'];

const allReducersList = {
  durationModalVisibleReducer,
  addRoadmapStepsDataReducer,
  addRoadmapLastStepReducer,
  authReducer,
  toggleFilterModalReducer,
  selectedFiltersReducer,
};

const rootReducer = combineReducers(allReducersList);

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  whitelist: whitelistStateArray,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const configStore = configureStore({
  reducer: persistedReducer,
  middleware: [thunk],
});
export const configPersistor = persistStore(configStore);
