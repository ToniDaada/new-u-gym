# A New U Gym & Spa — Member App

React Native (Expo) member app: check in, track attendance, manage membership.

```bash
npm install
npm start        # then press i / a / w
npm run typecheck && npm run lint
```

Copy `.env.example` to `.env.local` and set `EXPO_PUBLIC_API_URL`.

## Branches

`main` is the basic scaffold; `development` integrates every feature below.

| Branch | Feature |
| --- | --- |
| `main` | Integrated app |
| `feat/qart-design-system` | Nugros font, type scale, spacing, Phosphor fill icons, floating tab bar |
| `feat/membership-redesign` | Member pass with QR, time remaining, renewal plans, bank transfer, payment history |
| `feat/activity-heatmap` | GitHub-style contribution grid (3/6/12 months) and month-by-month breakdown |
| `feat/check-in-sheet` | Check-in bottom sheet: phone scanner or phone sign-in, QR scan screen |
| `feat/notifications` | Notifications page, unread badge, filters |
| `feat/auth-screens` | Login, sign up, session store, route guards, log out |
| `feat/face-id` | Face ID / biometric unlock: lock screen, enable prompt, profile toggle |
| `feat/splash-screen` | Native splash, app icons, animated brand overlay |
| `feat/home-dashboard`, `feat/check-in`, `feat/activity-calendar`, `feat/membership-plan`, `feat/profile-settings` | First-pass screens (merged) |
