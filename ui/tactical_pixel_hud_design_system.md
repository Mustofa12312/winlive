---
name: "Tactical Pixel HUD"
description: "16-bit RPG and Tactical HUD dark-mode productivity dashboard with sharp 0px pixel borders, classic 3D bevels, dithering headers, and pixel art iconography."
---

## Overview

Tactical Pixel HUD transforms a daily productivity workspace into a rugged, masculine 16-bit RPG command center and tactical field terminal. Built for focused execution, it pairs a deep charcoal pixel-grid canvas with military olive drab, steel blue, and burnt-orange telemetry accents. Every widget behaves like a tactile hardware module or retro game window—zero rounded corners, crisp 2px–4px pixel borders, hard 4px black drop shadows, and classic 3D beveled title bars.

## Colors

The palette is strictly **Dark Mode**, anchored by deep charcoal (`#121417`) and dark slate panels (`#1B1F24`, `#232830`) to eliminate glare while making tactical accents pop.

- **Charcoal (`#121417`)**: Primary canvas background overlaid with a subtle 16px/32px pixel grid.
- **Burnt Orange (`#D9531E`)**: High-visibility amber-orange for primary actions, active progress bars, pinned quest badges, and live clock highlights.
- **Olive Drab (`#4A5D23`)**: Military field green for completed quest states, active tactical status chips, and secondary action plates.
- **Steel Blue (`#2B4C7E`)**: Command-center blue for calendar headers, selected date tiles, and schedule blocks.
- **Pixel Black (`#000000`)**: Used exclusively for hard pixel drop shadows (`4px 4px 0px #000000`) and outer 2px–4px structural borders—never as a text background.

```yaml
colors:
  charcoal: "#121417"
  olive-drab: "#4A5D23"
  on-olive-drab: "#F2F7E6"
  steel-blue: "#2B4C7E"
  on-steel-blue: "#EEF4FF"
  burnt-orange: "#D9531E"
  on-burnt-orange: "#121417"
  pixel-black: "#000000"
  primary: "#D9531E"
  on-primary: "#121417"
  primary-container: "#822700"
  on-primary-container: "#FFDBCF"
  secondary: "#4A5D23"
  on-secondary: "#F2F7E6"
  secondary-container: "#2D3A14"
  on-secondary-container: "#D4ECA2"
  tertiary: "#2B4C7E"
  on-tertiary: "#EEF4FF"
  tertiary-container: "#1B3154"
  on-tertiary-container: "#D6E3FF"
  background: "#121417"
  on-background: "#E2E6EC"
  surface: "#181B20"
  surface-container-lowest: "#121417"
  surface-container-low: "#1E2229"
  surface-container: "#252A33"
  surface-container-high: "#2F3642"
  surface-container-highest: "#3A4250"
  on-surface: "#E2E6EC"
  on-surface-variant: "#9BA3B0"
  outline: "#4E5766"
  outline-variant: "#323844"
  error: "#E04F44"
  on-error: "#121417"
  success: "#6E9B3B"
  on-success: "#121417"
  warning: "#E09F3E"
  on-warning: "#121417"
```

## Typography

A three-tier pixel font hierarchy ensures retro authenticity without sacrificing scannability:

- **Press Start 2P** (`headline` / `display`): Reserved for the live digital clock, main greeting, and primary RPG-style widget headers.
- **Silkscreen** (`title` / `label`): Crisp, compact pixel font for buttons, status chips, calendar day headers, tabs, and dock labels.
- **VT323** (`body`): High-legibility terminal pixel font for task items, sticky note paragraphs, and agenda descriptions.

Icons: Inline Pixel Art SVG (`16x16` and `24x24` grid with `shape-rendering="crispEdges"` and `image-rendering: pixelated`). Do NOT use Material Symbols or smooth rounded icon fonts.

```yaml
typography:
  display-lg:
    fontFamily: "Press Start 2P"
    fontSize: 34px
    fontWeight: 400
    lineHeight: 40px
    letterSpacing: 1px
  display-lg-mobile:
    fontFamily: "Press Start 2P"
    fontSize: 22px
    fontWeight: 400
    lineHeight: 28px
    letterSpacing: 1px
  headline-md:
    fontFamily: "Press Start 2P"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  headline-sm:
    fontFamily: "Press Start 2P"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  title-md:
    fontFamily: "Silkscreen"
    fontSize: 14px
    fontWeight: 700
    lineHeight: 20px
    letterSpacing: 0px
  title-sm:
    fontFamily: "Silkscreen"
    fontSize: 12px
    fontWeight: 400
    lineHeight: 16px
    letterSpacing: 0px
  body-lg:
    fontFamily: "VT323"
    fontSize: 20px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "VT323"
    fontSize: 18px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  label-md:
    fontFamily: "Silkscreen"
    fontSize: 11px
    fontWeight: 400
    lineHeight: 14px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Silkscreen"
    fontSize: 10px
    fontWeight: 400
    lineHeight: 12px
    letterSpacing: 0px
```

## Layout & Spacing

Desktop-first **3-Column Tactical HUD Grid** (`1280px+`) matching the spatial arrangement of the productivity board:
- **Top Center**: `Jam & Sapaan` command bar.
- **Left Column**: `Kalender & Agenda` tactical planner.
- **Center Canvas**: Freeform `Sticky Notes` zone (metal plate, tactical clipboard, and quest card) over the dark pixel grid.
- **Right Column**: `Daftar Tugas` (top) and `Pengingat & Fokus` (bottom).
- **Bottom Center**: Floating `Dock` toolbar.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 12px
  gutter-lg: 16px
  gutter-xl: 24px
  section: 32px
  page-margin: 16px
```

## Elevation & Depth

No soft blurs or ambient shadows. Depth is achieved through **classic 16-bit window bevels** (1px–2px light top/left inner highlight `#4E5766`, dark bottom/right inner shadow `#0C0E11`), **2px–4px solid pixel borders**, and **hard offset pixel shadows** (`4px 4px 0px #000000`). Sticky notes replace soft washi tape with **pixel-dithered metal rivets or tactical header strips**.

## Shapes

Strictly **zero border-radius (`0px`)** across every container, button, badge, input, progress bar, and dock item.

```yaml
rounded:
  none: 0px
  sm: 0px
  DEFAULT: 0px
  md: 0px
  lg: 0px
  xl: 0px
```

## Motion & Micro-interaction

Instant, mechanical 16-bit tactile feedback. Buttons depress along the pixel shadow axis (`translate(2px, 2px)` with shadow reduced from `4px 4px` to `2px 2px`).

```yaml
motion:
  state-change:
    duration: 80ms
    delay: 0ms
    timingFunction: steps(2, end)
  surface-enter:
    duration: 150ms
    delay: 0ms
    timingFunction: steps(3, end)
```

## Voice & Content Strategy

All UI copy remains in **Bahasa Indonesia**, preserving the exact widget titles, dates, tasks, notes, and dock labels from the workspace while adopting a crisp, direct tactical-RPG command tone.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Chip** → `@components/chip.html` — `chip-action`, `chip-input`, `chip-with-icon`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`

## Do's and Don'ts

- **DO** use `rounded-none` (`0px`) on every single element—no exceptions.
- **DO** use hard pixel drop shadows (`4px 4px 0px #000000`) and 2px–3px solid borders.
- **DO** use pixel dithering patterns (CSS repeating checkerboard/stripe gradients) for sticky note top strips and progress bar tracks.
- **DO** render all icons as sharp 16x16 or 24x24 inline pixel-art SVGs (`shape-rendering="crispEdges"`).
- **DON'T** use any pastel colors, soft blurs, `backdrop-blur`, rounded corners, or smooth vector icons.
- **DON'T** load Material Symbols or smooth sans-serif/handwriting fonts.
