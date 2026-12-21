# A New U Gym & Spa — member app

Expo SDK 58 · expo-router · TypeScript (strict) · zustand · TanStack Query · Phosphor icons.
Conventions mirror `qart-mobile-app-rn`:

- `@/` aliases `src/`. Layout: `api/ app/ components/ constants/ context/ hooks/ lib/ stores/ types/ utils/`.
- Colours/spacing only from `src/constants/theme.ts` via `useTheme()`; never hard-code hex in screens.
- Text through `@/components/shared/app-text`, pages through `@/components/shared/screen`.
- Icons: `phosphor-react-native` (`HouseIcon` style names), no emoji/glyph icons.
- Font is Nugros (copied from Qart); use `Fonts.*` families or the shared `Text`, which maps `fontWeight` to a family. Sizes come from `FontSizes` (1.05 responsive scale).
- Tab bar is the floating pill in `components/app-tabs.tsx`; screens inside tabs use `Screen` (adds `BottomTabInset`).
- Persisted client state in zustand stores under `src/stores`.
- Checks before committing: `npm run typecheck && npm run lint`.

Design reference: `a-new-u-prototype.html` (member app prototype).
