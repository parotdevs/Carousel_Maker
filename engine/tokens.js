import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

export const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

export function loadDesignTokens() {
  const designPath = path.join(ROOT_DIR, 'brand', 'design.json');
  return JSON.parse(fs.readFileSync(designPath, 'utf8'));
}

export function loadLogoDataUri(tokens) {
  const rel = tokens.brand?.logo || 'brand/assets/logo-mark-tight.png';
  const abs = path.join(ROOT_DIR, rel);
  const buf = fs.readFileSync(abs);
  return `data:image/png;base64,${buf.toString('base64')}`;
}

export function loadFontFacesCss() {
  const fontSpecs = [
    { pkg: '@fontsource/instrument-serif', family: 'Instrument Serif', files: [
      { file: 'instrument-serif-latin-400-normal.woff2', weight: 400, style: 'normal' },
      { file: 'instrument-serif-latin-400-italic.woff2', weight: 400, style: 'italic' }
    ]},
    { pkg: '@fontsource/space-grotesk', family: 'Space Grotesk', files: [
      { file: 'space-grotesk-latin-500-normal.woff2', weight: 500, style: 'normal' },
      { file: 'space-grotesk-latin-700-normal.woff2', weight: 700, style: 'normal' }
    ]},
    { pkg: '@fontsource/plus-jakarta-sans', family: 'Plus Jakarta Sans', files: [
      { file: 'plus-jakarta-sans-latin-400-normal.woff2', weight: 400, style: 'normal' },
      { file: 'plus-jakarta-sans-latin-400-italic.woff2', weight: 400, style: 'italic' },
      { file: 'plus-jakarta-sans-latin-500-normal.woff2', weight: 500, style: 'normal' },
      { file: 'plus-jakarta-sans-latin-600-normal.woff2', weight: 600, style: 'normal' },
      { file: 'plus-jakarta-sans-latin-700-normal.woff2', weight: 700, style: 'normal' },
      { file: 'plus-jakarta-sans-latin-700-italic.woff2', weight: 700, style: 'italic' }
    ]},
    { pkg: '@fontsource/jetbrains-mono', family: 'JetBrains Mono', files: [
      { file: 'jetbrains-mono-latin-400-normal.woff2', weight: 400, style: 'normal' },
      { file: 'jetbrains-mono-latin-400-italic.woff2', weight: 400, style: 'italic' },
      { file: 'jetbrains-mono-latin-600-normal.woff2', weight: 600, style: 'normal' },
      { file: 'jetbrains-mono-latin-700-normal.woff2', weight: 700, style: 'normal' }
    ]},
    { pkg: '@fontsource/caveat', family: 'Caveat', files: [
      { file: 'caveat-latin-500-normal.woff2', weight: 500, style: 'normal' },
      { file: 'caveat-latin-700-normal.woff2', weight: 700, style: 'normal' }
    ]}
  ];

  const blocks = [];
  for (const spec of fontSpecs) {
    const dir = path.join(ROOT_DIR, 'node_modules', spec.pkg, 'files');
    for (const f of spec.files) {
      const fp = path.join(dir, f.file);
      if (fs.existsSync(fp)) {
        const b64 = fs.readFileSync(fp).toString('base64');
        blocks.push(
          `@font-face { font-family: '${spec.family}'; font-style: ${f.style}; font-weight: ${f.weight}; font-display: swap; src: url('data:font/woff2;base64,${b64}') format('woff2'); }`
        );
      }
    }
  }
  return blocks.join('\n');
}

export function resolveFormatDimensions(tokens, formatKey = 'ig_carousel_portrait') {
  return tokens.formats?.[formatKey] || { width: 1080, height: 1350, aspectRatio: '4:5', paddingX: 76, paddingTop: 72, paddingBottom: 68, gridSize: 36 };
}

export function findChromiumExecutable() {
  const candidates = [
    process.env.PAROT_CHROME_PATH,
    process.env.CHROME_PATH
  ].filter(Boolean);

  try {
    const pwPath = chromium.executablePath();
    if (pwPath) candidates.push(pwPath);
  } catch {
    // ignore if Playwright has not downloaded a browser
  }

  const msPlaywrightDirs = [
    process.env.PLAYWRIGHT_BROWSERS_PATH,
    path.join(process.env.LOCALAPPDATA || '', 'ms-playwright'),
    path.join(os.homedir(), 'Library', 'Caches', 'ms-playwright'),
    path.join(os.homedir(), '.cache', 'ms-playwright')
  ].filter(Boolean);

  for (const baseDir of msPlaywrightDirs) {
    if (!fs.existsSync(baseDir)) continue;
    const dirs = fs.readdirSync(baseDir).filter(d => d.startsWith('chromium-') || d.startsWith('chromium_headless_shell-')).sort().reverse();
    for (const d of dirs) {
      candidates.push(
        path.join(baseDir, d, 'chrome-win64', 'chrome.exe'),
        path.join(baseDir, d, 'chrome-win', 'chrome.exe'),
        path.join(baseDir, d, 'chrome-headless-shell-win64', 'chrome-headless-shell.exe'),
        path.join(baseDir, d, 'chrome-mac', 'Chromium.app', 'Contents', 'MacOS', 'Chromium'),
        path.join(baseDir, d, 'chrome-mac-arm64', 'Google Chrome for Testing.app', 'Contents', 'MacOS', 'Google Chrome for Testing'),
        path.join(baseDir, d, 'chrome-linux', 'chrome'),
        path.join(baseDir, d, 'chrome-linux64', 'chrome')
      );
    }
  }

  if (process.platform === 'win32') {
    candidates.push(
      'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
      'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
      'C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe'
    );
  } else if (process.platform === 'darwin') {
    candidates.push(
      '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
      '/Applications/Chromium.app/Contents/MacOS/Chromium'
    );
  } else {
    candidates.push(
      '/usr/bin/google-chrome',
      '/usr/bin/chromium',
      '/usr/bin/chromium-browser'
    );
  }

  for (const c of candidates) {
    if (c && fs.existsSync(c)) return c;
  }
  return null;
}
