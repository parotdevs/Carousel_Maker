# Carousel Maker — Agent & Prompt Instructions

Anyone using this repository can generate crisp, editorial Instagram carousels (`1080×1350` or `1080×1080`) and studio Reels (`1080×1920`) simply by prompting an AI agent with a topic, code snippet, or URL.

## Required Reading Before Creating Any Visuals

1. Read `brand/design.md`, `brand/design.json`, and `DESIGN.md` for color tokens, typography rules, pacing limits, and the banned ("Never") list.
2. Read `brand/about_me/` for brand voice and audience context.
3. Read `engine/SCHEMA.md` for all 11 slide templates, JSON fields, and inline rich-text syntax (`{{accent}}`, `[[pill]]`, `~~underline~~`, `((loop|TAG))`, `` `code` ``, `**bold**`).
4. Browse `references/README.md` and `references/posts/` for layout rhythm and visual craft inspiration.

## Standard Generation Workflow

1. Create a deck via `npm run new-post -- <slug>` (or write `posts/<slug>/slides.json` directly).
2. Keep slides scannable: `15–45` words max per slide, `3–7` words per line, alternate template types across slides, and omit the `Swipe` footer on the final `cta` slide.
3. Render PNGs and `preview.html`:
   ```bash
   npm run render -- posts/<slug>/slides.json
   ```
4. Visually inspect the rendered PNGs in `output/<slug>/slide-*.png` to verify spacing, contrast, and alignment before delivering.

## Customizing for Another Brand

To adapt this engine to any other Instagram page or brand:
1. Replace `brand/assets/logo-mark-tight.png` (and `logo-mark.png`).
2. Update `brand/design.json` (`brand.handle`, `brand.website`, colors, fonts) and `brand/design.md`.
3. Run `npm run guide` to regenerate `brand/style-guide.html` and `brand/style-guide.png`.
