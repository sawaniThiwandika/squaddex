import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type AuthUser = {
  id: string;
  name: string;
};

export type AuthState = {
  user: AuthUser | null;
  status: 'idle' | 'loading';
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
      state.status = 'idle';
    },
    clearUser(state) {
      state.user = null;
      state.status = 'idle';
    },
  },
});

export const { setUser, clearUser } = authSlice.actions;
export default authSlice.reducer;
