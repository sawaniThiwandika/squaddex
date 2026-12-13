import { expect, jest, test } from '@jest/globals';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';

import { rootReducer } from '@/app/rootReducer';
import { LoginScreen } from '@/navigation/AuthStack';

const navigation = {
  navigate: jest.fn(),
  goBack: jest.fn(),
  canGoBack: jest.fn(() => true),
  dispatch: jest.fn(),
  reset: jest.fn(),
  isFocused: jest.fn(() => true),
  addListener: jest.fn(),
  removeListener: jest.fn(),
  getState: jest.fn(),
  getId: jest.fn(),
  getParent: jest.fn(),
  setParams: jest.fn(),
  setOptions: jest.fn(),
};

test('empty login submit shows both validation messages', async () => {
  const store = configureStore({ reducer: rootReducer });

  const view = await render(
    <Provider store={store}>
      <LoginScreen
        navigation={navigation as never}
        route={{ key: 'Login', name: 'Login', params: undefined }}
      />
    </Provider>,
  );

  fireEvent.press(view.getByRole('button', { name: 'Sign in' }));

  await waitFor(() => {
    expect(
      view.getByText('Username must be at least 3 characters'),
    ).toBeTruthy();
    expect(
      view.getByText('Password must be at least 6 characters'),
    ).toBeTruthy();
  });
});
