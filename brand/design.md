# Parot Devs (`@parotdevs`) — Instagram & Reels Design System

**Dated:** 2026-12-12  
**Brand:** Parot Devs (`@parotdevs` · `parot.dev`)  
**Mission:** *"Bunch of Engineers building scalable systems • Web • AI • Architecture • Sharing what we learn"*  
**Logo Assets:** [logo-mark-tight.png](assets/logo-mark-tight.png) · [logo-mark.png](assets/logo-mark.png)

---

## 1. Visual Personality & Two-Lane System

- **Three words:** **Editorial · Technical · Tactile**
- **Why two complementary lanes:** Your `@parotdevs` grid covers deep engineering breakdowns (carousels) and live architecture/model comparisons (Reels/short videos). Both share one unmistakable Parot Devs DNA anchored directly to your emerald-pine-to-chartreuse logo:
  - **Lane A — Editorial Grid Carousels (`4:5` `1080×1350` or `1:1` `1080×1080`):** Warm alabaster graph-paper surface (`#FAF9F5`) paired with high-contrast serif headlines, clean sans-serif micro-copy, hand-drawn emerald SVG accents, and floating dark-pine UI/code proof cards.
  - **Lane B — Studio Benchmark & System Reels (`9:16` `1080×1920` or `4:5` `1080×1350`):** Deep pine studio slate (`#0A1415` → `#101E20`), rounded presentation cards (`16px` radius), crisp top pill headers, and chamfered HUD score/metric meters lit with **Parot Emerald** (`#059773`) and **Chartreuse Spark** (`#DDE888`).

---

## 2. Color Tokens & Verified Contrast

Derived directly from pixels sampled from `brand/assets/logo-mark.png`:

| Role | Name | Hex | Why & Contrast |
|---|---|---|---|
| Carousel Canvas | **Alabaster Paper** | `#FAF9F5` | Warm neutral paper background with `rgba(8, 69, 72, 0.055)` `36px` graph grid—avoids sterile `#FFFFFF` and generic beige AI slop. |
| Primary Ink | **Obsidian Pine** | `#0F1A1B` | Primary display and body text on light canvas (`16.84:1` contrast vs `#FAF9F5`). |
| Muted Ink | **Slate Pine** | `#4A5D5E` | Secondary annotations and metadata (`6.6:1` contrast vs `#FAF9F5`). |
| Brand Structural | **Deep Pine** | `#084548` | Logo stem color; dark serif contrast words, left accent bars, and dark badge backgrounds (`10.2:1` vs `#FAF9F5`). |
| Primary Accent | **Parot Emerald** | `#047857` / `#059773` | Logo sweep color; focal headline phrases, highlight pills (`#FFFFFF` on `#047857` is `5.48:1`), circular step rings, brush underlines, and connector arrows (`5.21:1` on `#FAF9F5`). |
| Secondary Tint | **Sage Mint** | `#56B18E` | Logo inner curve; subtle borders and dark-card labels. |
| Dark UI Surface | **Deep Pine Slate** | `#0A1415` / `#101E20` | Floating terminal/code/product proof cards and Lane B video framing (`#F3F6F5` text is `17.18:1`, `#9CB3B2` on `#101E20` is `7.74:1`). |
| Dark-Only Highlight | **Chartreuse Spark** | `#DDE888` | Logo lime tip; **ONLY** used on `#0A1415` / `#101E20` dark surfaces (`14.21:1` contrast) for HUD progress fills and terminal highlights. |

---

## 3. Typography Stack (Bundled Offline via `@fontsource`)

Never use `Inter`, `Times New Roman`, or generic system defaults.

- **Editorial Display (`Instrument Serif`):** Used for cover hooks and high-craft carousel headlines (`64px–88px`, line-height `1.04`, tracking `-0.02em`). Highlight 1–2 focal words in **Parot Emerald** (`#047857`).
- **Bold Grotesk Display (`Space Grotesk`):** Used for bold pill-highlight covers, section headers, and Reel model header pills (`52px–76px`, weight `700`, tracking `-0.025em`).
- **Body & UI Copy (`Plus Jakarta Sans`):** Clean, legible mobile-first sans-serif (`26px–32px` on 1080px slides, `1.42` line-height, 3–7 words per line).
- **Technical Mono (`JetBrains Mono`):** Code proof cards, `BEFORE / NOW` badges, terminal logs, system metrics, and `@parotdevs` HUD tags.
- **Handwritten Margin Note (`Caveat`):** Sparingly used for short slanted edge callouts pointing to UI controls (`"Fewer turns = cleaner context."`).

---

## 4. Slide Architecture & Pacing Rules

1. **One Idea Per Slide:** Readers spend 2–3 seconds per carousel frame on mobile. Target 15–40 words max per slide and maintain 35–45% clean negative space.
2. **Alternate Layout Archetypes Across Slides:** Never repeat the exact same card grid on consecutive slides. Alternate among:
   - `cover-editorial` / `cover-pill` (Slide 1 hook)
   - `split-proof` (`01` step circle + left beats + right dark UI/code card + curved arrow)
   - `wide-proof` (top headline + wide horizontal dark UI/architecture card)
   - `before-now` (`BEFORE` cool-gray vs. `NOW` chartreuse-tinted monospace cards with thick Pine/Emerald left bar)
   - `stack-compare` (`✕ Fragile` vs. `✓ Scalable` dark UI cards)
   - `matrix-rows` (`Pattern / Tool → Production Role` two-column pill rows)
   - `flywheel` (3-node architecture cycle with curved arrows)
   - `checklist` (numbered solid Emerald badges `1–5` + dashed takeaway cards)
   - `benchmark-hud` (2-up or 3-up cards + chamfered HUD verdict meters)
   - `cta` (centered closer; omit the `Swipe →` footer)
3. **Human-Crafted SVG Details:** Use tapered brush underlines, hand-drawn oval word loops with tilted tags, curved arrows connecting explanatory text to UI targets, and thin `1.5px` step rings.
4. **Persistent Footer Rule:** Slides `1` through `N-1` share a thin bottom divider with the crisp Parot Devs logo mark + `@parotdevs` on the left and an outlined `Swipe →` pill on the right. The final CTA slide omits `Swipe`.

---

## 5. Never List (Strictly Banned)

- **Never** use `Inter`, generic system fonts, or rainbow/purple AI gradients.
- **Never** use pure `#000000` backgrounds or neon outer-glow box shadows.
- **Never** put `#DDE888` chartreuse text on light `#FAF9F5` surfaces.
- **Never** place generic emojis (`🚀`, `🔥`, `💡`) inside slide headers or bullets.
- **Never** fabricate metrics, fake uptime (`99.99%`), or dummy stats—every metric in a slide must come from real code, measured benchmarks, or explicit user input.
- **Never** let text overlap UI cards, arrows, or edges; verify every export via rendered PNG inspection.
