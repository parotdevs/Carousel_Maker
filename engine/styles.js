export function buildSlideCss(tokens, fmt, fontsCss) {
  const L = tokens.palette.light;
  const D = tokens.palette.dark;
  const S = tokens.palette.semantic;
  const grid = fmt.gridSize || 36;

  return `
${fontsCss}

*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

html, body {
  width: ${fmt.width}px;
  height: ${fmt.height}px;
  overflow: hidden;
  background: ${L.canvas};
  color: ${L.ink};
  font-family: '${tokens.font_body}', 'Segoe UI', sans-serif;
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.slide-root {
  position: relative;
  width: ${fmt.width}px;
  height: ${fmt.height}px;
  padding: ${fmt.paddingTop || 68}px ${fmt.paddingX || 76}px ${fmt.paddingBottom || 64}px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}

.slide-root.bg-grid {
  background-color: ${L.canvas};
  background-image:
    linear-gradient(to right, ${L.gridLine} 1px, transparent 1px),
    linear-gradient(to bottom, ${L.gridLine} 1px, transparent 1px);
  background-size: ${grid}px ${grid}px;
}

.slide-root.bg-paper {
  background-color: ${L.canvas};
}

.slide-root.bg-studio-dark {
  background:
    radial-gradient(circle at 18% 12%, rgba(5, 151, 115, 0.16) 0%, transparent 48%),
    radial-gradient(circle at 86% 84%, rgba(221, 232, 136, 0.08) 0%, transparent 42%),
    linear-gradient(155deg, ${D.canvas} 0%, #0E1B1D 52%, #081011 100%);
  color: ${D.ink};
}

.slide-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  position: relative;
  min-height: 0;
}

/* Typography primitives */
.serif-display {
  font-family: '${tokens.font_title}', Georgia, serif;
  font-weight: 400;
  line-height: 1.1;
  letter-spacing: -0.02em;
  color: ${L.ink};
}

.grotesk-display {
  font-family: '${tokens.font_display_sans}', 'Plus Jakarta Sans', sans-serif;
  font-weight: 700;
  line-height: 1.1;
  letter-spacing: -0.025em;
  color: ${L.ink};
}

.body-copy {
  font-family: '${tokens.font_body}', sans-serif;
  font-size: 31px;
  line-height: 1.44;
  color: ${L.inkMuted};
}

.mono-text {
  font-family: '${tokens.font_mono}', monospace;
}

.hand-note {
  font-family: '${tokens.font_hand}', cursive;
  font-size: 34px;
  line-height: 1.1;
  color: ${L.emerald};
}

.accent-ink { color: ${L.emerald}; }
.pine-ink { color: ${L.pine}; }
.strong-ink { color: ${L.ink}; font-weight: 700; }

.inline-code {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 0.86em;
  background: ${L.cardMuted};
  color: ${L.pine};
  border: 1px solid ${L.border};
  padding: 2px 8px;
  border-radius: 7px;
  white-space: nowrap;
}

.accent-pill {
  display: inline-block;
  background: ${L.emerald};
  color: #FFFFFF;
  padding: 5px 22px 8px;
  border-radius: 14px;
  font-weight: 700;
  line-height: 1.12;
  margin: 3px 0;
}

.underlined-word {
  position: relative;
  display: inline-block;
  padding-bottom: 8px;
}

.underlined-word .brush-underline {
  position: absolute;
  left: -4px;
  right: -4px;
  bottom: -4px;
  width: calc(100% + 8px);
  height: 15px;
}

.hand-loop-wrap {
  position: relative;
  display: inline-block;
  padding: 0 18px;
  margin: 0 2px;
}

.hand-loop-svg {
  position: absolute;
  inset: -4px -8px;
  width: calc(100% + 16px);
  height: calc(100% + 8px);
  pointer-events: none;
}

.hand-tag {
  position: absolute;
  right: -76px;
  top: 12px;
  background: ${L.canvas};
  border: 2.4px solid ${L.emerald};
  border-radius: 8px;
  padding: 4px 11px;
  font-family: '${tokens.font_mono}', monospace;
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 0.06em;
  line-height: 1.1;
  transform: rotate(12deg);
  z-index: 2;
}

/* Header handle & step badges */
.top-handle-pill {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 34px;
}

.top-handle-pill img {
  width: 38px;
  height: 38px;
  object-fit: contain;
}

.top-handle-pill span {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 21px;
  font-weight: 600;
  color: ${L.inkMuted};
  letter-spacing: -0.01em;
}

.step-badge {
  width: 62px;
  height: 62px;
  border-radius: 50%;
  border: 2.2px solid ${L.emerald};
  color: ${L.emerald};
  font-family: '${tokens.font_mono}', monospace;
  font-size: 24px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
}

.step-badge.solid {
  background: ${L.emerald};
  color: #FFFFFF;
  border-color: ${L.emerald};
}

/* Dark UI Proof Cards (floating on light alabaster grid) */
.dark-ui-card {
  background: ${D.surface};
  color: ${D.ink};
  border: 1px solid ${D.border};
  border-radius: 22px;
  padding: 26px 28px;
  box-shadow: 0 22px 46px rgba(8, 22, 23, 0.14), 0 4px 12px rgba(8, 22, 23, 0.08);
  position: relative;
}

.dark-ui-chrome {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 16px;
  margin-bottom: 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.chrome-dots {
  display: flex;
  gap: 8px;
}

.chrome-dots span {
  width: 11px;
  height: 11px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.18);
}

.chrome-title {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 16px;
  color: ${D.inkMuted};
  letter-spacing: 0.03em;
}

.code-block {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 20px;
  line-height: 1.58;
  color: ${D.ink};
  white-space: pre-wrap;
}

.code-highlight {
  display: inline-block;
  background: rgba(221, 232, 136, 0.14);
  color: ${D.chartreuse};
  padding: 2px 8px;
  border-radius: 6px;
  border: 1px solid rgba(221, 232, 136, 0.28);
}

/* Status Callout Box */
.callout-stone {
  background: ${L.cardMuted};
  border: 1.5px solid ${L.border};
  border-radius: 16px;
  padding: 22px 24px;
}

.callout-dashed {
  background: rgba(255, 255, 255, 0.85);
  border: 2px dashed ${L.borderDashed};
  border-radius: 18px;
  padding: 24px 28px;
}

.callout-label {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 18px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  color: ${L.emerald};
  margin-bottom: 8px;
}

/* Compare stack */
.status-chip {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: '${tokens.font_mono}', monospace;
  font-size: 17px;
  font-weight: 700;
  padding: 6px 14px;
  border-radius: 999px;
  margin-bottom: 14px;
}
.status-chip.fail { background: ${S.failBg}; color: #FF9C98; border: 1px solid rgba(217,83,79,0.35); }
.status-chip.pass { background: ${S.passBg}; color: ${D.chartreuse}; border: 1px solid rgba(16,185,129,0.35); }

/* BEFORE / NOW cards */
.compare-slab {
  border-radius: 18px;
  padding: 32px 34px 32px 42px;
  position: relative;
  border: 1px solid ${L.border};
}
.compare-slab.before {
  background: ${L.cardMuted};
  border-left: 8px solid ${L.inkMuted};
}
.compare-slab.now {
  background: ${L.cardWarmHint};
  border-left: 8px solid ${L.emerald};
}
.compare-slab-tag {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.05em;
  color: ${L.emerald};
  margin-bottom: 18px;
  text-transform: uppercase;
}
.compare-slab.before .compare-slab-tag { color: ${L.inkMuted}; }
.compare-slab ul {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.compare-slab li {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 23px;
  line-height: 1.45;
  color: ${L.ink};
  padding-left: 22px;
  position: relative;
}
.compare-slab li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: ${L.emerald};
  font-weight: 700;
}
.compare-slab.before li::before { color: ${L.inkMuted}; }

/* Matrix rows */
.matrix-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.matrix-row {
  display: grid;
  grid-template-columns: 240px 44px 1fr;
  align-items: center;
  gap: 14px;
}
.matrix-key {
  background: ${L.emerald};
  color: #FFFFFF;
  font-family: '${tokens.font_display_sans}', sans-serif;
  font-size: 26px;
  font-weight: 700;
  padding: 18px 20px;
  border-radius: 14px;
  text-align: center;
}
.matrix-arrow {
  text-align: center;
  font-size: 28px;
  font-weight: 700;
  color: ${L.ink};
}
.matrix-val {
  background: ${L.cardMuted};
  border: 1px solid ${L.border};
  color: ${L.ink};
  font-family: '${tokens.font_body}', sans-serif;
  font-size: 24px;
  font-weight: 500;
  padding: 18px 24px;
  border-radius: 14px;
}

/* Persistent Footer */
.slide-footer {
  margin-top: 28px;
  padding-top: 22px;
  border-top: 2px solid ${L.ink};
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.footer-brand {
  display: flex;
  align-items: center;
  gap: 14px;
}
.footer-brand img {
  width: 40px;
  height: 40px;
  object-fit: contain;
}
.footer-brand-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.15;
}
.footer-handle {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 21px;
  font-weight: 700;
  color: ${L.ink};
}
.footer-site {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 16px;
  color: ${L.inkMuted};
}
.swipe-pill {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  border: 2px solid ${L.ink};
  border-radius: 12px;
  padding: 10px 20px;
  font-family: '${tokens.font_display_sans}', sans-serif;
  font-size: 22px;
  font-weight: 700;
  color: ${L.ink};
  background: ${L.canvas};
}

/* Lane B: HUD Benchmark cards */
.hud-topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 26px;
  font-family: '${tokens.font_mono}', monospace;
  font-size: 22px;
  color: ${D.ink};
}
.hud-brand-left {
  display: flex;
  align-items: center;
  gap: 12px;
  font-weight: 700;
}
.hud-brand-left img { width: 34px; height: 34px; object-fit: contain; }
.hud-panels {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 22px;
  min-height: 0;
}
.hud-card {
  flex: 1;
  background: ${D.surface};
  border: 1.5px solid ${D.border};
  border-radius: 18px;
  padding: 24px 28px;
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  overflow: hidden;
}
.hud-card.winner {
  border-color: ${D.chartreuse};
  box-shadow: 0 0 0 1px rgba(221, 232, 136, 0.25), 0 18px 40px rgba(0, 0, 0, 0.35);
}
.hud-pill-header {
  align-self: center;
  background: rgba(8, 20, 21, 0.92);
  border: 1px solid rgba(86, 177, 142, 0.35);
  color: ${D.ink};
  font-family: '${tokens.font_display_sans}', sans-serif;
  font-size: 26px;
  font-weight: 700;
  padding: 8px 24px;
  border-radius: 12px;
}
.hud-score-box {
  align-self: flex-start;
  background: rgba(10, 20, 21, 0.88);
  border: 1px solid rgba(255, 255, 255, 0.2);
  padding: 14px 20px;
  border-radius: 10px;
  clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%);
  min-width: 240px;
}
.hud-score-num {
  font-family: '${tokens.font_display_sans}', sans-serif;
  font-size: 42px;
  font-weight: 700;
  color: ${D.ink};
  line-height: 1;
}
.hud-score-num span {
  font-size: 20px;
  color: ${D.inkMuted};
  font-weight: 500;
}
.hud-score-tag {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 14px;
  letter-spacing: 0.1em;
  color: ${D.chartreuse};
  margin: 6px 0 10px;
  text-transform: uppercase;
}
.hud-segments {
  display: flex;
  gap: 5px;
}
.hud-segments span {
  flex: 1;
  height: 8px;
  border-radius: 2px;
  background: rgba(255, 255, 255, 0.18);
}
.hud-segments span.on {
  background: ${D.emerald};
}
.hud-card.winner .hud-segments span.on {
  background: ${D.chartreuse};
}
`;
}
