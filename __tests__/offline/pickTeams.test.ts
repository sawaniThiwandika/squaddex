import { describe, expect, test } from '@jest/globals';

import type { LeagueCacheEntry } from '@/features/offline/cacheSlice';
import { pickTeams } from '@/features/offline/pickTeams';
import type { Team } from '@/features/teams/types';

const apiTeam: Team = {
  id: '1',
  name: 'API Team',
  badge: 'api-badge.png',
  banner: 'api-banner.jpg',
  stadium: 'API Stadium',
  country: 'England',
  league: 'English Premier League',
  foundedYear: 1900,
  description: 'API snapshot',
};

const cachedTeam: Team = {
  id: '2',
  name: 'Cached Team',
  badge: 'cached-badge.png',
  banner: null,
  stadium: 'Cached Stadium',
  country: 'Spain',
  league: 'Spanish La Liga',
  foundedYear: null,
  description: 'Cached snapshot',
};

describe('pickTeams', () => {
  test('returns non-empty API data and marks it as live', () => {
    const cache: LeagueCacheEntry = {
      teams: [cachedTeam],
      savedAt: 12345,
    };

    expect(pickTeams([apiTeam], cache)).toEqual({
      teams: [apiTeam],
      isFromCache: false,
      savedAt: null,
    });
  });

  test('uses cached entry when API data is empty', () => {
    const cache: LeagueCacheEntry = {
      teams: [cachedTeam],
      savedAt: 12345,
    };

    expect(pickTeams([], cache)).toEqual({
      teams: [cachedTeam],
      isFromCache: true,
      savedAt: 12345,
    });
  });

  test('returns an empty list when neither API nor cache has teams', () => {
    expect(pickTeams([], null)).toEqual({
      teams: [],
      isFromCache: false,
      savedAt: null,
    });
  });

  test('handles undefined API data and undefined cache', () => {
    expect(pickTeams(undefined, undefined)).toEqual({
      teams: [],
      isFromCache: false,
      savedAt: null,
    });
  });
});
