import { describe, expect, test } from '@jest/globals';

import { mapTeam } from '@/features/teams/mapTeam';
import type { RawTeam } from '@/features/teams/types';

describe('mapTeam', () => {
  test('maps every field from a complete raw team object', () => {
    const raw: RawTeam = {
      idTeam: '133604',
      strTeam: ' Arsenal ',
      intFormedYear: '1892',
      strLeague: ' English Premier League ',
      strStadium: ' Emirates Stadium ',
      strCountry: ' England ',
      strDescriptionEN: '  A historic football club.  ',
      strBadge: 'https://example.com/arsenal.png',
      strFanart1: 'https://example.com/arsenal-fanart.jpg',
      strBanner: 'https://example.com/arsenal-banner.jpg',
      strStadiumThumb: 'https://example.com/emirates.jpg',
    };

    expect(mapTeam(raw)).toEqual({
      id: '133604',
      name: 'Arsenal',
      badge: 'https://example.com/arsenal.png',
      banner: 'https://example.com/arsenal-fanart.jpg',
      stadium: 'Emirates Stadium',
      country: 'England',
      league: 'English Premier League',
      foundedYear: 1892,
      description: 'A historic football club.',
    });
  });

  test('maps null badge, banner fields and description without throwing', () => {
    const raw: RawTeam = {
      idTeam: null,
      strTeam: null,
      intFormedYear: null,
      strLeague: null,
      strStadium: null,
      strCountry: null,
      strDescriptionEN: null,
      strBadge: null,
      strFanart1: null,
      strFanart2: null,
      strFanart3: null,
      strFanart4: null,
      strBanner: null,
      strStadiumThumb: null,
    };

    expect(() => mapTeam(raw)).not.toThrow();
    expect(mapTeam(raw)).toEqual({
      id: '',
      name: '',
      badge: '',
      banner: null,
      stadium: '',
      country: '',
      league: '',
      foundedYear: null,
      description: '',
    });
  });

  test('falls back to the next available banner image', () => {
    const raw: RawTeam = {
      idTeam: '1',
      strTeam: 'Team',
      intFormedYear: '2000',
      strLeague: 'League',
      strStadium: 'Stadium',
      strCountry: 'Country',
      strDescriptionEN: 'Description',
      strBadge: 'badge.png',
      strFanart1: null,
      strFanart2: ' ',
      strFanart3: 'https://example.com/fanart-3.jpg',
      strFanart4: 'https://example.com/fanart-4.jpg',
      strBanner: 'https://example.com/banner.jpg',
      strStadiumThumb: 'https://example.com/stadium.jpg',
    };

    expect(mapTeam(raw).banner).toBe('https://example.com/fanart-3.jpg');
  });

  test('parses foundedYear into a number', () => {
    const raw: RawTeam = {
      idTeam: '1',
      strTeam: 'Team',
      intFormedYear: '1886',
      strLeague: null,
      strStadium: null,
      strCountry: null,
      strDescriptionEN: null,
      strBadge: null,
    };

    expect(mapTeam(raw).foundedYear).toBe(1886);
  });
});
