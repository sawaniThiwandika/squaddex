# SquadDex

SquadDex is an Expo/React Native football discovery app. It uses TheSportsDB to browse leagues and teams, view team details, save favourite teams, and continue using cached data when the device is offline.

## Features

- DummyJSON login and registration flows with Zod validation
- Secure auth token storage with Expo SecureStore
- Typed React Navigation auth, home-stack, bottom-tab, and profile flows
- Premier League, La Liga, Bundesliga, and Serie A team lists
- Team details, loading, error, retry, and not-found states
- Local team search by name or stadium
- Persistent favourites stored with Redux and AsyncStorage
- Offline-first league caching and disk-cached images
- Offline banner and automatic refresh when connectivity returns
- Responsive 2-column and 3-column team grids
- Persisted dark and light themes

## Screenshots

| Login | Register | Home |
|---|---|---|
| ![Login](docs/screenshots/login.jpeg) | ![Register](docs/screenshots/register.jpeg) | ![Home](docs/screenshots/home.jpeg) |

| Team Details | Squad/Favourites | Profile |
|---|---|---|
| ![Team Details](docs/screenshots/details.jpeg) | ![Squad](docs/screenshots/squad.jpeg) | ![Dark Profile](docs/screenshots/profile-dark.jpeg) |

| Light Profile | Search | Offline |
|---|---|---|
| ![Light Profile](docs/screenshots/profile-light.jpeg) | ![Search](docs/screenshots/search.jpeg) | ![Offline](docs/screenshots/offline.jpeg) |

## Demo login

Use this existing DummyJSON account:

```text
Username: emilys
Password: emilyspass
```

Registration is simulated by `/users/add`. DummyJSON does not create a real login credential, so a newly registered account cannot be used with the login endpoint.

## Setup

Requirements:

- Node.js 20 or later
- npm
- Expo CLI (used through npm scripts)
- Android Studio Emulator or an Expo-compatible device

```powershell
npm install
npx expo install
npm start
```

Run on Android:

```powershell
npm run android
```

Run checks:

```powershell
npm run typecheck
npm run lint
npm test -- --runInBand
```

## Architecture

The source follows a feature-based structure:

```text
src/
  app/           Root reducer, Redux store, and typed hooks
  features/
    auth/        Auth validation, API, secure token, session restore
    favourites/  Favourite snapshots and FavouriteButton
    offline/     Network status, cache, offline banner, cache selection
    settings/    Persisted dark/light theme state
    teams/       Team API, mapper, cards, and team constants
  navigation/    Typed stacks and bottom tabs
  shared/
    components/  Reusable UI components
    theme/       Palette, spacing, radius, typography, and tokens
    utils/       Shared formatting helpers
```

## Key decisions

1. **RTK Query for API data:** RTK Query provides typed endpoints, loading/error states, cached responses, `keepUnusedDataFor`, and refetch actions. It keeps HTTP and cache logic separate from React screen components.
2. **Redux Toolkit for app state:** A single Redux store manages auth profile state, favourites, league caches, and theme mode. Typed selectors and a typed dispatch/selector hook make feature access predictable.
3. **SecureStore for credentials:** The authentication token is never placed in Redux or redux-persist. It is stored in Expo SecureStore under `auth_token`, while only the non-sensitive auth profile is persisted.
4. **Offline-first sports twist:** Successful league requests save full mapped team snapshots by league. If the API fails or the network is unavailable, the app can use the latest cached league snapshot and Expo Image disk cache.
5. **Feature-based folder structure:** API logic, state, components, and screens are grouped by domain, while reusable UI and theme primitives stay in `src/shared`.
6. **Favourites remain device data:** Favourites are not cleared on logout. They belong to the device rather than a particular DummyJSON account.

## State management

The app uses Redux Toolkit with RTK Query:

- `authApi` handles DummyJSON login, profile lookup, and registration
- `teamsApi` handles TheSportsDB league and team lookups
- `authSlice` holds the profile and session status; it never holds the token
- `favouritesSlice` persists team snapshots for offline favourites
- `cacheSlice` stores successful league lists with timestamps
- `themeSlice` persists the selected dark/light mode
- redux-persist restores profile, favourites, league cache, and theme data
- AsyncStorage is used only for redux-persist; auth tokens use SecureStore

## Offline-first twist

1. NetInfo reports offline when `isConnected` or `isInternetReachable` is false.
2. A successful SportsDB league query is saved with `savedAt` in the league cache.
3. `pickTeams` prefers live API data, then cached teams.
4. An amber banner indicates offline use and `expo-image` disk caching retains viewed images.
5. Home and open team Details refetch when connectivity changes from offline to online.

## API

Authentication uses DummyJSON:

- `POST https://dummyjson.com/auth/login`
- `GET https://dummyjson.com/auth/me`
- `POST https://dummyjson.com/users/add`

Sports data uses the public TheSportsDB test API key:

- `https://www.thesportsdb.com/api/v1/json/123/`

## Testing

The Jest suite covers:

- Zod login and registration validation
- Team API mapping
- Favourites add/remove and order behaviour
- Offline team selection
- Empty login form interaction
- Favourite button label interaction

Run:

```powershell
npm test -- --runInBand
npm run typecheck
npm run lint
```

## AI usage

The project disclosure and one concrete corrected AI-generated implementation are documented in [AI_USAGE.md](AI_USAGE.md).

## License

Licensed under the [MIT License](LICENSE).
