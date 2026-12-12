# Carousel Maker (`@parotdevs`)

Prompt-driven editorial Instagram Carousel & Reel Slide Engine. Designed so **anyone can generate publication-grade `1080×1350` carousels and `1080×1920` studio comparison frames simply by prompting an AI coding agent** (Antigravity, Claude Code, Cursor, Codex, or Gemini CLI)—with zero Figma or Canva manual layout work and zero generic AI slop.

---

## How Anyone Can Generate a Carousel by Prompting

1. **Clone & install once:**
   ```bash
   git clone https://github.com/parotdevs/Carousel_Maker.git
   cd Carousel_Maker
   npm install
   npm run setup:browser   # skips download if Chrome/Edge/Playwright is already installed
   ```

2. **Open this folder in your AI coding agent and prompt naturally:**
   - *"Create a 7-slide Instagram carousel explaining Redis caching strategies for backend devs and render it."*
   - *"Make a carousel comparing REST vs GraphQL vs gRPC using `cover-pill`, `matrix-rows`, `before-now`, and `cta`."*
   - *"Turn this Postgres bug postmortem into a 6-slide `@parotdevs` carousel with real code proof cards."*
   - *"Customize `brand/` for my own handle `@yourhandle` with navy `#0F172A` + amber `#B45309`, regenerate the style guide, and make a cover slide."*

   Because `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursorrules`, `.agents/skills/create-carousel/SKILL.md`, `brand/design.json`, and `engine/SCHEMA.md` are baked into the repo, your AI agent automatically reads the design system, writes `posts/<slug>/slides.json`, renders crisp PNGs into `output/<slug>/`, and inspects the rendered slides visually.

---

## Manual CLI Usage

```bash
# 1. Regenerate brand style guide (brand/style-guide.html + brand/style-guide.png)
npm run guide

# 2. Scaffold a starter carousel deck
npm run new-post -- my-architecture-topic

# 3. Render 1080x1350 PNG slides + interactive preview.html into output/<slug>/
npm run render -- posts/connection-pool-architecture/slides.json
```

If you already have Google Chrome or Microsoft Edge installed and want to point directly to it without running `npm run setup:browser`, set `CHROME_PATH=/path/to/chrome` (or `PAROT_CHROME_PATH`).

---

## Repository Structure

| Path | Purpose |
|---|---|
| `brand/` | Brand identity (`design.json`, `design.md`, `about_me/`, logo assets, generated `style-guide.html` & `style-guide.png`) |
| `DESIGN.md` | Stitch / semantic visual system spec & banned AI patterns |
| `engine/` | Offline Node.js + Playwright + bundled `@fontsource` renderer (`tokens.js`, `svg-accents.js`, `styles.js`, `templates.js`, `render.js`, `render-guide.js`, `new-post.js`, `SCHEMA.md`) |
| `posts/` | Source slide decks (`connection-pool-architecture/`, `parot-design-showcase/`) |
| `references/` | Teardown vault of `@parotdevs` grid + Instagram/Threads layout references + `references/inbox/` drop zone |
| `.agents/skills/` | Cross-agent `create-carousel` workflow skill (`SKILL.md`) |

---

## 11 Built-In Slide Templates (`engine/SCHEMA.md`)

- **Editorial & Hooks:** `cover-editorial`, `cover-pill`, `cta`
- **Engineering Proof:** `split-proof`, `wide-proof`, `stack-compare`
- **Structured Breakdowns:** `before-now`, `matrix-rows`, `flywheel`, `checklist`
- **Dark Studio Reels (`4:5` / `9:16`):** `benchmark-hud`

---

## Customizing for Your Own Brand

1. Replace `brand/assets/logo-mark-tight.png` (and `logo-mark.png`).
2. Edit `brand/design.json` (`brand.handle`, `brand.website`, colors, typography) and `brand/design.md`.
3. Run `npm run guide` to regenerate your visual style guide, then render any deck with `npm run render -- posts/<slug>/slides.json`.
