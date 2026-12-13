# SquadDex

## Key decisions

1. **Feature-first source structure:** Application code is organized around `src/features`, with shared code in `src/shared`, navigation in `src/navigation`, and app-level setup in `src/app`. This keeps domain features independent and makes reusable UI and theme code easy to find.
2. **One controlled icon entry point:** Feather is the only icon set used, and all icon imports are centralized in `src/shared/components/Icon.tsx`. Components receive typed Feather icon names instead of importing icon libraries themselves, preventing inconsistent icon usage.
3. **Theme tokens as the styling source:** Colors, spacing, radius, typography, and shadows come from `src/shared/theme`. Components use these tokens instead of scattered hard-coded values, so light/dark palettes and the visual system remain consistent.
4. **Device-owned favourites:** Favourite teams remain available after logout because they are device data, not account data. Logout removes the SecureStore token and auth session state without clearing favourites or other local collections.

## AI usage

AI coding tools were used as development assistants. The full disclosure and one corrected AI-generated implementation detail are documented in [AI_USAGE.md](./AI_USAGE.md). I reviewed and am responsible for all submitted code.

## Demo

The demo video must include a narrated code walkthrough and technical explanation of the implementation, key decisions, and data/user flows.
