# Goddess Arc

Daily self-development PWA using goddess archetypes. **NOT a period tracker** — cycle sync is an optional feature. The archetype engine is the core of everything.

## Commands

- `npm run dev` — start dev server (port 5173)
- `npm run build` — type check + production build
- `npm run test:run` — run all tests once
- `npm test` — run tests in watch mode

## Architecture

- React 18 + Vite 8 + TypeScript 6
- Tailwind CSS v4 (CSS-based theme in `src/index.css` via `@theme` block)
- TanStack Router for type-safe routing
- Framer Motion for animations
- Firebase Auth (email/password + Google) + Firestore
- `suncalc` for moon phase calculation
- `sonner` for toast notifications
- `lucide-react` for icons
- PWA via `vite-plugin-pwa` (Workbox)
- Hosted on Vercel

## Project Structure

```
src/
  pages/           — Route-level components (Home, Login, Signup, ForgotPassword, Onboarding, Settings)
  components/
    ui/            — Design system primitives (Button, Card, Input)
    shared/        — Reusable components (PageWrapper, ChipSelect, ProgressDots, Skeleton, OfflineBanner)
    onboarding/    — 4-step onboarding flow components
    home/          — ArchetypeCard, PlaceholderCard, LogPeriodModal
  hooks/           — useAuth, useArchetypeEngine
  services/        — firebase.ts, auth.ts, firestore.ts
  constants/       — archetypes.ts (phase data), theme.ts (Tailwind class maps)
  types/           — TypeScript interfaces
  content/         — Static JSON (onboarding options)
  lib/             — cn() utility
```

## Key Patterns

### CRITICAL: No dynamic Tailwind classes
Tailwind v4 purges classes at build time. Never use string interpolation like `` `bg-${color}-600` ``. Instead use the theme map in `src/constants/theme.ts` which maps phase names to pre-composed static class strings. Call `getPhaseTheme(phaseColor)` to get the right classes.

### Phase colors
4 goddess archetypes, each with a full 50-950 Tailwind color scale defined in `src/index.css`:
- `persephone` (deep indigo #312E81) — rest, intuition
- `artemis` (emerald #059669) — action, independence
- `aphrodite` (warm rose #E11D48) — connection, magnetism
- `hecate` (violet #7C3AED) — boundaries, wisdom

### Archetype Engine (`src/hooks/useArchetypeEngine.ts`)
The core of the app. Returns an `ArchetypeState` with phase info, colors, emoji, description.
- **Lunar mode** (default): Uses suncalc to map moon phase (0-1) to 4 quarters
- **Cycle mode** (opt-in): Maps menstrual cycle days to 4 phases
- Exported pure functions `getLunarPhase()` and `getCyclePhase()` for testing/use outside React
- `isCycleStale()` detects if user hasn't logged in 2+ full cycles

### Fonts
- `font-display` → Playfair Display (headings, goddess names)
- `font-body` → Inter (body text, UI)
- Loaded via Google Fonts in `index.html`

### Auth flow
- `AuthProvider` wraps app, exposes `{ user, userProfile, loading, refreshProfile }` via `useAuth()`
- Routes: `ProtectedRoute` (redirects to /login), `PublicRoute` (redirects to / if authed), `OnboardingRoute` (redirects to / if already onboarded)
- Auth errors mapped through `getFirebaseAuthErrorMessage()` for user-friendly messages
- Delete account handles `auth/requires-recent-login` gracefully

### Firestore
- Single collection: `users/{uid}` with `UserProfile` interface
- All writes include `updatedAt: serverTimestamp()`
- Offline persistence enabled via `enableIndexedDbPersistence`
- Security rules: user can only read/write their own document

### Animation conventions
- Page transitions: fade + slide up (300ms) via `PageWrapper`
- Onboarding steps: slide left/right with `AnimatePresence mode="wait"`
- Onboarding reveal (Step 4): staggered fade-in sequence (800ms total)
- Micro-interactions: `whileTap={{ scale: 0.95 }}` on tappable elements
- Placeholder cards: shimmer sweep effect on tap

## Testing

- Vitest + jsdom + React Testing Library
- Config: `vitest.config.ts` (separate from vite.config.ts)
- Tests in `src/hooks/__tests__/`
- 19 unit tests: lunar mode (4 quarters, day bounds), cycle mode (all phases, rollover, short/long cycles, all-4-phases), staleness detection

## Environment Variables

Copy `.env.example` to `.env` and fill in Firebase config. See `FIREBASE_SETUP.md` for step-by-step instructions.

```
VITE_FIREBASE_API_KEY=
VITE_FIREBASE_AUTH_DOMAIN=
VITE_FIREBASE_PROJECT_ID=
VITE_FIREBASE_STORAGE_BUCKET=
VITE_FIREBASE_MESSAGING_SENDER_ID=
VITE_FIREBASE_APP_ID=
```

## Phase 1 Status (Foundation) — COMPLETE

All 12 tickets built:
1. Project scaffolding ✓
2. Design system (Button, Card, Input, ChipSelect, ProgressDots, PageWrapper) ✓
3. Tailwind theme with 4 goddess color scales ✓
4. Firebase Auth (email/password, Google, password reset) ✓
5. Route protection (3-state: unauthed → login, authed no onboarding → onboarding, authed + onboarded → home) ✓
6. Onboarding flow (4 steps with progress dots, animated goddess reveal) ✓
7. Archetype Engine (lunar + cycle mode, rollover, edge cases) ✓
8. Log Period modal (start/end, rolling average recalculation) ✓
9. Home screen (archetype card, 3 interactive placeholder cards, streak counter) ✓
10. Settings (rhythm toggle, cycle data, intentions, notifications, logout, delete account) ✓
11. PWA (manifest, service worker, offline banner, cached shell) ✓
12. Error handling (ErrorBoundary, skeleton loaders, toasts) ✓

## Phase 2 Roadmap (Content & Engagement)

Placeholder cards on Home are ready for these features:
- **Today's Goddess Wisdom** — daily quote/insight per archetype phase
- **Daily Challenge** — phase-appropriate micro-challenge
- **Mood Check-in** — emotional tracking tied to archetype cycle
- **Streak system** — counter exists, needs persistence logic
- **Journal entries** — per-phase prompted journaling
- **Push notifications** — toggle exists, needs backend (Firebase Cloud Messaging)
