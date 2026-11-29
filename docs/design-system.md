# PokedexAI design system

Spec for the Figma file (the visual source of truth) and for `src/style/theme.ts` (the code mirror). **Names are identical in both places**: the Figma variable `color/brand/red` is `theme.color.brand.red` in code.

**Style in one line:** flat Pokédex hardware — red, white and ink, a thick dark outline instead of shadows, pixel font only for titles and numbers.

---

## 1. Figma file structure

**File:** [PokedexAI — Design System](https://www.figma.com/design/41ZdSR0cCwqhIOuNAmY3L5) (Starter plan: 3 pages, 1 variable mode).

| Page              | Contents                                                                                     |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `1 · Foundations` | Cover, color swatches, type specimens, space, radius and border — all bound to the variables |
| `2 · Components`  | Every component in section 3 as a component set with variants and text properties            |
| `3 · Screens`     | Phone frames (390 × 844) for each screen in section 5, built from component instances        |

Setup:

- **Variables**: collections `Primitives` (raw values, hidden from pickers), `Color` (semantic, aliases the primitives), `Space`, `Radius`, `Border`, `Motion`. A single mode, `Value`; dark mode needs a second mode (Professional plan). Each variable's code syntax is its path in code (`theme.color.brand.red`).
- **Sprites** in the Figma screens are colored circles standing in for the PokeAPI sprites the app loads at runtime.
- **Text styles** for typography (Figma variables don't hold full type styles).
- **Fonts**: `Press Start 2P` (Google Fonts, available in Figma) and `Inter` standing in for the system font (SF Pro/Roboto on device).
- Components use **Auto layout** and are bound to variables. Don't type raw hex or pixel values.

---

## 2. Tokens

### Color — `color/…`

| Variable                                                               | Value                                                     | Use                                            |
| ---------------------------------------------------------------------- | --------------------------------------------------------- | ---------------------------------------------- |
| `brand/red`                                                            | `#E3350D`                                                 | Primary actions, Pokédex shell, selected state |
| `brand/red-dark`                                                       | `#B22222`                                                 | Pressed red, button border                     |
| `brand/yellow`                                                         | `#FFCB05`                                                 | Highlights, badges (use sparingly)             |
| `brand/blue`                                                           | `#2A75BB`                                                 | Links, info                                    |
| `ink`                                                                  | `#1F1F1F`                                                 | Outlines, primary text, icons                  |
| `surface/base`                                                         | `#FFFFFF`                                                 | Screen background                              |
| `surface/muted`                                                        | `#F5F5F5`                                                 | Metric tiles, inputs                           |
| `surface/selected`                                                     | `#EEEEEE`                                                 | Selected list item, bar track                  |
| `border/subtle`                                                        | `#E0E0E0`                                                 | Dividers, inactive inputs                      |
| `text/primary`                                                         | `#1F1F1F`                                                 | Body text                                      |
| `text/secondary`                                                       | `#5F5F5F`                                                 | Supporting text (meets 4.5:1 on white)         |
| `text/muted`                                                           | `#8A8A8A`                                                 | Placeholders, unknown Pokémon, dex numbers     |
| `text/inverse`                                                         | `#FFFFFF`                                                 | Text on red/type colors                        |
| `status/success`                                                       | `#4CAF50`                                                 |                                                |
| `status/warning`                                                       | `#F5A623`                                                 |                                                |
| `status/danger`                                                        | `#E3350D`                                                 | Errors (same as brand red)                     |
| `overlay/strong`                                                       | `#000000` @ 75%                                           | Camera cards                                   |
| `overlay/soft`                                                         | `#000000` @ 50%                                           | Camera buttons                                 |
| `stat/very-low` · `below-average` · `good` · `excellent` · `legendary` | `#E3350D` · `#F5A623` · `#4CAF50` · `#2A75BB` · `#9B59B6` | Stat bars (< 50, < 90, < 120, < 150, ≥ 150)    |

**Camera (Scan)** — `color/camera/background · panel · text-subtle · border-muted · detection-label`: the dark camera screen keeps its own tokens until its redesign.

**Pokémon types** — `color/type/<name>`:

|                    |                  |                  |                  |                    |                 |
| ------------------ | ---------------- | ---------------- | ---------------- | ------------------ | --------------- |
| normal `#A8A878`   | fire `#F08030`   | water `#6890F0`  | grass `#78C850`  | electric `#F8D030` | ice `#98D8D8`   |
| fighting `#C03028` | poison `#A040A0` | ground `#E0C068` | flying `#A890F0` | psychic `#F85888`  | bug `#A8B820`   |
| rock `#B8A038`     | ghost `#705898`  | dragon `#7038F8` | dark `#705848`   | steel `#B8B8D0`    | fairy `#EE99AC` |

Text on a type color is `text/inverse`, except on light types (electric, ice, ground, steel, normal, fairy), where it's `ink`.

### Space — `space/…` (4 px grid)

| `space/1` | `space/2` | `space/3` | `space/4` | `space/5` | `space/6` | `space/8` |
| --------- | --------- | --------- | --------- | --------- | --------- | --------- |
| 4         | 8         | 12        | 16        | 20        | 24        | 32        |

Screen side padding is `space/4`. The gap between sections is `space/6`.

### Radius — `radius/…`

| `sm` | `md` | `lg` | `xl` | `pill` |
| ---- | ---- | ---- | ---- | ------ |
| 4    | 8    | 12   | 16   | 999    |

### Border — `border/…`

| `width/thin` | `width/default` | `width/thick` |
| ------------ | --------------- | ------------- |
| 1.5          | 2.5             | 3.5           |

The outline color is always `color/ink`, except list cards, which use `color/brand/red`. There are **no drop shadows** anywhere: elevation is shown with the outline.

### Motion — `motion/…` (ms)

| `fast` | `base` | `slow` | `transition` |
| ------ | ------ | ------ | ------------ |
| 220    | 450    | 600    | 900          |

These are already used in `src/constants/animation.ts`: Pokéball visibility, content entry, recognition fade and the Pokéball transition.

### Typography — text styles

| Style            | Font           | Size / line height | Weight | Use                                      |
| ---------------- | -------------- | ------------------ | ------ | ---------------------------------------- |
| `pixel/display`  | Press Start 2P | 16 / 24            | 400    | Pokémon name on Details, screen titles   |
| `pixel/title`    | Press Start 2P | 12 / 18            | 400    | Section and card titles ("TRAINER CARD") |
| `pixel/number`   | Press Start 2P | 10 / 14            | 400    | `#025`, counters `2/5`                   |
| `system/heading` | System (Inter) | 20 / 26            | 700    | Rare large text                          |
| `system/body`    | System (Inter) | 16 / 22            | 400    | Descriptions, list names                 |
| `system/label`   | System (Inter) | 14 / 18            | 600    | Buttons, chips, field labels             |
| `system/caption` | System (Inter) | 12 / 16            | 400    | Metadata, dates, stat values             |

Use the pixel font only in `UPPERCASE` and never for paragraphs.

---

## 3. Components

Every component lives in `2 · Components` as a component set. The **Code** column is the future path in `src/components/`.

| Component           | Variants / states                                                                           | Anatomy and tokens                                                                                                                                                                                                                                                                                 | Code                                             |
| ------------------- | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------ |
| **Button**          | `variant` primary · secondary · ghost; `state` default · pressed · disabled; `size` md · lg | Primary: fill `brand/red`, border `width/thick` `brand/red-dark`, text `system/label` uppercase `text/inverse`, radius `lg`, padding `space/3`×`space/5`. Secondary: fill `surface/base`, border `ink`, text `ink`. Ghost: no fill or border. Pressed: fill one step darker. Disabled: 40% opacity | `Button`                                         |
| **IconButton**      | `variant` plain · filled (overlay); `state`                                                 | 44×44 hit area, 24 px icon, filled = `overlay/soft` circle                                                                                                                                                                                                                                         | `IconButton`                                     |
| **ScanButton**      | default · pressed                                                                           | 64 px Pokéball: top `brand/red`, bottom `surface/base`, center 18 px circle, outline `width/thick` `ink`; sits 24 px above the TabBar                                                                                                                                                              | `ScanButton`                                     |
| **TabBar**          | `active` pokedex · trainer                                                                  | Height 64 + safe area, top border `width/thin` `border/subtle`, 2 tabs + ScanButton in the center. Tab: 24 px icon + `system/caption`; active = `brand/red`, inactive = `text/muted`                                                                                                               | `TabBar`                                         |
| **Header**          | with back · with action · logo only                                                         | Logo 220×48 centered, side IconButtons                                                                                                                                                                                                                                                             | `Header` (exists)                                |
| **PokemonListCard** | `status` known · unknown · discovered; `selected` true/false                                | Height 50, radius `pill`, border `width/default` `brand/red`, 32 px icon, `pixel/number` `text/muted` + name `system/body`. Unknown: silhouette, name `???` in `text/muted`. Discovered: small Pokéball mark on the right. Selected: fill `surface/selected`                                       | `screens/home/components/PokemonCard`            |
| **TypeBadge**       | one per type (18); `size` sm · md                                                           | Pill, fill `type/<name>`, text `system/label` capitalized (see the contrast rule above), padding `space/1`×`space/3`                                                                                                                                                                               | `TypeBadge`                                      |
| **Chip**            | `selected` true/false                                                                       | Pill, border `width/thin` `ink`, text `system/label`; selected: fill `ink`, text `text/inverse`                                                                                                                                                                                                    | `Chip`                                           |
| **SearchInput**     | empty · filled · focused                                                                    | Height 40, fill `surface/muted`, radius `md`, search icon, placeholder `text/muted`; focused: border `width/default` `ink`                                                                                                                                                                         | `SearchInput`                                    |
| **ProgressBar**     | `size` sm (6) · md (10)                                                                     | Track `surface/selected`, fill `brand/red` (or any color), radius `sm`                                                                                                                                                                                                                             | `ProgressBar`                                    |
| **StatBar**         | per stat color                                                                              | Label `pixel/number` 36 px wide + ProgressBar md colored by `stat/*` + value `system/caption`, right aligned                                                                                                                                                                                       | `screens/pokemonDetails/components/PokemonStats` |
| **Panel**           | `outline` ink · type color                                                                  | Fill `surface/base`, border `width/default`, radius `lg`, padding `space/4`, gap `space/4`                                                                                                                                                                                                         | `Panel`                                          |
| **MetricTile**      | —                                                                                           | Fill `surface/muted`, no border, radius `md`, `system/caption` label + `pixel/number` value                                                                                                                                                                                                        | `MetricTile`                                     |
| **TrainerCard**     | with avatar · without                                                                       | Panel with border `width/thick` `ink`; red strip on top with `pixel/title` "TRAINER CARD"; 56 px avatar (radius `md`, outline) + name `system/heading` + ID `pixel/number` + "Since …" `system/caption`                                                                                            | `screens/trainer/components/TrainerCard`         |
| **CaptureRow**      | —                                                                                           | 32 px icon, name `system/body` + date `system/caption`, `pixel/number` on the right, bottom divider `border/subtle`                                                                                                                                                                                | `screens/trainer/components/CaptureRow`          |
| **Skeleton**        | block · text line · circle                                                                  | Fill `surface/selected`, radius by shape, pulsing opacity 0.5↔1 (`motion/slow`)                                                                                                                                                                                                                    | `Skeleton`                                       |
| **EmptyState**      | —                                                                                           | 96 px illustration (silhouette or Pokéball), title `pixel/title`, body `system/body` `text/secondary`, optional Button                                                                                                                                                                             | `EmptyState`                                     |
| **Logo**            | —                                                                                           | Already done: `src/components/icons/PokedexLogo.tsx`                                                                                                                                                                                                                                               | `icons/PokedexLogo`                              |

---

## 4. Copy

The UI is in English. Use sentence case, except for pixel-font titles, which are uppercase. Buttons are verbs ("View details", "Try again", "Save"). Errors say what happened and what to do next ("Couldn't load this Pokémon. Try again.").

---

## 5. Screens (Foundation delivery)

| Screen                        | Contents                                                                                                                                                                                                                                                                                                                   |
| ----------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Pokédex**                   | Header (logo) · progress Panel "DISCOVERED 2/5" + ProgressBar + 5 icons · SearchInput · Chips (All / Discovered / Unknown) · large sprite + `#094` + name + "View details" Button on the left, curved list of PokemonListCards on the right · TabBar (Pokédex active)                                                      |
| **Details**                   | Top area filled with the main type color: back IconButton, sound IconButton, 160 px animated sprite, `#094`, name `pixel/display`, genus `system/caption` · TypeBadges · MetricTiles (height, weight, ability) · description · evolution line · StatBars + total · "Your capture" Panel (dashed outline in the type color) |
| **Details · locked**          | Silhouette, `???`, "Find this Pokémon with the camera to unlock its entry."                                                                                                                                                                                                                                                |
| **Details · loading / error** | Skeletons in place of each block / EmptyState with "Try again"                                                                                                                                                                                                                                                             |
| **Trainer · onboarding**      | EmptyState "WELCOME, TRAINER" + name input + avatar picker (6 options) + "Start" Button                                                                                                                                                                                                                                    |
| **Trainer**                   | TrainerCard · 2 MetricTiles (Discovered, Favorite type) · "Recent captures" list of CaptureRows · TabBar (Trainer active)                                                                                                                                                                                                  |
| **Scan**                      | Frame only in this delivery: camera + close IconButton + status card (the redesign comes later)                                                                                                                                                                                                                            |

The reference mockup is the one approved in the planning conversation, with the three phones (Pokédex, Details, Trainer).

---

## 6. Figma → code workflow

1. Build pages 1–3 in Figma following this doc.
2. Connect the Figma connector in Claude and share the file link. Claude reads the variables (`get_variable_defs`) and components (`get_design_context`, `get_screenshot`) and lists any divergences from this spec.
3. `src/style/theme.ts` mirrors the Figma variables, the components live in `src/components/`, and the dev-only `/design-system` route (open `pokedexai://design-system` on a dev build) shows every component so it can be compared side by side with Figma.
4. A token change starts in Figma and is mirrored to code in the same PR.
