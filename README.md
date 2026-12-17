# PokedexAI

Expo / React Native Pokédex for Generation 1, with on-device Pokémon recognition from the camera (TFLite YOLO).

## Getting started

The project uses **Yarn 4** (`yarn.lock`). Camera, TFLite and audio need a native build, so Expo Go is not enough.

```bash
yarn install
yarn android        # builds and installs the dev client
yarn start          # Metro for an already installed dev client
```

Checks: `yarn typecheck`, `yarn lint`, `yarn format:check`.

### Standalone APK

```bash
npx expo prebuild --platform android
cd android
./gradlew app:assembleRelease -PreactNativeArchitectures=arm64-v8a
```

Output: `android/app/build/outputs/apk/release/app-release.apk`. It is signed with the debug keystore — fine for sideloading, not for the Play Store.

On Windows, keep the project in a short path (e.g. `C:\dev\PokemonAi`); deep paths break the native CMake/ninja build.

## Screens

| Route            | Screen                                                                                     |
| ---------------- | ------------------------------------------------------------------------------------------ |
| `/`              | Pokédex — discovery progress, search, All/Discovered/Unknown filters, circular list        |
| `/details?id=`   | Details — type-colored hero, cry, types, height/weight/ability, evolution line, base stats |
| `/trainer`       | Trainer — trainer card, discovery stats, recent captures (profile is a demo for now)       |
| `/recognition`   | Camera scan, opened from the Pokéball button in the tab bar                                |
| `/design-system` | Component showcase, dev builds only                                                        |

Navigation is a root `<Slot />`; the header and the tab bar are rendered by [`src/app/_layout.tsx`](src/app/_layout.tsx) depending on the route, so the Pokéball transition layer can sit behind every screen.

## Design system

Figma is the source of truth. Tokens live in [`src/style/theme.ts`](src/style/theme.ts) (the only file allowed to hold raw colors) and shared components in `src/components`. See [`docs/design-system.md`](docs/design-system.md) and [`CONVENTIONS.md`](CONVENTIONS.md).

## Recognition

The app runs a custom YOLO model on-device through `react-native-fast-tflite`, fed by live frames from `react-native-vision-camera`.

Pipeline:

```
Camera frame → resize to 640×640 → pokedex.tflite (YOLO)
→ NMS / confidence threshold (~50%) → unlock Pokémon → open details
```

- Model file: [`assets/model/pokedex.tflite`](assets/model/pokedex.tflite)
- Inference hook: [`src/hooks/usePokemonRecognition.ts`](src/hooks/usePokemonRecognition.ts)
- Model loading: [`src/hooks/useBundledTfliteModel.ts`](src/hooks/useBundledTfliteModel.ts) copies the bundled model to a local file first, because release builds can't read it straight from resources
- Post-processing: [`src/services/recognition/recognitionService.ts`](src/services/recognition/recognitionService.ts)

**Limitation:** recognition works best on images similar to the training dataset. Photos outside that domain often fail or score below the confidence threshold.

Only **5 Pokémon** are recognizable by the model:

| Label   | PokeAPI ID |
| ------- | ---------- |
| Eevee   | 133        |
| Gengar  | 94         |
| Lapras  | 131        |
| Scyther | 123        |
| Snorlax | 143        |

Defined in [`src/constants/pokemon.ts`](src/constants/pokemon.ts).

### Locked entries in the list

These five are not missing from the Gen 1 list — they start **unknown** (`???` / silhouette, `isPokemonKnown: false`). Every other Gen 1 Pokémon is already known.

After a successful detection (confidence ≥ ~50%), the app:

1. Marks that Pokémon as recognized
2. Shows its real name and sprite in the list
3. Navigates to the details screen

List building lives in [`RecognizedPokemonProvider`](src/providers/recognizedPokemon/RecognizedPokemonProvider.tsx).

### Persistence

Captures are stored with AsyncStorage as `{ pokeApiId, capturedAt }[]` under `@pokedexai/captures` ([`src/services/storage/recognizedPokemonStorage.ts`](src/services/storage/recognizedPokemonStorage.ts)). The older `@pokedexai/recognized-pokemon-ids` list is migrated once on first load. The trainer profile is stored under `@pokedexai/trainer`.

## Dataset

The on-device model was trained on the [pokemon-qa2cn](https://universe.roboflow.com/u-6tgo8/pokemon-qa2cn) dataset from Roboflow Universe.

- **Images:** 197
- **Classes:** Eevee, Gengar, Lapras, Scyther, Snorlax
- **Split:** 137 train · 50 validation · 10 test

## Animations

### Lottie (`lottie-react-native`)

Splash screen in [`src/app/_layout.tsx`](src/app/_layout.tsx) using [`assets/images/lottie/poke_splash.json`](assets/images/lottie/poke_splash.json). It loops while the app loads, then plays the closing frames before revealing the UI.

### Reanimated (`react-native-reanimated`)

- Circular list effect on Home — [`CircularListItem`](src/screens/home/components/CircularListItem/index.tsx)
- Content fade in/out between screens — [`usePokedexContentFade`](src/hooks/usePokedexContentFade.ts)
- Pokéball transition between Home and Details — [`PokeballTransitionProvider`](src/providers/pokeballTransition/PokeballTransitionProvider.tsx) + [`PokeballLayer`](src/components/PokeballLayer/index.tsx)
- Fade-to-black after a successful recognition — [`src/screens/recognition`](src/screens/recognition/index.tsx)

## Structure

- `src/app` — routes (Expo Router), thin re-exports of screens
- `src/screens/<name>` — screens with their own hooks and components
- `src/components` — shared design-system components and icons
- `src/hooks` — shared hooks (recognition, details, insets)
- `src/providers` — captures, trainer profile, Pokéball transition
- `src/services` — PokeAPI client, AsyncStorage, recognition post-processing
- `src/style/theme.ts` — design tokens
- `assets/model` — TFLite model
- `assets/images/lottie` — Lottie assets

## Roadmap

- [x] **Foundation** — design system, tab navigation, new Pokédex, complete Details, local Trainer
- [ ] Trainer onboarding (name and partner choice, parked)
- [x] **Scanner** — Pokéball scanner rings, lock-on and "Captured!" screen
- [ ] i18n — Portuguese (pt-BR) and English, following the device language
- [ ] Model v2 — recognize more Gen 1 Pokémon
- [ ] Type filter on the Pokédex
- [ ] Backend sync
- [ ] Dark mode
