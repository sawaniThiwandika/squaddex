import { describe, expect, test } from '@jest/globals';

import favouritesReducer, {
  removeFavourite,
  toggleFavourite,
  type FavouritesState,
} from '@/features/favourites/favouritesSlice';
import type { Team } from '@/features/teams/types';

const arsenal: Team = {
  id: '133604',
  name: 'Arsenal',
  badge: 'arsenal.png',
  banner: 'arsenal-banner.jpg',
  stadium: 'Emirates Stadium',
  country: 'England',
  league: 'English Premier League',
  foundedYear: 1886,
  description: 'Arsenal description',
};

const liverpool: Team = {
  id: '133602',
  name: 'Liverpool',
  badge: 'liverpool.png',
  banner: 'liverpool-banner.jpg',
  stadium: 'Anfield',
  country: 'England',
  league: 'English Premier League',
  foundedYear: 1892,
  description: 'Liverpool description',
};

describe('favouritesSlice', () => {
  test('adding a team stores its snapshot', () => {
    const state = favouritesReducer(undefined, toggleFavourite(arsenal));

    expect(state.ids).toEqual(['133604']);
    expect(state.byId['133604']).toEqual(arsenal);
  });

  test('toggling twice leaves the state empty', () => {
    const added = favouritesReducer(undefined, toggleFavourite(arsenal));
    const removed = favouritesReducer(added, toggleFavourite(arsenal));

    expect(removed.ids).toEqual([]);
    expect(removed.byId).toEqual({});
  });

  test('removeFavourite removes only that team', () => {
    let state: FavouritesState = favouritesReducer(undefined, toggleFavourite(arsenal));
    state = favouritesReducer(state, toggleFavourite(liverpool));

    const updated = favouritesReducer(state, removeFavourite(arsenal.id));

    expect(updated.ids).toEqual(['133602']);
    expect(updated.byId['133602']).toEqual(liverpool);
    expect(updated.byId['133604']).toBeUndefined();
  });

  test('toggleFavourite does not add duplicate ids', () => {
    let state = favouritesReducer(undefined, toggleFavourite(arsenal));
    state = favouritesReducer(state, toggleFavourite(arsenal));
    state = favouritesReducer(state, toggleFavourite(arsenal));

    expect(state.ids).toEqual(['133604']);
  });

  test('order is preserved by the order teams are added', () => {
    let state = favouritesReducer(undefined, toggleFavourite(liverpool));
    state = favouritesReducer(state, toggleFavourite(arsenal));

    expect(state.ids).toEqual(['133602', '133604']);
  });
});
