# Project conventions

Rules every change to PokedexAI follows — by people and by AI agents. When code and this file disagree, fix the code (or update this file in the same PR).

The visual source of truth is the Figma design system; its tokens and components are specified in [`docs/design-system.md`](docs/design-system.md).

## Folders

```
assets/                    static files only (png, json, tflite) — no .ts/.tsx
src/
  app/                     expo-router routes; each file only re-exports a screen
  screens/<screenName>/    index.tsx, styles.ts, use<ScreenName>*.ts
    components/            components used by this screen only
  components/<Name>/       shared UI (used by 2+ screens): index.tsx + styles.ts
  components/icons/        SVG icon components
  hooks/                   shared hooks
  providers/<name>/        context.ts, <Name>Provider.tsx, index.ts
  services/api/            remote data (PokeAPI): fetch, cache, mapping
  services/storage/        AsyncStorage persistence
  services/recognition/    model input/output processing
  constants/               static data and config
  style/                   design tokens (theme.ts) — the only place raw values live
  types/                   shared domain types
  utils/                   small pure helpers
```

A component starts in `screens/<screen>/components/`. Move it to `src/components/` when a second screen needs it.

## Code

- **Components**: `function Name(props: NameProps)` with `export default`. Props are a `type NameProps = { … }` right above the component. Wrap in `memo` only for list items.
- **Hooks, services, utils, constants**: named exports.
- **Imports**: always through aliases (`@Components/…`, `@Hooks/…`, `@Style/…`). No `../` imports.
- **Data flow**: screen → hook → service. Screens never call `fetch` or `AsyncStorage` directly.
- **Types**: raw API shapes are prefixed with `Api` (`PokemonApiStat`); app types are not. Use `type`, not `interface`.
- **Naming**: component files/folders `PascalCase`; screens, hooks, providers, services `camelCase`; constants `UPPER_SNAKE_CASE`; hooks start with `use`.
- **Language**: code, comments, commits and UI copy in English.
- **Debug output**: only behind `__DEV__`.

## Styling

- Styles go in a sibling `styles.ts` with `StyleSheet.create`. Inline styles only for runtime values (type color, percentages, safe-area insets).
- Every color, size, spacing, radius, font and duration comes from `@Style/theme`. No hex, `rgba`, named colors or magic numbers elsewhere — ESLint (`react-native/no-color-literals`) enforces colors.
- Spacing scale: `theme.space[1..8]` = 4, 8, 12, 16, 20, 24, 32 px (4 px grid).
- Text uses the `Text` variants from the design system (`display`, `title`, `number` in the pixel font; `body`, `label`, `caption` in the system font).
- The visual signature is the thick dark outline (`theme.border.width.default` in `theme.color.ink`) instead of shadows.
- Token names mirror the Figma variables 1:1 (`color/brand/red` → `theme.color.brand.red`). Until the theme is regenerated from Figma, `src/style/theme.ts` still uses the legacy names (`colors`, `spacing`).

## Tooling

```bash
yarn typecheck   # tsc, must be 0 errors
yarn lint        # eslint (expo + react-native + prettier)
yarn format      # prettier --write
```

The package manager is **Yarn 4** (`yarn.lock`). Don't add a `package-lock.json`.

## Git

- Branches: `feat/<topic>`, `fix/<topic>`, `refactor/<topic>`, `chore/<topic>`.
- Commits: [Conventional Commits](https://www.conventionalcommits.org) — `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`.
- Refactors that move or rename code don't change behavior in the same commit.
