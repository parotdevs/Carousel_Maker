# Parot Devs Visual Studio — Agent Instructions

- **Brand:** Read `brand/design.md`, `brand/design.json`, `DESIGN.md`, and `brand/about_me/` before creating any visual, carousel slide, thumbnail, or Reel.
- **Schema & Templates:** Read `engine/SCHEMA.md` (and `.agents/skills/create-carousel/SKILL.md`) to see all 11 slide archetypes and inline rich-text tokens (`{{accent}}`, `[[pill]]`, `~~underline~~`, `((loop|TAG))`, `` `code` ``).
- **References:** Inspect `references/README.md` and `references/posts/` for layout grammar inspiration, and check `references/inbox/` for newly dropped references.
- **Engine:** Create decks in `posts/<slug>/slides.json` and run `npm run render -- posts/<slug>/slides.json` to output `1080×1350` (`4:5`), `1080×1080` (`1:1`), or `1080×1920` (`9:16`) PNGs and `preview.html`.
- **Verification:** Always open rendered PNGs in `output/<slug>/slide-*.png` (`read_file`) to verify contrast, spacing, and alignment before delivering.
