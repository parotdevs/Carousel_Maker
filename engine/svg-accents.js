/**
 * Custom editorial SVG accents & inline typography decorators for Parot Devs.
 * Avoids generic rounded/AI clip-art by rendering crisp, organic editorial strokes.
 */

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function svgBrushUnderline(color = '#047857', width = 220, height = 16) {
  return `<svg class="brush-underline" viewBox="0 0 ${width} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"><path d="M3 ${height - 5} C ${Math.round(width * 0.28)} ${Math.round(height * 0.15)}, ${Math.round(width * 0.68)} ${Math.round(height * 0.2)}, ${width - 4} ${height - 7}" stroke="${color}" stroke-width="5.2" stroke-linecap="round"/></svg>`;
}

export function svgSparkBurst(color = '#047857', size = 44) {
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 44 44" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:middle;">
      <path d="M9 19 L21 7" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M16 25 L34 15" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
      <path d="M19 33 L37 31" stroke="${color}" stroke-width="3.6" stroke-linecap="round"/>
    </svg>
  `;
}

export function svgStarburstMark(color = '#047857', size = 48) {
  const rays = [];
  for (let i = 0; i < 12; i++) {
    const angle = (i * 30 * Math.PI) / 180;
    const x1 = (24 + Math.cos(angle) * 5).toFixed(2);
    const y1 = (24 + Math.sin(angle) * 5).toFixed(2);
    const x2 = (24 + Math.cos(angle) * 20).toFixed(2);
    const y2 = (24 + Math.sin(angle) * 20).toFixed(2);
    rays.push(`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>`);
  }
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg" style="display:inline-block;vertical-align:middle;">
      ${rays.join('')}
    </svg>
  `;
}

export function svgCurvedArrow(color = '#047857', direction = 'down-right', w = 130, h = 88) {
  if (direction === 'right') {
    return `
      <svg width="${w}" height="${h}" viewBox="0 0 110 36" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 19 Q 52 15, 98 18" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M84 8 L101 18 L84 28" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  if (direction === 'down-left') {
    return `
      <svg width="${w}" height="${h}" viewBox="0 0 130 92" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M116 8 C 96 42, 62 66, 18 76" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M32 63 L14 77 L34 86" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
  return `
    <svg width="${w}" height="${h}" viewBox="0 0 130 92" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 8 C 34 42, 68 66, 112 76" stroke="${color}" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M98 63 L116 77 L96 86" stroke="${color}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `;
}

export function svgHandLoopWord(wordHtml, tagText = '', color = '#047857') {
  const tag = tagText
    ? `<span class="hand-tag" style="border-color:${color};color:${color};">${escapeHtml(tagText)}</span>`
    : '';
  return `<span class="hand-loop-wrap"><span class="hand-loop-text">${wordHtml}</span><svg class="hand-loop-svg" viewBox="0 0 240 90" fill="none" preserveAspectRatio="none"><ellipse cx="120" cy="45" rx="114" ry="38" transform="rotate(-1.8 120 45)" stroke="${color}" stroke-width="3"/></svg>${tag}</span>`;
}

export function svgTileIcon(kind, ink = '#0F1A1B') {
  const stroke = `stroke="${ink}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"`;
  switch (kind) {
    case 'nodes':
      return `<svg viewBox="0 0 64 64" fill="none" width="54" height="54">
        <circle cx="22" cy="36" r="11" ${stroke}/>
        <circle cx="44" cy="18" r="5" fill="${ink}"/>
        <circle cx="48" cy="36" r="4.5" fill="${ink}"/>
        <circle cx="42" cy="50" r="4.5" fill="${ink}"/>
        <path d="M31 29 L40 21 M33 36 L44 36 M31 42 L39 48" ${stroke}/>
      </svg>`;
    case 'code':
      return `<svg viewBox="0 0 64 64" fill="none" width="54" height="54">
        <rect x="10" y="14" width="44" height="36" rx="7" ${stroke}/>
        <path d="M24 26 L17 32 L24 38 M40 26 L47 32 L40 38 M35 24 L29 40" ${stroke}/>
      </svg>`;
    case 'grid':
      return `<svg viewBox="0 0 64 64" fill="none" width="54" height="54">
        <rect x="12" y="12" width="17" height="17" rx="4" ${stroke}/>
        <rect x="35" y="12" width="17" height="17" rx="4" ${stroke}/>
        <rect x="12" y="35" width="17" height="17" rx="4" ${stroke}/>
        <rect x="38" y="38" width="14" height="14" rx="4" fill="${ink}" opacity="0.18" ${stroke}/>
      </svg>`;
    case 'board':
    default:
      return `<svg viewBox="0 0 64 64" fill="none" width="54" height="54">
        <rect x="11" y="12" width="42" height="30" rx="5" ${stroke}/>
        <path d="M19 22 H38 M19 30 H45 M32 42 L22 53 M32 42 L42 53" ${stroke}/>
      </svg>`;
  }
}

/**
 * Rich inline text syntax:
 * - {{phrase}}  -> Emerald editorial color accent
 * - [[phrase]]  -> Solid Emerald highlight pill (white bold text)
 * - ~~phrase~~  -> Hand-drawn brush underline beneath text
 * - ((word|TAG)) -> Hand-drawn oval loop + optional tilted tag
 * - **phrase**  -> Strong bold dark pine
 * - *phrase*    -> Italic serif emphasis
 */
export function renderRichText(input = '', accent = '#047857') {
  if (!input) return '';
  let out = escapeHtml(input).replace(/\n/g, '<br/>');
  out = out.replace(/\[\[(.+?)\]\]/g, (_, text) => `<span class="accent-pill">${text}</span>`);
  out = out.replace(/\(\(([^|)]+)(?:\|([^)]+))?\)\)/g, (_, word, tag) =>
    svgHandLoopWord(word, tag || '', accent)
  );
  out = out.replace(/~~(.+?)~~/g, (_, text) => `<span class="underlined-word">${text}${svgBrushUnderline(accent, 180, 14)}</span>`);
  out = out.replace(/\{\{(.+?)\}\}/g, (_, text) => `<span class="accent-ink">${text}</span>`);
  out = out.replace(/`([^`]+)`/g, (_, text) => `<code class="inline-code">${text}</code>`);
  out = out.replace(/\*\*(.+?)\*\*/g, (_, text) => `<strong class="strong-ink">${text}</strong>`);
  out = out.replace(/\*(.+?)\*/g, (_, text) => `<em>${text}</em>`);
  return out;
}
