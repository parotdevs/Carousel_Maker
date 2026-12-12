import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright-core';
import {
  ROOT_DIR,
  findChromiumExecutable,
  loadDesignTokens,
  loadFontFacesCss,
  loadLogoDataUri,
  resolveFormatDimensions
} from './tokens.js';
import { buildSlideCss } from './styles.js';
import { renderSlideHtml } from './templates.js';

function buildPreviewHtml(deck, slideFiles, tokens, fmt, logoUri) {
  const title = deck.title || 'Parot Devs Carousel';
  const aspectCss = `${fmt.width} / ${fmt.height}`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${title} — Parot Devs Studio</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body {
    background: #0A1415;
    color: #F3F6F5;
    font-family: 'Segoe UI', system-ui, sans-serif;
    padding: 36px 42px 64px;
  }
  header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-bottom: 24px;
    border-bottom: 1px solid rgba(86, 177, 142, 0.24);
    margin-bottom: 32px;
  }
  .brand { display: flex; align-items: center; gap: 14px; }
  .brand img { width: 38px; height: 38px; object-fit: contain; }
  .brand h1 { font-size: 20px; font-weight: 700; }
  .brand p { font-size: 13px; color: #9CB3B2; }
  .meta { font-family: monospace; font-size: 13px; color: #DDE888; }
  .stage {
    display: grid;
    grid-template-columns: minmax(320px, 500px) 1fr;
    gap: 40px;
    align-items: start;
  }
  .viewer {
    background: #101E20;
    border: 1px solid rgba(86, 177, 142, 0.24);
    border-radius: 20px;
    padding: 20px;
  }
  .viewer img {
    width: 100%;
    aspect-ratio: ${aspectCss};
    object-fit: cover;
    border-radius: 12px;
    display: block;
  }
  .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 14px;
  }
  button {
    background: #047857;
    color: #fff;
    border: none;
    border-radius: 10px;
    padding: 9px 16px;
    font-weight: 600;
    cursor: pointer;
  }
  button:hover { background: #059773; }
  .filmstrip {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 18px;
  }
  .thumb {
    background: #101E20;
    border: 2px solid transparent;
    border-radius: 14px;
    padding: 8px;
    cursor: pointer;
  }
  .thumb.active { border-color: #DDE888; }
  .thumb img { width: 100%; border-radius: 8px; display: block; }
  .thumb span { display: block; margin-top: 8px; font-size: 12px; color: #9CB3B2; font-family: monospace; }
  @media (max-width: 900px) { .stage { grid-template-columns: 1fr; } }
</style>
</head>
<body>
  <header>
    <div class="brand">
      <img src="${logoUri}" alt="Parot Devs" />
      <div>
        <h1>${title}</h1>
        <p>${tokens.brand?.handle || '@parotdevs'} · ${fmt.width}×${fmt.height} (${fmt.aspectRatio}) · ${slideFiles.length} slides</p>
      </div>
    </div>
    <div class="meta">PAROT DEVS RENDER ENGINE</div>
  </header>
  <section class="stage">
    <div class="viewer">
      <img id="mainSlide" src="${slideFiles[0]}" alt="Slide 1" />
      <div class="controls">
        <button id="prevBtn">← Prev</button>
        <span id="counter" style="font-family:monospace;color:#9CB3B2;">1 / ${slideFiles.length}</span>
        <button id="nextBtn">Next →</button>
      </div>
    </div>
    <div class="filmstrip" id="strip">
      ${slideFiles.map((f, i) => `
        <div class="thumb ${i === 0 ? 'active' : ''}" data-idx="${i}">
          <img src="${f}" alt="Slide ${i + 1}" />
          <span>${f} · ${deck.slides[i]?.type || ''}</span>
        </div>
      `).join('')}
    </div>
  </section>
  <script>
    const files = ${JSON.stringify(slideFiles)};
    let idx = 0;
    const main = document.getElementById('mainSlide');
    const counter = document.getElementById('counter');
    const thumbs = [...document.querySelectorAll('.thumb')];
    function show(n) {
      idx = (n + files.length) % files.length;
      main.src = files[idx];
      counter.textContent = (idx + 1) + ' / ' + files.length;
      thumbs.forEach((t, i) => t.classList.toggle('active', i === idx));
    }
    document.getElementById('prevBtn').onclick = () => show(idx - 1);
    document.getElementById('nextBtn').onclick = () => show(idx + 1);
    thumbs.forEach(t => t.onclick = () => show(Number(t.dataset.idx)));
    window.addEventListener('keydown', e => {
      if (e.key === 'ArrowRight') show(idx + 1);
      if (e.key === 'ArrowLeft') show(idx - 1);
    });
  </script>
</body>
</html>`;
}

async function main() {
  const inputArg = process.argv[2];
  if (!inputArg) {
    console.error('Usage: node engine/render.js <path-to-slides.json>');
    process.exit(1);
  }

  const deckPath = path.resolve(ROOT_DIR, inputArg);
  const deck = JSON.parse(fs.readFileSync(deckPath, 'utf8'));
  const slug = deck.slug || path.basename(path.dirname(deckPath));
  const formatKey = deck.format || 'ig_carousel_portrait';

  const tokens = loadDesignTokens();
  const fmt = resolveFormatDimensions(tokens, formatKey);
  const fontsCss = loadFontFacesCss();
  const baseCss = buildSlideCss(tokens, fmt, fontsCss);
  const logoUri = loadLogoDataUri(tokens);

  const outDir = path.join(ROOT_DIR, 'output', slug);
  const htmlDir = path.join(outDir, 'html');
  fs.mkdirSync(htmlDir, { recursive: true });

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

  const slideFiles = [];
  try {
    const context = await browser.newContext({
      viewport: { width: fmt.width, height: fmt.height },
      deviceScaleFactor: 1
    });
    const page = await context.newPage();

    for (let i = 0; i < deck.slides.length; i++) {
      const slide = deck.slides[i];
      const slideFmt = slide.format ? resolveFormatDimensions(tokens, slide.format) : fmt;
      const slideCss = slide.format ? buildSlideCss(tokens, slideFmt, fontsCss) : baseCss;
      if (slide.format) {
        await page.setViewportSize({ width: slideFmt.width, height: slideFmt.height });
      }

      const html = renderSlideHtml(slide, {
        tokens,
        fmt: slideFmt,
        fontsCss,
        baseCss: slideCss,
        logoUri,
        index: i,
        total: deck.slides.length
      });

      const num = String(i + 1).padStart(2, '0');
      const pngName = `slide-${num}.png`;
      fs.writeFileSync(path.join(htmlDir, `slide-${num}.html`), html, 'utf8');

      await page.setContent(html, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: path.join(outDir, pngName), type: 'png' });
      slideFiles.push(pngName);
    }
  } finally {
    await browser.close();
  }

  fs.writeFileSync(path.join(outDir, 'preview.html'), buildPreviewHtml(deck, slideFiles, tokens, fmt, logoUri), 'utf8');
  console.log(`Rendered ${slideFiles.length} slides to ${outDir}`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
