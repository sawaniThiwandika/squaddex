import { createAsyncThunk, createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { authApi } from './authApi';
import { deleteToken } from './secureToken';

export type AuthUser = { id: number;
  firstName: string;
  lastName: string;
  email: string;
  image?: string;
};

export type AuthState = {
  user: AuthUser | null;
  status: 'idle' | 'checking' | 'authenticated' | 'unauthenticated';
};

const initialState: AuthState = {
  user: null,
  status: 'idle',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setUser(state, action: PayloadAction<AuthUser>) {
      state.user = action.payload;
      state.status = 'authenticated';
    },
    clearSession(state) {
      state.user = null;
      state.status = 'unauthenticated';
    },
    setStatus(state, action: PayloadAction<AuthState['status']>) {
      state.status = action.payload;
    },
  },
});

export const { setUser, clearSession, setStatus } = authSlice.actions;

export const logout = createAsyncThunk<void, void>(
  'auth/logout',
  async (_, { dispatch }) => {
    await deleteToken();
    dispatch(clearSession());
    dispatch(authApi.util.resetApiState());
  },
);

type AuthRootState = {
  auth: AuthState;
};

export const selectUser = (state: AuthRootState) => state.auth.user;
export const selectIsAuthenticated = (state: AuthRootState) =>
  state.auth.status === 'authenticated' && state.auth.user !== null;
export const selectFullName = (state: AuthRootState) => {
  const user = state.auth.user;
  return user ? `${user.firstName} ${user.lastName}`.trim() : '';
};

export default authSlice.reducer;
