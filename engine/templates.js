import {
  escapeHtml,
  renderRichText,
  svgBrushUnderline,
  svgCurvedArrow,
  svgSparkBurst,
  svgStarburstMark,
  svgTileIcon
} from './svg-accents.js';

function renderFooter(tokens, logoUri, slide, isLast) {
  if (slide.hideFooter || slide.type === 'cta' || isLast) return '';
  const handle = escapeHtml(tokens.brand?.handle || '@parotdevs');
  const website = escapeHtml(tokens.brand?.website || 'parot.dev');
  const swipeLabel = escapeHtml(slide.swipeLabel || 'Swipe');

  return `
    <footer class="slide-footer">
      <div class="footer-brand">
        <img src="${logoUri}" alt="Parot Devs Logo" />
        <div class="footer-brand-meta">
          <span class="footer-handle">${handle}</span>
          <span class="footer-site">${website}</span>
        </div>
      </div>
      <div class="swipe-pill">
        <span>${swipeLabel}</span>
        <svg width="24" height="18" viewBox="0 0 24 18" fill="none">
          <path d="M2 9H20M14 3L21 9L14 15" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
    </footer>
  `;
}

function renderTopHandle(tokens, logoUri) {
  return `
    <div class="top-handle-pill">
      <img src="${logoUri}" alt="Parot Devs" />
      <span>${escapeHtml(tokens.brand?.handle || '@parotdevs')}</span>
    </div>
  `;
}

function renderDarkProofCard(card, accentColor) {
  if (!card) return '';
  const linesHtml = (card.lines || [])
    .map(line => {
      if (typeof line === 'string') return `<div>${escapeHtml(line)}</div>`;
      if (line.highlight) return `<div class="code-highlight">${escapeHtml(line.text)}</div>`;
      if (line.muted) return `<div style="color:#789291;">${escapeHtml(line.text)}</div>`;
      return `<div>${escapeHtml(line.text || '')}</div>`;
    })
    .join('');

  return `
    <div class="dark-ui-card">
      <div class="dark-ui-chrome">
        <div class="chrome-dots"><span></span><span></span><span></span></div>
        <div class="chrome-title">${escapeHtml(card.title || 'system.ts')}</div>
      </div>
      <div class="code-block">${linesHtml}</div>
      ${card.badge ? `<div style="margin-top:18px;font-family:'JetBrains Mono',monospace;font-size:16px;color:#DDE888;opacity:0.9;">● ${escapeHtml(card.badge)}</div>` : ''}
    </div>
  `;
}

function renderCoverEditorial(slide, tokens, logoUri) {
  const accent = tokens.palette.light.emerald;
  const spark = slide.spark ? `<span style="margin-left:8px;">${svgSparkBurst(accent, 52)}</span>` : '';
  const artifact = slide.artifact
    ? `
      <div style="position:relative;display:flex;justify-content:flex-end;align-items:flex-end;margin-top:auto;">
        <div style="transform:rotate(-3.5deg);width:360px;background:${tokens.palette.dark.canvas};color:#F3F6F5;border:1px solid rgba(86,177,142,0.3);border-radius:18px;padding:28px 26px;box-shadow:0 24px 48px rgba(8,22,23,0.2);">
          <div style="font-family:'JetBrains Mono',monospace;font-size:14px;letter-spacing:0.14em;color:#DDE888;text-transform:uppercase;margin-bottom:14px;">${escapeHtml(slide.artifact.kicker || 'ARCHITECTURE NOTE')}</div>
          <div style="font-family:'Space Grotesk',sans-serif;font-size:28px;font-weight:700;line-height:1.18;margin-bottom:16px;">${escapeHtml(slide.artifact.title || '')}</div>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${(slide.artifact.lines || []).map(l => `<div style="font-family:'JetBrains Mono',monospace;font-size:15px;color:#9CB3B2;">${escapeHtml(l)}</div>`).join('')}
          </div>
        </div>
      </div>
    `
    : '';

  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div>
        ${renderTopHandle(tokens, logoUri)}
        <h1 class="serif-display" style="font-size:${slide.titleSize || 100}px;max-width:900px;">
          ${renderRichText(slide.title, accent)}${spark}
        </h1>
      </div>
      <div style="display:grid;grid-template-columns:${slide.artifact ? '1fr 380px' : '1fr'};gap:28px;align-items:end;margin-top:24px;">
        <div style="display:flex;flex-direction:column;gap:20px;">
          ${slide.subtitle ? `<p class="body-copy" style="font-size:32px;max-width:540px;">${renderRichText(slide.subtitle, accent)}</p>` : ''}
          <div>${svgCurvedArrow(accent, 'right', 110, 36)}</div>
        </div>
        ${artifact}
      </div>
    </div>
  `;
}

function renderCoverPill(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  const tiles = (slide.tiles || [
    { icon: 'nodes', label: 'Systems' },
    { icon: 'code', label: 'Code' },
    { icon: 'grid', label: 'Architecture' },
    { icon: 'board', label: 'Scale' }
  ]).slice(0, 4);

  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div style="margin-top:16px;">
        <h1 class="grotesk-display" style="font-size:${slide.titleSize || 74}px;line-height:1.18;">
          ${renderRichText(slide.title, accent)}
          <span style="margin-left:10px;vertical-align:middle;">${svgStarburstMark(accent, 52)}</span>
        </h1>
      </div>

      ${slide.subtitle ? `
        <div style="display:flex;align-items:center;gap:18px;margin:20px 0;">
          <div class="grotesk-display" style="font-size:34px;font-weight:700;">
            ${renderRichText(slide.subtitle, accent)}
          </div>
          ${svgCurvedArrow('#0F1A1B', 'right', 90, 30)}
        </div>
      ` : ''}

      <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:24px;margin-bottom:14px;">
        ${tiles.map(t => `
          <div style="display:flex;flex-direction:column;align-items:center;gap:12px;">
            <div style="width:100%;aspect-ratio:1/1;background:${accent};border:2.5px solid #0F1A1B;border-radius:22px;display:flex;align-items:center;justify-content:center;box-shadow:0 10px 24px rgba(4,120,87,0.16);">
              ${svgTileIcon(t.icon, '#FAF9F5')}
            </div>
            ${t.label ? `<span style="font-family:'JetBrains Mono',monospace;font-size:17px;font-weight:600;color:#4A5D5E;">${escapeHtml(t.label)}</span>` : ''}
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderSplitProof(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;">
      ${slide.step ? `<div class="step-badge">${escapeHtml(slide.step)}</div>` : ''}
      <h2 class="serif-display" style="font-size:${slide.titleSize || 70}px;margin-bottom:36px;max-width:880px;">
        ${renderRichText(slide.title, accent)}
      </h2>
      <div style="display:grid;grid-template-columns:410px 1fr;gap:34px;align-items:start;flex:1;">
        <div style="display:flex;flex-direction:column;gap:24px;">
          <div class="body-copy" style="font-size:29px;">${renderRichText(slide.body, accent)}</div>
          ${slide.callout ? `
            <div class="callout-stone">
              <div class="callout-label">${escapeHtml(slide.callout.label || 'Do this:')}</div>
              <div style="font-size:24px;line-height:1.4;color:#0F1A1B;font-weight:500;">${renderRichText(slide.callout.text, accent)}</div>
            </div>
          ` : ''}
          ${slide.note ? `<div class="hand-note" style="margin-top:4px;">${escapeHtml(slide.note)}</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:12px;">
          ${renderDarkProofCard(slide.card, accent)}
          <div style="align-self:flex-start;margin-top:6px;">${svgCurvedArrow(accent, 'down-right', 110, 68)}</div>
        </div>
      </div>
    </div>
  `;
}

function renderWideProof(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div>
        ${slide.step ? `<div class="step-badge">${escapeHtml(slide.step)}</div>` : ''}
        <h2 class="serif-display" style="font-size:${slide.titleSize || 72}px;margin-bottom:20px;">
          ${renderRichText(slide.title, accent)}
        </h2>
        ${slide.body ? `<p class="body-copy" style="font-size:30px;max-width:820px;">${renderRichText(slide.body, accent)}</p>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:14px;margin-top:20px;">
        ${slide.note ? `
          <div style="display:flex;align-items:center;justify-content:flex-end;gap:14px;">
            <span class="hand-note">${escapeHtml(slide.note)}</span>
            ${svgCurvedArrow(accent, 'down-left', 96, 60)}
          </div>
        ` : ''}
        ${renderDarkProofCard(slide.card, accent)}
      </div>
    </div>
  `;
}

function renderStackCompare(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  const bad = slide.bad || {};
  const good = slide.good || {};
  return `
    <div style="display:flex;flex-direction:column;height:100%;">
      ${slide.step ? `<div class="step-badge">${escapeHtml(slide.step)}</div>` : ''}
      <h2 class="serif-display" style="font-size:${slide.titleSize || 68}px;margin-bottom:32px;">
        ${renderRichText(slide.title, accent)}
      </h2>
      <div style="display:grid;grid-template-columns:360px 1fr;gap:34px;flex:1;align-items:start;">
        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="body-copy" style="font-size:29px;">${renderRichText(slide.body, accent)}</div>
          ${slide.note ? `<div class="hand-note">${escapeHtml(slide.note)}</div>` : ''}
        </div>
        <div style="display:flex;flex-direction:column;gap:22px;">
          <div class="dark-ui-card" style="padding:22px 24px;">
            <div class="status-chip fail">✕ ${escapeHtml(bad.label || 'Fragile')}</div>
            <div class="code-block" style="font-size:19px;">${escapeHtml(bad.code || '')}</div>
          </div>
          <div class="dark-ui-card" style="padding:22px 24px;border-color:rgba(16,185,129,0.45);">
            <div class="status-chip pass">✓ ${escapeHtml(good.label || 'Production-safe')}</div>
            <div class="code-block" style="font-size:19px;">${escapeHtml(good.code || '')}</div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function renderBeforeNow(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div>
        <h2 class="grotesk-display" style="font-size:${slide.titleSize || 64}px;line-height:1.15;margin-bottom:18px;">
          ${renderRichText(slide.title, accent)}
        </h2>
        ${slide.subtitle ? `<p class="body-copy" style="font-size:28px;margin-bottom:22px;">${renderRichText(slide.subtitle, accent)}</p>` : ''}
        <div style="height:2px;background:rgba(8,69,72,0.14);margin-bottom:28px;"></div>
      </div>
      <div style="display:flex;flex-direction:column;gap:26px;flex:1;justify-content:center;">
        <div class="compare-slab before">
          <div class="compare-slab-tag">${escapeHtml(slide.before?.tag || 'BEFORE [LEGACY APPROACH]')}</div>
          <ul>${(slide.before?.items || []).map(i => `<li>${renderRichText(i, accent)}</li>`).join('')}</ul>
        </div>
        <div class="compare-slab now">
          <div class="compare-slab-tag">${escapeHtml(slide.now?.tag || 'NOW [PAROT ARCHITECTURE]')}</div>
          <ul>${(slide.now?.items || []).map(i => `<li>${renderRichText(i, accent)}</li>`).join('')}</ul>
        </div>
      </div>
    </div>
  `;
}

function renderMatrixRows(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div style="display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:24px;">
        <h2 class="grotesk-display" style="font-size:${slide.titleSize || 62}px;line-height:1.15;">
          ${renderRichText(slide.title, accent)}
        </h2>
        <div style="flex-shrink:0;">${svgCurvedArrow('#0F1A1B', 'down-left', 96, 70)}</div>
      </div>
      <div class="matrix-list" style="margin:auto 0;">
        ${(slide.rows || []).map(r => `
          <div class="matrix-row">
            <div class="matrix-key">${escapeHtml(r.key)}</div>
            <div class="matrix-arrow">→</div>
            <div class="matrix-val">${renderRichText(r.value, accent)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderFlywheel(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  const nodes = (slide.nodes || []).slice(0, 3);
  const card = (n, num) => `
    <div class="callout-dashed" style="position:relative;padding:24px 26px;background:#FFFFFF;">
      <div style="position:absolute;top:-18px;left:20px;width:40px;height:40px;border-radius:50%;background:${accent};color:#FFFFFF;font-family:'JetBrains Mono',monospace;font-weight:700;font-size:20px;display:flex;align-items:center;justify-content:center;">${num}</div>
      <div style="font-family:'Space Grotesk',sans-serif;font-size:27px;font-weight:700;color:#0F1A1B;margin-top:8px;margin-bottom:8px;">${escapeHtml(n.title || '')}</div>
      <div style="font-size:23px;line-height:1.38;color:#4A5D5E;">${renderRichText(n.body || '', accent)}</div>
    </div>
  `;

  return `
    <div style="display:flex;flex-direction:column;height:100%;justify-content:space-between;">
      <div>
        <h2 class="serif-display" style="font-size:${slide.titleSize || 66}px;margin-bottom:14px;">${renderRichText(slide.title, accent)}</h2>
        ${slide.subtitle ? `<p class="body-copy" style="font-size:27px;">${renderRichText(slide.subtitle, accent)}</p>` : ''}
      </div>
      <div style="display:flex;flex-direction:column;gap:28px;margin:auto 0;">
        <div style="width:460px;margin:0 auto;">${nodes[0] ? card(nodes[0], '1') : ''}</div>
        <div style="display:flex;justify-content:space-between;padding:0 160px;margin:-12px 0;">
          ${svgCurvedArrow(accent, 'down-left', 90, 56)}
          ${svgCurvedArrow(accent, 'down-right', 90, 56)}
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:28px;">
          ${nodes[2] ? card(nodes[2], '3') : ''}
          ${nodes[1] ? card(nodes[1], '2') : ''}
        </div>
      </div>
    </div>
  `;
}

function renderChecklist(slide, tokens) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;">
      <h2 class="serif-display" style="font-size:${slide.titleSize || 66}px;margin-bottom:28px;">
        ${renderRichText(slide.title, accent)}
      </h2>
      <div style="display:flex;flex-direction:column;gap:18px;flex:1;justify-content:center;">
        ${(slide.items || []).map((item, idx) => `
          <div style="display:flex;align-items:center;gap:22px;">
            <div class="step-badge solid" style="margin:0;flex-shrink:0;width:54px;height:54px;font-size:22px;">${idx + 1}</div>
            <div class="callout-dashed" style="flex:1;padding:18px 24px;">
              <div style="font-size:25px;line-height:1.38;color:#0F1A1B;">${renderRichText(item, accent)}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function renderBenchmarkHud(slide, tokens, logoUri) {
  const panels = slide.panels || [];
  return `
    <div style="display:flex;flex-direction:column;height:100%;">
      <div class="hud-topbar">
        <div class="hud-brand-left">
          <img src="${logoUri}" alt="Parot Devs" />
          <span>${escapeHtml(tokens.brand?.handle || '@parotdevs')}</span>
        </div>
        <div style="display:flex;align-items:center;gap:14px;color:#9CB3B2;">
          <span>${escapeHtml(slide.timestamp || 'SYSTEM BENCHMARK')}</span>
          <svg width="34" height="18" viewBox="0 0 34 18" fill="none">
            <rect x="1" y="2" width="28" height="14" rx="3" stroke="#F3F6F5" stroke-width="2"/>
            <rect x="30" y="6" width="3" height="6" rx="1" fill="#F3F6F5"/>
            <rect x="4" y="5" width="6" height="8" rx="1" fill="#DDE888"/>
            <rect x="12" y="5" width="6" height="8" rx="1" fill="#DDE888"/>
            <rect x="20" y="5" width="6" height="8" rx="1" fill="#059773"/>
          </svg>
        </div>
      </div>
      <div class="hud-panels">
        ${panels.map(p => {
          const maxScore = Number(p.maxScore || 10);
          const filled = Math.max(0, Math.min(10, Math.round((Number(p.score || 0) / maxScore) * 10)));
          const segs = Array.from({ length: 10 }, (_, i) => `<span class="${i < filled ? 'on' : ''}"></span>`).join('');
          return `
            <div class="hud-card ${p.winner ? 'winner' : ''}">
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="width:110px;"></div>
                <div class="hud-pill-header">${escapeHtml(p.name || '')}</div>
                <div style="width:110px;display:flex;justify-content:flex-end;">
                  ${p.winner ? `<span style="background:#DDE888;color:#0A1415;font-family:'JetBrains Mono',monospace;font-size:14px;font-weight:700;padding:5px 12px;border-radius:999px;">TOP PICK</span>` : ''}
                </div>
              </div>
              <div style="font-family:'JetBrains Mono',monospace;font-size:21px;line-height:1.5;color:#D7E2E1;margin:14px 0;padding:16px 20px;background:rgba(10,20,21,0.55);border-radius:12px;border:1px solid rgba(255,255,255,0.06);">
                ${escapeHtml(p.summary || '')}
              </div>
              <div style="display:flex;align-items:flex-end;justify-content:space-between;">
                <div class="hud-score-box">
                  <div class="hud-score-num">${escapeHtml(String(p.score ?? '—'))} <span>${escapeHtml(p.unit || '/10')}</span></div>
                  <div class="hud-score-tag">${escapeHtml(p.verdict || 'MEASURED')}</div>
                  <div class="hud-segments">${segs}</div>
                </div>
                ${p.metric ? `<div style="font-family:'JetBrains Mono',monospace;font-size:18px;color:#9CB3B2;">${escapeHtml(p.metric)}</div>` : ''}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    </div>
  `;
}

function renderCta(slide, tokens, logoUri) {
  const accent = tokens.palette.light.emerald;
  return `
    <div style="display:flex;flex-direction:column;height:100%;align-items:center;justify-content:center;text-align:center;gap:34px;">
      <div style="width:96px;height:96px;border:2.5px dashed ${accent};border-radius:24px;display:flex;align-items:center;justify-content:center;background:#FFFFFF;">
        <img src="${logoUri}" alt="Parot Devs" style="width:58px;height:58px;object-fit:contain;" />
      </div>
      <h2 class="serif-display" style="font-size:${slide.titleSize || 86}px;max-width:820px;">
        ${renderRichText(slide.title || 'Follow along as we build {{scalable systems}}.', accent)}
      </h2>
      ${slide.subtitle ? `
        <p class="body-copy" style="font-size:32px;max-width:640px;">
          ${renderRichText(slide.subtitle, accent)}
        </p>
      ` : ''}
      <div style="background:${accent};color:#FFFFFF;font-family:'Space Grotesk',sans-serif;font-size:32px;font-weight:700;padding:22px 48px;border-radius:18px;box-shadow:0 16px 36px rgba(4,120,87,0.22);">
        ${escapeHtml(slide.button || 'Follow @parotdevs')}
      </div>
      <div style="display:flex;align-items:center;gap:14px;font-family:'JetBrains Mono',monospace;font-size:21px;color:#4A5D5E;">
        <span>${escapeHtml(tokens.brand?.handle || '@parotdevs')}</span>
        <span>•</span>
        <span>${escapeHtml(tokens.brand?.website || 'parot.dev')}</span>
      </div>
    </div>
  `;
}

export function renderSlideHtml(slide, { tokens, fmt, fontsCss, baseCss, logoUri, index, total }) {
  const isLast = index === total - 1;
  const isDark = slide.theme === 'dark' || slide.type === 'benchmark-hud';
  const bgClass = isDark
    ? 'bg-studio-dark'
    : slide.type === 'cta' || slide.grid === false
      ? 'bg-paper'
      : 'bg-grid';

  let inner = '';
  switch (slide.type) {
    case 'cover-editorial':
      inner = renderCoverEditorial(slide, tokens, logoUri);
      break;
    case 'cover-pill':
      inner = renderCoverPill(slide, tokens);
      break;
    case 'split-proof':
      inner = renderSplitProof(slide, tokens);
      break;
    case 'wide-proof':
      inner = renderWideProof(slide, tokens);
      break;
    case 'stack-compare':
      inner = renderStackCompare(slide, tokens);
      break;
    case 'before-now':
      inner = renderBeforeNow(slide, tokens);
      break;
    case 'matrix-rows':
      inner = renderMatrixRows(slide, tokens);
      break;
    case 'flywheel':
      inner = renderFlywheel(slide, tokens);
      break;
    case 'checklist':
      inner = renderChecklist(slide, tokens);
      break;
    case 'benchmark-hud':
      inner = renderBenchmarkHud(slide, tokens, logoUri);
      break;
    case 'cta':
      inner = renderCta(slide, tokens, logoUri);
      break;
    default:
      inner = renderCoverEditorial(slide, tokens, logoUri);
  }

  const footer = isDark ? '' : renderFooter(tokens, logoUri, slide, isLast);

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<style>${baseCss}</style>
</head>
<body>
  <div class="slide-root ${bgClass}">
    <main class="slide-main">${inner}</main>
    ${footer}
  </div>
</body>
</html>`;
}
