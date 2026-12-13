import { expect, test } from '@jest/globals';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { rootReducer } from '@/app/rootReducer';
import { FavouriteButton } from '@/features/favourites/components/FavouriteButton';
import type { Team } from '@/features/teams/types';

const team: Team = {
  id: '1',
  name: 'Arsenal',
  badge: 'arsenal.png',
  banner: null,
  stadium: 'Emirates Stadium',
  country: 'England',
  league: 'English Premier League',
  foundedYear: 1886,
  description: 'Arsenal description',
};

test('favourite button label changes after press', async () => {
  const store = configureStore({ reducer: rootReducer });
  const view = await render(
    <Provider store={store}>
      <FavouriteButton team={team} />
    </Provider>,
  );

  expect(
    view.getByRole('button', { name: 'Add to squad' }),
  ).toBeTruthy();
  fireEvent.press(
    view.getByRole('button', { name: 'Add to squad' }),
  );
  await waitFor(() => {
    expect(
      view.getByRole('button', { name: 'Remove from squad' }),
    ).toBeTruthy();
  });
});
