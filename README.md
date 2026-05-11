# StreamList — OTT App (Expo + React Native)

A faithful React Native port of the **StreamList** OTT design from Stitch
("The Cinematic Curator" design system). All six screens, the design tokens,
and the reusable components from the mockups are reproduced here in idiomatic
React Native.

---

## Stack

- **Expo** SDK 54 (matches the App Store / Play Store version of Expo Go)
- **React Native** 0.81.5 + **React** 19.1
- **React Navigation** v7 (`@react-navigation/native-stack`)
- **expo-linear-gradient** for hero / card overlays
- **expo-blur** for the glassmorphic bottom navigation and detail header
- **@expo/vector-icons** v15 (Material Icons) for the icon set
- **@expo-google-fonts/manrope** + **@expo-google-fonts/inter** for typography
- **New Architecture is enabled** (default for SDK 54)

---

## Project structure

```
.
├── index.js                # registerRootComponent(App) — required for SDK 50+
├── App.js                  # Font loading, SafeAreaProvider, status bar
├── app.json                # Expo config (dark mode + new arch)
├── babel.config.js
├── package.json
├── theme/
│   └── index.js            # colors, fonts, spacing, radii, shadows
├── data/
│   └── mockData.js         # Mock movies, genres, watchlist, cast, etc.
├── navigation/
│   └── AppNavigator.js     # Native-stack navigator (6 screens)
├── components/
│   ├── TopAppBar.js        # HomeAppBar / BrandAppBar / DetailAppBar
│   ├── BottomNavBar.js     # Glassmorphic 4-tab nav with active state
│   ├── Chip.js
│   ├── PrimaryButton.js    # Solid coral or brand-gradient CTA
│   ├── SecondaryButton.js  # Surface or outlined variant
│   ├── PosterCard.js       # Watchlist 2:3 card with rating + remove + Details
│   ├── CarouselCard.js     # Home row 140×210 card
│   ├── SectionHeader.js    # Title + "See All"
│   ├── SearchInput.js
│   └── RatingBadge.js
└── screens/
    ├── HomeScreen.js
    ├── SearchScreen.js
    ├── SearchResultsScreen.js
    ├── WatchlistScreen.js          # populated state
    ├── WatchlistEmptyScreen.js     # empty state — typography matches the populated one
    └── MovieDetailScreen.js
```

---

## Running the app

```bash
# 1. Install dependencies
npm install

# 2. Make sure native module versions match the installed Expo SDK
npx expo install --check

# 3. Start the dev server
npm start
```

Then press `i` (iOS simulator), `a` (Android emulator), or scan the QR code
with the Expo Go app on a physical device.

> If you intend to use a different Expo SDK version, run
> `npx expo install` for each native dep so versions stay in sync.

### Troubleshooting

**"Project is incompatible with this version of Expo Go"** — your installed
Expo Go binary supports a different SDK than the one in `package.json`.

- The App Store / Play Store build of Expo Go currently supports **SDK 54**
  (this project's target).
- If you've upgraded Expo Go via TestFlight or sideload, you may have a newer
  SDK; bump `"expo"` in `package.json` to the matching version, then run:

  ```bash
  rm -rf node_modules package-lock.json
  npm install
  npx expo install --fix      # aligns every native dep to the new SDK
  npx expo start --clear      # clears Metro cache before starting
  ```

- If you're on an older Expo Go and can't upgrade, downgrade `"expo"` and
  rerun the same commands. The matching native-dep versions for any SDK can
  be found at <https://docs.expo.dev/versions/latest>.

**"Unable to resolve module …" after switching SDKs** — clear caches:

```bash
rm -rf node_modules package-lock.json .expo
npm install
npx expo start --clear
```

---

## Navigation map

The whole app is a single native-stack:

| Route             | Screen                  | Reached from                                  |
| ----------------- | ----------------------- | --------------------------------------------- |
| `Home`            | `HomeScreen`            | initial route, bottom-nav **Home** tab        |
| `Search`          | `SearchScreen`          | bottom-nav **Search** tab                     |
| `SearchResults`   | `SearchResultsScreen`   | submitting search input or tapping a chip     |
| `Watchlist`       | `WatchlistScreen`       | bottom-nav **Watchlist** tab                  |
| `WatchlistEmpty`  | `WatchlistEmptyScreen`  | navigate manually (or wire to filtered state) |
| `MovieDetail`     | `MovieDetailScreen`     | tapping any poster / hero CTA / Details       |

The bottom-nav `Profile` tab is intentionally disabled (matches the Stitch
mock, which greys it out on the Search Results screen).

To preview the empty Watchlist, swap `Stack.Navigator`'s `initialRouteName` to
`"WatchlistEmpty"` in `navigation/AppNavigator.js`, or add a button somewhere
that calls `navigation.navigate('WatchlistEmpty')`.

---

## Design system mapping

All Tailwind tokens from the Stitch HTML are mirrored in `theme/index.js`:

| Token (Stitch)              | Theme key                  |
| --------------------------- | -------------------------- |
| `surface #131313`           | `colors.surface`           |
| `surface_container_low`     | `colors.surfaceContainerLow` |
| `surface_container_highest` | `colors.surfaceContainerHighest` |
| `primary #FFB3AE`           | `colors.primary`           |
| `primary_container #FF5351` | `colors.primaryContainer`  |
| `secondary_container #822625` | `colors.secondaryContainer` (active chips) |
| `on_surface #E5E2E1`        | `colors.onSurface`         |
| `on_surface_variant #E4BDBA` | `colors.onSurfaceVariant` |
| brand override `#E5383B`    | `colors.brand` (logo + active tab) |

Typography uses **Manrope** for headlines (with negative letter-spacing for
the "editorial" look) and **Inter** for body and labels.

---

## Notes & follow-ups

- **Image URLs** in `data/mockData.js` use `picsum.photos` placeholders so the
  app works offline-of-Stitch. Replace them with your real CDN once available.
- **Header consistency**: the original Stitch Home screen uses a `notifications`
  bell instead of the avatar shown on every other screen. That difference is
  preserved here as `<HomeAppBar />` vs `<BrandAppBar />`. If you want a fully
  unified header, swap `HomeAppBar` for `BrandAppBar` in `HomeScreen.js`.
- **Bottom-nav routing**: tab taps use `navigation.navigate(name)`. For true
  tab-style behaviour (resetting stack on tab switch), consider swapping
  `@react-navigation/native-stack` for `@react-navigation/bottom-tabs` later.
- **Profile tab**: disabled; wire it up by removing it from the `disabled`
  prop in `BottomNavBar.js` and adding a corresponding screen.
- **Reference HTML**: the original Stitch mockups are kept under
  `stitch-screens/` for visual reference.
