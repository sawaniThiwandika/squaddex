import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Team } from '@/features/teams/types';

export type FavouritesState = {
  ids: string[];
  byId: Record<string, Team>;
};

const initialState: FavouritesState = {
  ids: [],
  byId: {},
};

const favouritesSlice = createSlice({
  name: 'favourites',
  initialState,
  reducers: {
    toggleFavourite(state, action: PayloadAction<Team>) {
      const team = action.payload;
      const index = state.ids.indexOf(team.id);

      if (index >= 0) {
        state.ids.splice(index, 1);
        delete state.byId[team.id];
      } else {
        state.ids.push(team.id);
        state.byId[team.id] = team;
      }
    },
    removeFavourite(state, action: PayloadAction<string>) {
      const id = action.payload;
      state.ids = state.ids.filter((teamId) => teamId !== id);
      delete state.byId[id];
    },
  },
});

export const { toggleFavourite, removeFavourite } = favouritesSlice.actions;

type FavouritesRootState = {
  favourites: FavouritesState;
};

export const selectIsFavourite = (id: string) => (state: FavouritesRootState) =>
  state.favourites.ids.includes(id);

export const selectFavouriteById = (id: string) => (state: FavouritesRootState) =>
  state.favourites.byId[id] ?? null;

export const selectFavouriteList = (state: FavouritesRootState) =>
  state.favourites.ids
    .map((id) => state.favourites.byId[id])
    .filter((team): team is Team => team !== undefined);

export const selectFavouriteCount = (state: FavouritesRootState) =>
  state.favourites.ids.length;

export default favouritesSlice.reducer;
