# Carousel Slide Schema (`posts/<slug>/slides.json`)

Every carousel deck is a single JSON file compiled by `node engine/render.js posts/<slug>/slides.json` using tokens from `brand/design.json`.

## Top-Level Deck Format

```json
{
  "slug": "my-topic-slug",
  "title": "Human-readable deck title",
  "format": "ig_carousel_portrait",
  "slides": [ ... ]
}
```

- `format`: `"ig_carousel_portrait"` (`1080×1350`, default `4:5`), `"ig_carousel_square"` (`1080×1080`, `1:1`), or `"reel_vertical"` (`1080×1920`, `9:16`).
- Any slide can override `format` or set `"grid": false` / `"hideFooter": true` / `"swipeLabel": "Swipe"`.

---

## Inline Rich Text Syntax

Use inside `title`, `subtitle`, `body`, `callout.text`, `items[]`, and `rows[].value`:

| Syntax | Output |
|---|---|
| `{{phrase}}` | Highlighted in primary accent (`#047857`) |
| `[[phrase]]` | Solid emerald highlight pill with crisp white bold text |
| `~~phrase~~` | Tapered hand-drawn SVG brush underline |
| `((word\|TAG))` | Hand-drawn SVG oval loop around `word` + tilted mono tag (`TAG` optional) |
| `` `code` `` | Inline monospace badge (`JetBrains Mono`) |
| `**phrase**` | Strong bold obsidian pine text |
| `*phrase*` | Italic emphasis |
| `\n` | Explicit line break |

---

## Slide Types (11 Archetypes)

### 1. `cover-editorial`
Editorial serif cover with optional spark burst and tilted dark artifact card.
```json
{
  "type": "cover-editorial",
  "title": "Why Your {{Database}} Crashes Before Your ~~API~~ Does",
  "titleSize": 96,
  "subtitle": "4 connection pool rules every backend engineer learns the hard way.",
  "spark": true,
  "artifact": {
    "kicker": "POOL TELEMETRY",
    "title": "Postgres Backend",
    "lines": ["new Pool() -> shared once", "idleTimeout -> release unused"]
  }
}
```

### 2. `cover-pill`
Bold `Space Grotesk` headline with pill highlights, starburst mark, and 4 icon tiles (`nodes`, `code`, `grid`, `board`).
```json
{
  "type": "cover-pill",
  "title": "[[One Unified System]] Across Web, AI & [[Architecture]]",
  "subtitle": "Built for ~~@parotdevs~~ carousels",
  "tiles": [
    { "icon": "nodes", "label": "Systems" },
    { "icon": "code", "label": "Code Proof" },
    { "icon": "grid", "label": "Architecture" },
    { "icon": "board", "label": "Clarity" }
  ]
}
```

### 3. `split-proof`
Step ring + left column copy & callout box + right floating dark UI/code proof card + curved arrow.
```json
{
  "type": "split-proof",
  "step": "01",
  "title": "Reuse {{one pool}} across the whole process.",
  "body": "Short paragraph.\n\nSecond short beat.",
  "callout": { "label": "Do this:", "text": "Specific rule." },
  "note": "Short handwritten margin note.",
  "card": {
    "title": "db/pool.ts",
    "badge": "Optional bottom status note",
    "lines": [
      "import { Pool } from 'pg';",
      { "text": "export const pool = new Pool({ max: 15 });", "highlight": true },
      { "text": "// muted helper line", "muted": true }
    ]
  }
}
```

### 4. `wide-proof`
Step ring + top headline + wide horizontal dark proof card + right handwritten note & curved arrow.
Fields: `step`, `title`, `titleSize`, `body`, `note`, `card`.

### 5. `stack-compare`
Step ring + left thesis + stacked `✕ Bad` vs `✓ Good` dark UI cards.
```json
{
  "type": "stack-compare",
  "step": "02",
  "title": "Bound every {{wait queue}} and timeout.",
  "body": "Concise thesis.",
  "note": "Never wait forever.",
  "bad": { "label": "Unbounded", "code": "connectionTimeoutMillis: 0" },
  "good": { "label": "Fail-Fast", "code": "connectionTimeoutMillis: 2500" }
}
```

### 6. `before-now`
Monospace comparison slabs (`BEFORE` cool-tinted vs `NOW` chartreuse-hinted) with thick left accent bars.
```json
{
  "type": "before-now",
  "title": "Scaling Beyond [[Direct Pools]]",
  "subtitle": "Why serverless workers need a proxy.",
  "before": { "tag": "BEFORE [DIRECT]", "items": ["Line 1", "Line 2"] },
  "now": { "tag": "NOW [POOLED]", "items": ["Line 1", "Line 2"] }
}
```

### 7. `matrix-rows`
`Key Pill → Description Pill` comparison rows.
```json
{
  "type": "matrix-rows",
  "title": "Pick the [[Right Pattern]]",
  "rows": [
    { "key": "REST", "value": "Standard CRUD endpoints & caching" },
    { "key": "SSE", "value": "One-way live token or log streaming" }
  ]
}
```

### 8. `flywheel`
3-node architecture cycle (`nodes` array of 3 objects `{ title, body }`) connected by curved SVG arrows.

### 9. `checklist`
Solid numbered Emerald badges (`1..N`) paired with dashed takeaway boxes (`items`: array of rich-text strings).

### 10. `benchmark-hud`
Lane B Deep Pine Studio mode (`theme` is automatically dark; supports `4:5` or `9:16`).
```json
{
  "type": "benchmark-hud",
  "timestamp": "LATENCY CHECK",
  "panels": [
    {
      "name": "Option A",
      "summary": "Short technical summary",
      "score": "8.8",
      "maxScore": 10,
      "unit": "/10",
      "verdict": "LOW OVERHEAD",
      "metric": "Node v22",
      "winner": true
    }
  ]
}
```

### 11. `cta`
Clean centered closer with logo badge and action button (automatically hides the `Swipe` footer).
```json
{
  "type": "cta",
  "title": "Save this before your next {{deploy}}.",
  "subtitle": "Built for engineers shipping ~~Web • AI • Architecture~~.",
  "button": "Follow @parotdevs"
}
```
