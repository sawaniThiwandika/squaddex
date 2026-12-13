# AI Usage

## How AI was used

- Generated initial versions of shared UI components and feature-based source structure.
- Assisted with React Navigation, Redux Toolkit, RTK Query, validation, SecureStore, NetInfo, and offline caching.
- Assisted with Jest and React Native Testing Library test drafts.
- Assisted with documentation, screenshot organization, and final validation.

## Review and correction

AI initially used `TextInput` directly as a forwarded-ref type in `TextField`. I changed it to `ComponentRef<typeof TextInput>` because React Native's exported component instance type is the correct ref shape.

AI initially placed KeyboardAvoidingView boundaries incorrectly inside the auth forms. I rewrote `AuthStack.tsx` so the scroll view and keyboard wrapper correctly surround the complete Login and Register content, with chained input refs and Done-key submission.

For tests, AI initially assumed native modules worked automatically in Jest. I added an AsyncStorage mock and `expo-asset`, adjusted React 19 async rendering assumptions, and verified the final suite.

AI is a drafting assistant, not an author or copyright owner. I remain responsible for verifying code, tests, dependencies, security-sensitive logic, and submitted content.
