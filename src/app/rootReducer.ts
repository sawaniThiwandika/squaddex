import { combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer } from 'redux-persist';

export const rootReducer = combineReducers({});

export const persistWhitelist = ['auth', 'favourites', 'cache', 'settings'] as const;

export const persistedRootReducer = persistReducer(
  {
    key: 'root',
    storage: AsyncStorage,
    whitelist: [...persistWhitelist],
  },
  rootReducer,
);

export type RootState = ReturnType<typeof persistedRootReducer>;
