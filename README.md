# Admin Panel (React Native · Expo)

An admin console for a driver, chauffeur and bike-taxi service, with a public landing page at `/`. Built from the admin wireframes (v1.3, 221 screens).
Six switchable colour themes (default **Aurora**); pick one from the palette icon in the top bar or in Account Settings.

Runs on **web (primary), Android tablets and iPad** from one codebase.

## Run it

```bash
npm install
npx expo start          # press w for web, or scan for a device
npm run typecheck       # tsc --noEmit
npm run build:web       # static web build in dist/
```

Expo SDK 58 · React Native 0.88 · Expo Router 58 · TypeScript.
Demo login: any input works. Admin: mobile → OTP → password. Sub Admin: email + password → OTP (2FA).

## Project structure

```
src/
  app/                      # Expo Router: every file is a screen
    (auth)/                 # login, otp, password, forgot, create-password
    (panel)/                # guarded shell: sidebar + top bar
      dashboard.tsx
      users/                # customers, drivers, chauffeurs, bike-riders
      rides/                # heat-map, bookings, bike-bookings, create-booking, coupons, push-notifications
      alerts/               # sos, notifications
      finance/              # revenue, payout, commission, fare
      company/              # sub-admins, penalty, leaderboard, reward-coins, services, operational-area,
                            # banners, support, ratings, cms, home-settings, account
  components/ui/            # design system: Button, Input, Select, Toggle, Tabs, DataTable (+CSV export),
                            # AppModal / Success / Confirm / Reason / SendMessage modals, OtpInput, MapCanvas, Stepper…
  components/shell/         # Sidebar (collapsible), TopBar (SOS + notification counts), AuthCard, ThemePicker
  features/                 # shared module logic: partners.tsx (driver/rider/chauffeur modals), bookingModals.tsx
  styles/                   # ALL styles, one file per page/component, mirroring the folders above:
    auth/                   #   login.styles.ts, otp.styles.ts, _layout.styles.ts …
    panel/                  #   dashboard.styles.ts, users/customers.styles.ts, rides/bookings.styles.ts …
    components/ui|shell/    #   primitives.styles.ts, DataTable.styles.ts, Sidebar.styles.ts …
    features/               #   partners.styles.ts, bookingModals.styles.ts
    root/                   #   _layout.styles.ts (app root)
  navigation/menu.ts        # side menu
  data/                     # mock data
  theme/                    # theme presets, colors, gradients, radius, shadows
assets/brand/               # logo.png, logo-light.png (white text for dark backgrounds)
```

## Deploy to Netlify

**Drag and drop (no account needed to start):**
1. Build the website: `npm run build:web` → creates the `dist/` folder (already includes `_redirects`). Always use this command, not plain `expo export`: it also moves the icon fonts out of a `node_modules` folder, which Netlify refuses to upload.
2. Open https://app.netlify.com/drop and drag the **`dist` folder** onto the page.
3. To update later: rebuild and drag the new `dist` folder onto your site's **Deploys** page.

**From GitHub (auto-deploy on every push):** push this project to GitHub, then in Netlify choose
*Add new project → Import an existing project*. `netlify.toml` already sets the build command
(`npm run build:web`), the publish folder (`dist`) and the single-page-app redirect.

`public/_redirects` (`/* /index.html 200`) makes links like `/dashboard` work on refresh.

## Styles

React Native has no `.css` files: styles are `StyleSheet.create` objects. Every page and component imports its own
style file from `src/styles/…` (for example `src/app/(panel)/users/customers.tsx` → `src/styles/panel/users/customers.styles.ts`).
Style files live outside `src/app` because Expo Router treats every file in `src/app` as a page.
Only values that change at runtime (selected state, screen width, animation values) stay inline, next to the logic that drives them.
Colours, radii and fonts come from `src/theme` so the theme picker still re-skins everything.

## Wiring the backend

- **Data:** every screen reads from `src/data/mock.ts`. Swap those arrays for API hooks (React Query works well) and keep the `Column<T>` definitions as they are.
- **Auth:** `src/context/auth.tsx` has `signIn` / `signOut` stubs. On web the session persists in localStorage; on native, use `expo-secure-store` for the token.
- **Maps:** `MapCanvas` is a styled, key-free preview. Replace it with `react-native-maps` (native) or the Google Maps JS API (web). Pins already use percentage coordinates.
- **Exports:** `exportCsv()` downloads a UTF-8 CSV with a BOM, which opens cleanly in Excel. Switch to a server-side `.xlsx` endpoint if formatting is needed.
- **Third-party APIs:** KYC verification, vehicle lookup, Acko insurance and payment gateway are marked in the UI with notes where they plug in.
