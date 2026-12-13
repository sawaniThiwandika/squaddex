# SquadDex

SquadDex is an Expo and React Native football discovery app. It uses TheSportsDB to browse four European leagues, open team details, save favourites, and continue with cached data while offline.

## Features

- DummyJSON login and simulated registration with Zod and React Hook Form
- Secure auth token storage with Expo SecureStore
- Typed React Navigation auth flow, Home stack, and bottom tabs
- Premier League, La Liga, Bundesliga, and Serie A team lists
- Loading, retry, empty, and not-found states
- Local search by team name or stadium
- Persistent favourites and league caches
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

```text
Username: emilys
Password: emilyspass
```

These are existing DummyJSON credentials. DummyJSON simulates registration through `/users/add`, so a newly registered account cannot be used to log in.

## Setup

Requirements:

- Node.js 20 or later
- npm
- Android Studio Emulator or a compatible Expo device

```powershell
npm install
npx expo install
npm start
```

Run on Android:

```powershell
npm run android
```

Run validation:

```powershell
npm run typecheck
npm run lint
npm test -- --runInBand
```

## Architecture

```text
src/
  app/           Redux store, root reducer, and typed hooks
  features/
    auth/        Login, registration, secure token, session restore
    favourites/  Favourite snapshots and favourite controls
    offline/     Network status, cache, banner, cache selection
    settings/    Persisted theme mode
    teams/       SportsDB API, types, mapper, cards, constants
  navigation/    Typed stacks and bottom tabs
  shared/
    components/  Reusable UI components
    theme/       Colours, spacing, radius, typography, shadows
    utils/       Shared formatting helpers
```

## Key decisions

1. **RTK Query for API data:** I chose RTK Query for typed endpoints, request state, caching, retry/refetch support, and separation from screen components. It also caches live team data and exposes loading, error, and fetching states.
2. **Redux Toolkit for application state:** One Redux store manages auth profile state, favourites, league caches, and theme mode. Typed selectors and hooks keep feature access consistent and reduce prop drilling.
3. **SecureStore for authentication tokens:** The token is stored only in Expo SecureStore under `auth_token`. It is never included in Redux state or redux-persist; AsyncStorage persists only non-sensitive profile, favourite, cache, and settings data.
4. **Offline-first sports twist:** Successful league requests save complete team snapshots and timestamps. `pickTeams` prefers live API data, then cached data, so the app can show useful results and a cache age without the network.
5. **Persistent device-owned favourites:** Favourites belong to the device rather than the account, so they remain after logout or a restart. A full `Team` snapshot is stored, allowing details and squad rows to work offline.
6. **Feature-first organisation:** Domain code is grouped under `src/features`, shared UI and theme primitives are under `src/shared`, and route definitions are under `src/navigation`. This keeps API, state, UI, and navigation responsibilities separate.

## State management

- `authApi`: DummyJSON login, profile lookup, and registration
- `teamsApi`: TheSportsDB league and team lookup
- `authSlice`: profile and session status only
- `favouritesSlice`: persisted team snapshots and favourite selectors
- `cacheSlice`: league snapshots with save timestamps
- `themeSlice`: persisted dark/light mode
- redux-persist: persists auth profile, favourites, league cache, and settings
- `Expo SecureStore`: stores the authentication token

## Offline-first twist

1. NetInfo detects a missing connection or unreachable internet.
2. A warning banner shows that saved data is being used.
3. Successful league queries are saved by league name with a timestamp.
4. Home uses live API data first and cached league data second.
5. Details resolve data in this order: live lookup, favourite snapshot, cached league snapshot.
6. Expo Image disk caching preserves viewed team and profile images.
7. The active league and open team details refetch after connectivity returns.

## APIs

Authentication:

- `POST https://dummyjson.com/auth/login`
- `GET https://dummyjson.com/auth/me`
- `POST https://dummyjson.com/users/add`

Sports data:

- `https://www.thesportsdb.com/api/v1/json/123/`

## Testing

Jest covers validation, team mapping, favourites, cache selection, login validation UI, and FavouriteButton interaction.

```powershell
npm test -- --runInBand
```

## AI usage

AI tool usage and a concrete AI-generated implementation correction are documented in [AI_USAGE.md](AI_USAGE.md).

## License

Licensed under the [MIT License](LICENSE).
