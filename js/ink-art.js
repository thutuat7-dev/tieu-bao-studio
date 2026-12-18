/* ==========================================================================
   INK-ART.JS (v3.0) — Hand-Drawn Japanese Storybook Illustration Registry,
   Real Circular Portraits (Tiểu Bao & Tiểu Trà), Smooth Tone Curves & Pinyin
   ========================================================================== */

/* Centralized art paths so build.py base64-inlines each WebP cleanly once! */
const ART_MAP = {
  hero:    'assets/art/hero-teahouse.webp',
  map:     'assets/art/map-village.webp',
  kitchen: 'assets/art/scene-kitchen.webp',
  brush:   'assets/art/scene-brush.webp',
  tones:   'assets/art/scene-tones.webp',
  lego:    'assets/art/scene-lego.webp',
  party:   'assets/art/scene-party.webp',
  bao:     'assets/art/avatar-bao.webp',
  tra:     'assets/art/avatar-tra.webp'
};

function artUrl(key) {
  return ART_MAP[key] || ART_MAP.hero;
}

function storyArt(key, alt = 'Minh họa Tiểu Bao và Tiểu Trà', cls = '') {
  return `<img src="${artUrl(key)}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ''} loading="eager" decoding="async">`;
}

function baoAvatar(who = 'bao', size = 44) {
  const src = who === 'tra' ? ART_MAP.tra : ART_MAP.bao;
  const label = who === 'tra' ? 'Tiểu Trà' : 'Tiểu Bao';
  return `<img src="${src}" alt="${label}" width="${size}" height="${size}" class="story-avatar" style="width:${size}px;height:${size}px">`;
}

function baoDuo(mood = 'wave', width = 180) {
  const key = mood === 'happy' || mood === 'cheer' || mood === 'party' ? 'party' : 'kitchen';
  const size = Math.min(200, Math.max(120, Math.round(width * 0.85)));
  return `<img src="${artUrl(key)}" alt="Tiểu Bao và Tiểu Trà" class="celebration-art" style="width:${size}px;height:${size}px">`;
}

function baoPose(mood = 'happy', size = 56) {
  return baoAvatar(mood === 'think' || mood === 'review' ? 'tra' : 'bao', size);
}

const INK_ICONS = {
  home:    '<path d="M3 10.5L12 3l9 7.5"/><path d="M5.5 9.5V20h13V9.5"/><path d="M9.5 20v-6h5v6"/>',
  game:    '<rect x="3" y="7" width="18" height="11" rx="5"/><path d="M8 10.5v4M6 12.5h4"/><circle cx="15.5" cy="11.5" r="1" fill="currentColor"/><circle cx="17.5" cy="13.5" r="1" fill="currentColor"/>',
  map:     '<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5V6.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  lantern: '<path d="M12 2v3M12 19v3"/><rect x="6" y="5" width="12" height="14" rx="6"/><path d="M9.5 5.2c-1 4-1 9.6 0 13.6M14.5 5.2c1 4 1 9.6 0 13.6"/>',
  sound:   '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.2 6a8.5 8.5 0 0 1 0 12"/>',
  play:    '<polygon points="7,5 20,12 7,19" fill="currentColor" stroke="currentColor"/>',
  book:    '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21V5.5z"/><path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20"/>',
  brush:   '<path d="M18.5 3.5l2 2-9.5 9.5-3.5 1 1-3.5 9.5-9.5z"/><path d="M4 20c1.5-2.5 4-2.5 5-1s-.5 2.5-3 2.5c-1.5 0-2-.8-2-1.5z"/>',
  chat:    '<path d="M4 6a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-5l-4.5 3.5V17H7a3 3 0 0 1-3-3V6z"/>',
  lego:    '<path d="M7 7V5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2m3 0V5a2 2 0 0 1 2-2h1a2 2 0 0 1 2 2v2"/><rect x="4" y="7" width="16" height="13" rx="3"/>',
  spark:   '<path d="M12 2l2.3 6.7L21 11l-6.7 2.3L12 20l-2.3-6.7L3 11l6.7-2.3L12 2z" fill="currentColor"/>',
  flame:   '<path d="M12 2c1.5 3.5 5.5 5.5 5.5 10.5a5.5 5.5 0 1 1-11 0c0-2.5 1.3-4.7 2.8-6.2.3 1.7 1.5 2.5 2.4 2.5-.5-2.6-.5-4.7.3-6.8z"/>',
  check:   '<path d="M5 12.5l4.5 4.5L19 7"/>',
  x:       '<path d="M6 6l12 12M18 6L6 18"/>',
  left:    '<path d="M15 5l-7 7 7 7"/>',
  right:   '<path d="M9 5l7 7-7 7"/>',
  next:    '<path d="M5 12h14M13 6l6 6-6 6"/>',
  sun:     '<circle cx="12" cy="12" r="4.5"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/>',
  moon:    '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
  volOn:   '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9a4 4 0 0 1 0 6"/>',
  volOff:  '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M16 9l5 6M21 9l-5 6"/>',
  folder:  '<path d="M3 6.5A2 2 0 0 1 5 4.5h4.5l2 2.5H19a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-11.5z"/>',
  download:'<path d="M12 4v11M7.5 11.5L12 16l4.5-4.5"/><path d="M4 19h16"/>',
  star:    '<path d="M12 3l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5L2.6 9.8l6.5-.9L12 3z"/>',
  bao:     '<path d="M4 14.5c0-4.5 3.6-8.5 8-8.5s8 4 8 8.5c0 2.8-2.2 4.5-8 4.5s-8-1.7-8-4.5z" fill="currentColor" fill-opacity="0.16"/><path d="M9.5 6.8c.8 1.2 1.7 1.8 2.5 1.8s1.7-.6 2.5-1.8"/><circle cx="9.5" cy="13.5" r="1" fill="currentColor"/><circle cx="14.5" cy="13.5" r="1" fill="currentColor"/><path d="M10.8 15.6c.7.6 1.7.6 2.4 0"/>',
  trophy:  '<path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 15v4M8 19h8"/>',
  pen:     '<path d="M16.5 3.5l4 4L8 20H4v-4L16.5 3.5z"/>'
};

function ic(name, size = 18) {
  const d = INK_ICONS[name] || INK_ICONS.spark;
  return `<svg class="svg-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

/* ==========================================================================
   TONE ROLLERCOASTER VISUAL CURVES (Thanh 1-2-3-4 Pitch Tracks!)
   ========================================================================== */
const TONE_META = {
  1: { name: 'Thanh 1', desc: 'Ngang cao', mark: 'ˉ', color: 'var(--tone-1)', path: 'M12 18 L88 18', dot: [84, 18] },
  2: { name: 'Thanh 2', desc: 'Leo dốc lên', mark: 'ˊ', color: 'var(--tone-2)', path: 'M14 44 Q50 32 86 14', dot: [84, 15] },
  3: { name: 'Thanh 3', desc: 'Võng xuống lên', mark: 'ˇ', color: 'var(--tone-3)', path: 'M12 30 Q42 54 88 22', dot: [44, 44] },
  4: { name: 'Thanh 4', desc: 'Trượt dốc mạnh', mark: 'ˋ', color: 'var(--tone-4)', path: 'M14 14 Q52 28 86 46', dot: [84, 45] }
};

function toneCurveSvg(num, width = 88) {
  const m = TONE_META[num] || TONE_META[1];
  return `<svg viewBox="0 0 100 56" width="${width}" height="${Math.round(width * 0.56)}" aria-hidden="true">
    <line x1="8" y1="14" x2="92" y2="14" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3 3"/>
    <line x1="8" y1="30" x2="92" y2="30" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3 3"/>
    <line x1="8" y1="46" x2="92" y2="46" stroke="currentColor" stroke-opacity="0.14" stroke-dasharray="3 3"/>
    <path d="${m.path}" fill="none" stroke="${m.color}" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="${m.dot[0]}" cy="${m.dot[1]}" r="5.5" fill="${m.color}" stroke="#FFFFFF" stroke-width="2"/>
  </svg>`;
}

/* ==========================================================================
   COLOR-CODED PINYIN PARSER (Automatically colors every syllable by Tone 1–4!)
   ========================================================================== */
const T1_CHARS = /[āēīōūǖĀĒĪŌŪǕ]/;
const T2_CHARS = /[áéíóúǘÁÉÍÓÚǗ]/;
const T3_CHARS = /[ǎěǐǒǔǚǍĚǏǑǓǙ]/;
const T4_CHARS = /[àèìòùǜÀÈÌÒÙǛ]/;

function detectTone(syllable) {
  if (T1_CHARS.test(syllable)) return 1;
  if (T2_CHARS.test(syllable)) return 2;
  if (T3_CHARS.test(syllable)) return 3;
  if (T4_CHARS.test(syllable)) return 4;
  return 5;
}

function stripToneMarks(py) {
  return String(py || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[ǖǘǚǜ]/g, 'ü');
}

function colorPinyin(py) {
  const raw = String(py || '');
  return raw.split(/(\s+|[-·,!?.;:，。？！])/).map(tok => {
    if (!tok || /^[\s\-·,!?.;:，。？！]+$/.test(tok)) return esc(tok);
    const t = detectTone(tok);
    return `<span class="t${t}">${esc(tok)}</span>`;
  }).join('');
}

/* Hand-drawn soft cocoa radical pictograms */
function radicalPictogram(radId, glyph) {
  const pics = {
    9:   '<circle cx="24" cy="11" r="4.5" fill="#FFD75E"/><path d="M24 17v13M24 22l-8 14M24 22l8 14"/>',
    30:  '<rect x="11" y="13" width="26" height="22" rx="6" fill="#FDECE9"/>',
    31:  '<rect x="8" y="8" width="32" height="32" rx="5" fill="#FFF5D6"/><rect x="16" y="16" width="16" height="16" rx="3" fill="#FFFFFF"/>',
    38:  '<circle cx="24" cy="12" r="5" fill="#FFA97A"/><path d="M16 37c2-11 6-17 8-17s6 6 8 17M13 24h22"/>',
    61:  '<path d="M24 38C13 30 9 23 11 16c2-5 9-6 13 0 4-6 11-5 13 0 2 7-2 14-13 22z" fill="#EE5D52"/>',
    64:  '<path d="M16 39V22m5 17V14m5 25V12m5 27V16m5 23V24" stroke-linecap="round"/><rect x="14" y="27" width="22" height="12" rx="5" fill="#FFD75E"/>',
    72:  '<circle cx="24" cy="24" r="11" fill="#FFD75E"/><path d="M24 6v4M24 38v4M6 24h4M38 24h4"/>',
    74:  '<path d="M31 11a14 14 0 1 0 0 26 11 11 0 1 1 0-26z" fill="#FFD75E"/>',
    75:  '<path d="M24 41V24" stroke-width="3.2"/><circle cx="24" cy="18" r="11" fill="#52BE80"/>',
    85:  '<path d="M24 9c7 11 12 17 12 22a12 12 0 1 1-24 0c0-5 5-11 12-22z" fill="#59B3DA"/>',
    86:  '<path d="M24 8c5 8 11 12 11 20a11 11 0 1 1-22 0c0-5 3-10 6-13 .5 3 2 5 4 5-1-4-1-8 1-12z" fill="#EE5D52"/>',
    140: '<path d="M16 38c0-10-2-18-7-22 7 1 11 7 11 15M32 38c0-10 2-18 7-22-7 1-11 7-11 15M24 38V14" stroke="#257C4B"/>',
    149: '<path d="M9 12h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H20l-9 6v-6H9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#E5F5FC"/>'
  };
  if (pics[radId]) {
    return `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#5A463B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pics[radId]}</svg>`;
  }
  return `<span class="zh" style="font-size:1.9rem">${esc(glyph || '字')}</span>`;
}
