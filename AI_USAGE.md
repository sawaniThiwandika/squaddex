# AI Usage

## How AI was used
- **Boilerplate & UI scaffolding:** Used AI to generate initial boilerplate for shared UI primitives (`Icon`, `Button`, `TextField`, `Screen`, and state views), which I then customized to match the app's theme tokens and layout requirements.
- **API & configuration lookup:** Used AI to quickly check Expo and React Native API signatures for safe areas, gradients, status bars, and forwarded refs.
- **State & testing drafts:** Used AI to draft initial Redux slices, RTK Query endpoints, and Jest / React Native Testing Library test cases before adapting them to the project's data flow.
- **Debugging & docs:** Used AI as a sounding board while resolving TypeScript/dependency mismatches and organizing documentation.

## Review and correction
- **Forwarded `TextField` ref:** AI initially typed the forwarded ref using `TextInput` as a class instance type. I updated it to `ComponentRef<typeof TextInput>` to match the project's React Native component instance type and verified it with `npm run typecheck`.
- **Auth form keyboard handling:** AI initially placed the keyboard wrappers incorrectly. I refactored `AuthStack.tsx` so `KeyboardAvoidingView` and `ScrollView` properly wrap the full form content, chained input focus with React Native refs, and verified with `npm run typecheck`.
- **Component tests:** AI initially omitted Jest setup for `AsyncStorage` and native icon modules. I wrote an `AsyncStorage` Jest mock, installed `expo-asset`, and updated the test assertions to handle React 19 and React Native Testing Library async rendering until all 21 tests passed.

AI was used strictly as a productivity and drafting aid. I designed the app structure, reviewed and modified all generated code, and ensured no secrets, credentials, or personal data were included.