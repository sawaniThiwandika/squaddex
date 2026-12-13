import { combineReducers } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistReducer } from 'redux-persist';

import authReducer from '@/features/auth/authSlice';
import { authApi } from '@/features/auth/authApi';
import { teamsApi } from '@/features/teams/teamsApi';
import favouritesReducer from '@/features/favourites/favouritesSlice';

export const rootReducer = combineReducers({
  auth: authReducer,
  favourites: favouritesReducer,
  [authApi.reducerPath]: authApi.reducer,
  [teamsApi.reducerPath]: teamsApi.reducer,
});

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
