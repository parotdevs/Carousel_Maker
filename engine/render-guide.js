import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import {
  ROOT_DIR,
  findChromiumExecutable,
  loadDesignTokens,
  loadFontFacesCss,
  loadLogoDataUri
} from './tokens.js';

function buildStyleGuideHtml(tokens, fontsCss, logoUri) {
  const L = tokens.palette.light;
  const D = tokens.palette.dark;

  const swatches = [
    { name: 'Alabaster Paper', hex: L.canvas, role: 'Light carousel canvas + subtle 36px graph grid', dark: false },
    { name: 'Obsidian Pine', hex: L.ink, role: 'Primary display & body ink (16.84:1 contrast)', dark: true },
    { name: 'Slate Pine', hex: L.inkMuted, role: 'Muted secondary copy & metadata (6.6:1 contrast)', dark: true },
    { name: 'Deep Pine', hex: L.pine, role: 'Logo stem color, structural contrast (10.2:1)', dark: true },
    { name: 'Parot Emerald', hex: L.emerald, role: 'Single accent, pills, step rings (5.21:1 vs paper)', dark: true },
    { name: 'Sage Mint', hex: L.sage, role: 'Subtle borders & secondary dark labels', dark: false },
    { name: 'Deep Pine Studio', hex: D.canvas, role: 'Dark proof cards & Lane B technical Reels', dark: true },
    { name: 'Chartreuse Spark', hex: D.chartreuse, role: 'Dark-surface-only HUD highlights (14.21:1)', dark: false }
  ];

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Parot Devs (@parotdevs) — Brand & Visual Design System</title>
<style>
${fontsCss}
* { box-sizing: border-box; margin: 0; padding: 0; }
body {
  background-color: ${L.canvas};
  background-image:
    linear-gradient(to right, ${L.gridLine} 1px, transparent 1px),
    linear-gradient(to bottom, ${L.gridLine} 1px, transparent 1px);
  background-size: 36px 36px;
  color: ${L.ink};
  font-family: '${tokens.font_body}', sans-serif;
  padding: 56px 64px 72px;
  max-width: 1280px;
  margin: 0 auto;
}
header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 28px;
  border-bottom: 2px solid ${L.ink};
  margin-bottom: 44px;
}
.brand-lockup { display: flex; align-items: center; gap: 20px; }
.brand-lockup img { width: 64px; height: 64px; object-fit: contain; }
.brand-lockup h1 { font-family: '${tokens.font_title}', serif; font-size: 46px; font-weight: 400; line-height: 1; }
.brand-lockup p { font-family: '${tokens.font_mono}', monospace; font-size: 14px; color: ${L.inkMuted}; margin-top: 6px; }
.badge-pill { background: ${L.emerald}; color: #fff; font-family: '${tokens.font_mono}', monospace; font-size: 13px; padding: 8px 16px; border-radius: 999px; font-weight: 700; }

section { margin-bottom: 48px; }
.sec-title {
  font-family: '${tokens.font_mono}', monospace;
  font-size: 13px;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${L.emerald};
  margin-bottom: 18px;
  font-weight: 700;
}

.swatches {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}
.swatch {
  background: #FFFFFF;
  border: 1px solid ${L.border};
  border-radius: 14px;
  overflow: hidden;
}
.swatch-chip {
  height: 92px;
  padding: 12px;
  display: flex;
  align-items: flex-end;
  font-family: '${tokens.font_mono}', monospace;
  font-size: 13px;
  font-weight: 700;
}
.swatch-info { padding: 12px 14px; }
.swatch-info strong { display: block; font-size: 14px; margin-bottom: 4px; }
.swatch-info span { font-size: 12px; color: ${L.inkMuted}; line-height: 1.35; display: block; }

.type-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}
.type-card {
  background: #FFFFFF;
  border: 1px solid ${L.border};
  border-radius: 16px;
  padding: 24px;
}
.type-meta { font-family: '${tokens.font_mono}', monospace; font-size: 12px; color: ${L.emerald}; margin-bottom: 10px; }

.never-box {
  background: ${D.canvas};
  color: ${D.ink};
  border-radius: 18px;
  padding: 28px 32px;
  border: 1px solid ${D.border};
}
.never-box h3 { font-family: '${tokens.font_display_sans}', sans-serif; color: ${D.chartreuse}; font-size: 20px; margin-bottom: 14px; }
.never-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 28px;
  font-family: '${tokens.font_mono}', monospace;
  font-size: 13px;
  color: ${D.inkMuted};
}
</style>
</head>
<body>
  <header>
    <div class="brand-lockup">
      <img src="${logoUri}" alt="Parot Devs" />
      <div>
        <h1>Parot Devs Design System</h1>
        <p>@parotdevs · parot.dev · Web • AI • Architecture</p>
      </div>
    </div>
    <div class="badge-pill">EDITORIAL · TECHNICAL · TACTILE</div>
  </header>

  <section>
    <div class="sec-title">01 / Brand Color Palette (Extracted from Logo + Contrast Checked)</div>
    <div class="swatches">
      ${swatches.map(s => `
        <div class="swatch">
          <div class="swatch-chip" style="background:${s.hex};color:${s.dark ? '#F3F6F5' : '#0F1A1B'};">${s.hex}</div>
          <div class="swatch-info">
            <strong>${s.name}</strong>
            <span>${s.role}</span>
          </div>
        </div>
      `).join('')}
    </div>
  </section>

  <section>
    <div class="sec-title">02 / Typographic Architecture (Bundled Offline)</div>
    <div class="type-grid">
      <div class="type-card">
        <div class="type-meta">DISPLAY SERIF · Instrument Serif</div>
        <div style="font-family:'Instrument Serif',serif;font-size:48px;line-height:1.03;letter-spacing:-0.02em;">
          How Parot Devs Builds <span style="color:${L.emerald};">Scalable</span> Systems.
        </div>
      </div>
      <div class="type-card">
        <div class="type-meta">BOLD GROTESK · Space Grotesk 700</div>
        <div style="font-family:'Space Grotesk',sans-serif;font-size:34px;font-weight:700;line-height:1.22;">
          <span style="background:${L.emerald};color:#fff;padding:2px 12px;border-radius:8px;">Architecture</span>
          That Survives Real Load
        </div>
      </div>
      <div class="type-card">
        <div class="type-meta">BODY COPY · Plus Jakarta Sans</div>
        <div style="font-size:20px;line-height:1.45;color:${L.inkMuted};">
          Short, scannable lines (3–7 words).<br/>
          Real systems over recycled hype.
        </div>
      </div>
      <div class="type-card">
        <div class="type-meta">TECHNICAL MONO · JetBrains Mono + Caveat</div>
        <div style="font-family:'JetBrains Mono',monospace;font-size:15px;color:${L.ink};margin-bottom:8px;">
          BEFORE → NOW // pool.max = 25 · idleTimeout = 10s
        </div>
        <div style="font-family:'Caveat',cursive;font-size:26px;color:${L.emerald};">
          Fewer moving parts = fewer outages.
        </div>
      </div>
    </div>
  </section>

  <section>
    <div class="never-box">
      <h3>ANTI-AI-SLOP GUARDRAILS ("NEVER" LIST)</h3>
      <div class="never-grid">
        ${(tokens.never || []).map(rule => `<div>✕ ${rule}</div>`).join('')}
      </div>
    </div>
  </section>
</body>
</html>`;
}

async function main() {
  const tokens = loadDesignTokens();
  const fontsCss = loadFontFacesCss();
  const logoUri = loadLogoDataUri(tokens);
  const html = buildStyleGuideHtml(tokens, fontsCss, logoUri);

  const outHtml = path.join(ROOT_DIR, 'brand', 'style-guide.html');
  const outPng = path.join(ROOT_DIR, 'brand', 'style-guide.png');
  fs.writeFileSync(outHtml, html, 'utf8');

  const exePath = findChromiumExecutable();
  if (!exePath) {
    throw new Error(
      'No Chromium/Chrome/Edge binary found. Run "npm run setup:browser" (or set CHROME_PATH=/path/to/chrome).'
    );
  }

  const browser = await chromium.launch({
    executablePath: exePath,
    headless: true,
    args: ['--no-sandbox', '--disable-gpu']
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1280, height: 1120 }, deviceScaleFactor: 1 });
    await page.setContent(html, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({ path: outPng, fullPage: true });
  } finally {
    await browser.close();
  }
  console.log(`Generated style guide: ${outHtml} and ${outPng}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
