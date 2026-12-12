---
name: create-carousel
description: Generate and render on-brand Instagram carousels (1080x1350 / 1080x1080) or Reels frames (1080x1920) from any user prompt, code snippet, or URL using the Carousel Maker engine.
---

# Create Carousel Workflow

When the user asks to create, design, or generate an Instagram carousel, slide deck, or Reel frame from a topic, prompt, article, or code snippet:

1. **Load Brand & Schema Context First**
   - Read `brand/design.md`, `brand/design.json`, `DESIGN.md`, and `brand/about_me/` (if present).
   - Read `engine/SCHEMA.md` for exact slide types, JSON structure, and rich-text decorators.
   - Check `references/README.md` if layout inspiration is needed.

2. **Plan the Narrative & Rhythm (Never AI Slop)**
   - Keep each slide focused on **one idea** (`15–45` words max, `3–7` words per line).
   - **Never** invent fake benchmarks, fake SLAs, or made-up percentages—only include numbers the user provided, real specs, or qualitative proof.
   - **Never** repeat the same template back-to-back across the whole deck. Mix `cover-editorial` or `cover-pill`, `split-proof`, `stack-compare`, `wide-proof`, `before-now`, `matrix-rows`, `flywheel`, `checklist`, and finish with `cta`.
   - Use inline decorators intentionally (`{{accent}}`, `[[pill]]`, `~~underline~~`, `((loop|TAG))`, `` `code` ``) without crowding lines.

3. **Author & Render**
   - Pick a clean slug and write `posts/<slug>/slides.json` (or run `npm run new-post -- <slug>` first).
   - Render exact PNGs + interactive preview:
     ```bash
     npm run render -- posts/<slug>/slides.json
     ```
   - Inspect EVERY generated `output/<slug>/slide-*.png` image visually (`read_file`) to confirm zero text overlaps, clean spacing, readable contrast, and crisp logo rendering. Fix and re-render if anything clips or collides.

4. **Deliver**
   - Share the rendered `output/<slug>/slide-*.png` paths ready for Instagram upload alongside `output/<slug>/preview.html` and an optional Instagram caption.
