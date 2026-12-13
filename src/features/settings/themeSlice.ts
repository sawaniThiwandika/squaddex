import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

export type ThemeMode = 'dark' | 'light';

export type ThemeState = {
  mode: ThemeMode;
};

const initialState: ThemeState = {
  mode: 'dark',
};

const themeSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setMode(state, action: PayloadAction<ThemeMode>) {
      state.mode = action.payload;
    },
  },
});

export const { setMode } = themeSlice.actions;

type ThemeRootState = {
  settings: ThemeState;
};

export const selectThemeMode = (state: ThemeRootState) =>
  state.settings.mode;

export default themeSlice.reducer;
