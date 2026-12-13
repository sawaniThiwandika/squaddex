import type { LeagueCacheEntry } from './cacheSlice';
import type { Team } from '@/features/teams/types';

export type PickTeamsResult = {
  teams: Team[];
  isFromCache: boolean;
  savedAt: number | null;
};

export function pickTeams(
  apiData: Team[] | undefined,
  cachedEntry: LeagueCacheEntry | null | undefined,
): PickTeamsResult {
  if (apiData && apiData.length > 0) {
    return {
      teams: apiData,
      isFromCache: false,
      savedAt: null,
    };
  }

  if (cachedEntry?.teams.length) {
    return {
      teams: cachedEntry.teams,
      isFromCache: true,
      savedAt: cachedEntry.savedAt,
    };
  }

  return {
    teams: [],
    isFromCache: false,
    savedAt: null,
  };
}
