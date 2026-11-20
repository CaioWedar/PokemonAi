# PokedexAI

Expo / React Native Pokédex for Generation 1, with on-device Pokémon recognition from the camera (TFLite YOLO).

## Getting started

```bash
yarn install
yarn start
```

For native builds:

```bash
yarn android
# or
yarn ios
```

## Recognition

The app runs a custom YOLO model on-device through `react-native-fast-tflite`, fed by live frames from `react-native-vision-camera`.

Pipeline:

```
Camera frame → resize to 640×640 → pokedex.tflite (YOLO)
→ NMS / confidence threshold (~50%) → unlock Pokémon → open details
```

- Model file: [`assets/model/pokedex.tflite`](assets/model/pokedex.tflite)
- Inference hook: [`src/hooks/usePokemonRecognition.ts`](src/hooks/usePokemonRecognition.ts)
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

Recognized IDs are kept in memory (React Context `Set`) and persisted with AsyncStorage under `@pokedexai/recognized-pokemon-ids` ([`src/services/storage/recognizedPokemonStorage.ts`](src/services/storage/recognizedPokemonStorage.ts)). After a restart, previously unlocked Pokémon stay unlocked.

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

- `src/app` — routes (Expo Router)
- `src/screens` — screens
- `src/components` — UI
- `src/services` / `src/hooks` — recognition
- `src/providers` — recognized Pokémon state, transitions
- `assets/model` — TFLite model
- `assets/images/lottie` — Lottie assets
