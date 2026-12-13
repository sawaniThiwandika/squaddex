import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import type { Team } from '@/features/teams/types';

export type LeagueCacheEntry = {
  teams: Team[];
  savedAt: number;
};

export type CacheState = {
  byLeague: Record<string, LeagueCacheEntry>;
};

const initialState: CacheState = {
  byLeague: {},
};

const cacheSlice = createSlice({
  name: 'cache',
  initialState,
  reducers: {
    saveLeagueCache(
      state,
      action: PayloadAction<{ league: string; teams: Team[] }>,
    ) {
      state.byLeague[action.payload.league] = {
        teams: action.payload.teams,
        savedAt: Date.now(),
      };
    },
  },
});

export const { saveLeagueCache } = cacheSlice.actions;

type CacheRootState = {
  cache: CacheState;
};

export const selectLeagueCache =
  (league: string) => (state: CacheRootState) =>
    state.cache.byLeague[league] ?? null;

export const selectAllLeagueCaches = (state: CacheRootState) =>
  state.cache.byLeague;

export default cacheSlice.reducer;
