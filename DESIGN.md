# Design System: Parot Devs (`@parotdevs`)

## 1. Visual Theme & Atmosphere
An editorial-meets-engineering visual system for **Parot Devs** (`@parotdevs`, `parot.dev`). Light carousels feel like a sharp systems architect's notebook—warm alabaster graph-paper grid (`#FAF9F5`), high-contrast editorial serif hooks, generous breathing room, and tactile dark-pine UI proof cards lifting cleanly off the page. Video benchmarks and Reels shift into a calm, high-contrast **Deep Pine Studio** (`#0A1415`) with chamfered emerald/chartreuse HUD meters.

## 2. Color Palette & Roles
- **Alabaster Paper** (`#FAF9F5`) — Primary light carousel canvas with `rgba(8, 69, 72, 0.055)` `36px` architectural square grid.
- **Pure Card Surface** (`#FFFFFF`) — Elevated diagram and chart containers.
- **Pine Tint Neutral** (`#EFF3F1`) — Secondary pills, `BEFORE` comparison cards, and neutral containers.
- **Chartreuse Hint Surface** (`#F3F7EA`) — Subtle highlight surface for `NOW` / solution cards.
- **Obsidian Pine Ink** (`#0F1A1B`) — Primary dark typography on light backgrounds (`16.84:1` contrast).
- **Slate Pine** (`#4A5D5E`) — Secondary captions, helper copy, and metadata (`6.6:1` contrast).
- **Deep Pine** (`#084548`) — Logo stem color for structural emphasis, left-accent bars, and dark badges (`10.2:1` contrast).
- **Parot Emerald** (`#047857` / `#059773`) — Single signature light-mode accent for focal words, highlight pills (`5.48:1`), step circles, brush underlines, and hand-drawn arrows (`5.21:1` vs `#FAF9F5`).
- **Deep Pine Studio** (`#0A1415` / `#101E20`) — Dark canvas for floating terminal/UI proof cards and Reel backgrounds (`#F3F6F5` is `17.18:1`).
- **Chartreuse Spark** (`#DDE888`) — Dark-surface-only highlight taken from the Parot logo tip (`14.21:1` on `#0A1415`).

## 3. Typography Rules
- **Display Serif:** `Instrument Serif` — Cover headlines and editorial hooks; tight tracking (`-0.02em`), 1–2 focal words in Parot Emerald.
- **Bold Display Sans:** `Space Grotesk` — Pill-highlight covers and studio HUD headers (`700`, `-0.025em`).
- **Body:** `Plus Jakarta Sans` — Short 3–7 word lines (`1.42` leading), high-contrast `#0F1A1B` or `#4A5D5E`.
- **Mono:** `JetBrains Mono` — `BEFORE`/`NOW` badges, terminal/code proof cards, HUD timestamps, and system metrics.
- **Annotation:** `Caveat` — Minimal hand-drawn edge notes paired with SVG arrows.
- **Banned:** `Inter`, generic system fonts, or serif fonts inside dark code/UI proof cards.

## 4. Component Stylings
- **Highlight Pills:** Rounded (`12px`) solid `#047857` pills with crisp `#FFFFFF` bold display text (`Space Grotesk`).
- **Proof Cards:** Dark Pine Slate (`#101E20`) containers (`20px` radius) with subtle `1px` sage border (`rgba(86, 177, 142, 0.24)`) and diffused neutral shadow—never paired with harsh neon glows.
- **Comparison Cards (`BEFORE` / `NOW`):** Rounded `16px` containers with a `6px` solid left bar (`#4A5D5E` on `#EFF3F1` for `BEFORE`; `#047857` on `#F3F7EA` for `NOW`) and `JetBrains Mono` typography.
- **Step Badges:** Thin `2px` `#047857` circle rings (`56px`) with centered two-digit numbers (`01`–`09`), or solid `#047857` badges in numbered checklists.
- **HUD Verdict Cards (Reels):** Dark translucent `#101E20` containers with a `12px` top-right chamfered corner, bold metric + `/10` readout, uppercase tracked label, and 10-segment emerald/chartreuse bar.

## 5. Layout Principles
- Portrait `4:5` (`1080×1350`) primary Instagram carousel format with `76px` horizontal margins and `68px`–`72px` vertical safe padding.
- Alternate cover, 2-column split, wide bottom-card stack, `BEFORE/NOW` stack, matrix rows, flywheel, and checklist layouts across slides.
- Clean spatial separation: SVG pointer arrows travel across whitespace to target coordinates without obscuring text.

## 6. Motion & Interaction (Reels & Interactive Preview)
- Exponential ease-out transitions (`cubic-bezier(0.16, 1, 0.3, 1)`), no bouncy/elastic presets.
- Transform/opacity animations only when exporting animated frames.

## 7. Anti-Patterns (Banned)
- No emojis anywhere on slides.
- No `Inter` font.
- No pure `#000000` surfaces or purple/pink AI neon glows.
- No Chartreuse `#DDE888` text on light backgrounds.
- No fabricated metrics (`99.99%`, `10x faster`) unless real measured numbers are provided.
- No `Swipe` footer bar on the final CTA slide.
- No dense paragraphs (> 45 words per slide).
