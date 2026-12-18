/* ==========================================================================
   INK-ART.JS — Bumpy-Style Thick-Outline Comic Mascot Duo (Tiểu Bao & Tiểu Trà),
   Chinese Pop Motifs, Tone Rollercoaster SVGs & Color-Coded Pinyin Engine
   ========================================================================== */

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
  bao:     '<path d="M4 14.5c0-4.5 3.6-8.5 8-8.5s8 4 8 8.5c0 2.8-2.2 4.5-8 4.5s-8-1.7-8-4.5z" fill="#FFFDF8"/><path d="M9.5 6.8c.8 1.2 1.7 1.8 2.5 1.8s1.7-.6 2.5-1.8"/><circle cx="9.5" cy="13.5" r="1" fill="currentColor"/><circle cx="14.5" cy="13.5" r="1" fill="currentColor"/><path d="M10.8 15.6c.7.6 1.7.6 2.4 0"/>',
  trophy:  '<path d="M7 4h10v6a5 5 0 0 1-10 0V4z"/><path d="M7 6H4v2a3 3 0 0 0 3 3M17 6h3v2a3 3 0 0 1-3 3M12 15v4M8 19h8"/>',
  pen:     '<path d="M16.5 3.5l4 4L8 20H4v-4L16.5 3.5z"/>'
};

function ic(name, size = 18) {
  const d = INK_ICONS[name] || INK_ICONS.spark;
  return `<svg class="svg-ic" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
}

/* ==========================================================================
   BUMPY-STYLE THICK-INK COMIC MASCOT DUO:
   - Tiểu Bao (小包): Chubby cream dumpling-pup with tiny baozi swirl & red scarf
   - Tiểu Trà (小茶): Cheeky dusty-blue tea-cat with golden Chinese bell & tea cup
   ========================================================================== */
function baoAvatar(who = 'bao', size = 44) {
  if (who === 'tra') {
    return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#FFE066" stroke="#231F20" stroke-width="3.5"/>
      <!-- Cat ears -->
      <path d="M18 33L16 14l16 10z" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M62 33L64 14L48 24z" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Head -->
      <ellipse cx="40" cy="46" rx="24" ry="20" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5"/>
      <!-- Cheeky eyes -->
      <ellipse cx="32" cy="44" rx="5.5" ry="6" fill="#FFFDF8" stroke="#231F20" stroke-width="2.8"/>
      <ellipse cx="48" cy="44" rx="5.5" ry="6" fill="#FFFDF8" stroke="#231F20" stroke-width="2.8"/>
      <circle cx="33.5" cy="44.5" r="2.6" fill="#231F20"/>
      <circle cx="49.5" cy="44.5" r="2.6" fill="#231F20"/>
      <!-- Whiskers & smile -->
      <path d="M16 46h7M17 51h6M57 46h7M57 51h6" stroke="#231F20" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M36 53c2 2.2 6 2.2 8 0" fill="none" stroke="#231F20" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Red collar + golden bell -->
      <path d="M25 63c6 3 24 3 30 0" stroke="#EF5B4C" stroke-width="4.5" stroke-linecap="round"/>
      <circle cx="40" cy="66" r="4.5" fill="#FFE066" stroke="#231F20" stroke-width="2.4"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 80 80" width="${size}" height="${size}" aria-hidden="true">
    <circle cx="40" cy="40" r="36" fill="#EF5B4C" stroke="#231F20" stroke-width="3.5"/>
    <!-- Floppy cute ears -->
    <ellipse cx="18" cy="45" rx="8" ry="12" transform="rotate(14 18 45)" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
    <ellipse cx="62" cy="45" rx="8" ry="12" transform="rotate(-14 62 45)" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
    <!-- Dumpling head -->
    <path d="M18 46c0-15 10-25 22-25s22 10 22 25c0 12-9 19-22 19s-22-7-22-19z" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
    <!-- Baozi pleats on crown -->
    <path d="M35 23c2 3.5 3.5 5 5 5s3-1.5 5-5M40 21v7" fill="none" stroke="#231F20" stroke-width="2.4" stroke-linecap="round"/>
    <!-- Rosy cheeks -->
    <ellipse cx="26" cy="49" rx="4.5" ry="2.8" fill="#FFB58A"/>
    <ellipse cx="54" cy="49" rx="4.5" ry="2.8" fill="#FFB58A"/>
    <!-- Eyes & nose -->
    <circle cx="31" cy="43" r="3.1" fill="#231F20"/>
    <circle cx="49" cy="43" r="3.1" fill="#231F20"/>
    <ellipse cx="40" cy="47.5" rx="3" ry="2.2" fill="#231F20"/>
    <path d="M36 53c2 2.5 6 2.5 8 0" fill="none" stroke="#231F20" stroke-width="2.6" stroke-linecap="round"/>
  </svg>`;
}

function baoDuo(mood = 'wave', width = 230) {
  const height = Math.round(width * 0.64);
  const happy = mood === 'happy' || mood === 'cheer' || mood === 'party';
  const oops = mood === 'oops';
  const think = mood === 'think';

  const baoEyes = happy
    ? '<path d="M51 74c2.5-4 6.5-4 9 0M71 74c2.5-4 6.5-4 9 0" fill="none" stroke="#231F20" stroke-width="3.2" stroke-linecap="round"/>'
    : oops
    ? '<path d="M51 72l6 5m0-5l-6 5M72 72l6 5m0-5l-6 5" stroke="#231F20" stroke-width="2.8" stroke-linecap="round"/>'
    : '<circle cx="55" cy="74" r="3.4" fill="#231F20"/><circle cx="76" cy="74" r="3.4" fill="#231F20"/>';

  const baoMouth = happy
    ? '<path d="M60 85c3 5 9 5 12 0z" fill="#EF5B4C" stroke="#231F20" stroke-width="2.4" stroke-linejoin="round"/>'
    : oops
    ? '<circle cx="66" cy="87" r="4" fill="#EF5B4C" stroke="#231F20" stroke-width="2.5"/>'
    : '<path d="M61 85c2.5 3 7.5 3 10 0" fill="none" stroke="#231F20" stroke-width="2.8" stroke-linecap="round"/>';

  const traEyes = happy
    ? '<path d="M144 68c3-4 7-4 10 0M166 68c3-4 7-4 10 0" fill="none" stroke="#231F20" stroke-width="3.2" stroke-linecap="round"/>'
    : `<ellipse cx="149" cy="68" rx="6.5" ry="7" fill="#FFFDF8" stroke="#231F20" stroke-width="3"/>
       <ellipse cx="171" cy="68" rx="6.5" ry="7" fill="#FFFDF8" stroke="#231F20" stroke-width="3"/>
       <circle cx="${think ? 151 : 150}" cy="${think ? 65.5 : 68.5}" r="3" fill="#231F20"/>
       <circle cx="${think ? 173 : 172}" cy="${think ? 65.5 : 68.5}" r="3" fill="#231F20"/>`;

  const sparkles = happy
    ? `<g fill="#EF5B4C" stroke="#231F20" stroke-width="2">
         <path d="M22 26l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="#FFE066"/>
         <path d="M208 22l2.5 6 6 2.5-6 2.5-2.5 6-2.5-6-6-2.5 6-2.5z" fill="#7ED39B"/>
         <circle cx="115" cy="20" r="5" fill="#EF5B4C"/>
       </g>`
    : `<g>
         <!-- Cute hanging mini Chinese red lantern -->
         <line x1="115" y1="6" x2="115" y2="16" stroke="#231F20" stroke-width="2.5"/>
         <rect x="103" y="16" width="24" height="22" rx="10" fill="#EF5B4C" stroke="#231F20" stroke-width="2.8"/>
         <rect x="109" y="14" width="12" height="4" rx="1.5" fill="#FFE066" stroke="#231F20" stroke-width="2"/>
         <rect x="109" y="36" width="12" height="4" rx="1.5" fill="#FFE066" stroke="#231F20" stroke-width="2"/>
         <line x1="115" y1="40" x2="115" y2="48" stroke="#EF5B4C" stroke-width="3" stroke-linecap="round"/>
       </g>`;

  return `<svg viewBox="0 0 230 148" width="${width}" height="${height}" role="img" aria-label="Tiểu Bao và Tiểu Trà cổ vũ bạn học tiếng Trung">
    ${sparkles}
    <!-- Cozy table counter (Bumpy signature counter strip!) -->
    <rect x="10" y="118" width="210" height="22" rx="11" fill="#EF5B4C" stroke="#231F20" stroke-width="3.5"/>

    <!-- LEFT BUDDY: Tiểu Bao (Chubby cream baozi-pup!) -->
    <g class="${happy ? 'anim-bob' : ''}">
      <ellipse cx="36" cy="76" rx="9" ry="15" transform="rotate(16 36 76)" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
      <ellipse cx="96" cy="76" rx="9" ry="15" transform="rotate(-16 96 76)" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
      <!-- Body -->
      <path d="M36 96c0-18 12-26 30-26s30 8 30 26v22H36V96z" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
      <!-- Red scarf -->
      <path d="M40 99c10 7 42 7 52 0l-3 10c-12 6-34 6-46 0z" fill="#EF5B4C" stroke="#231F20" stroke-width="3" stroke-linejoin="round"/>
      <!-- Head -->
      <path d="M37 74c0-18 12-30 29-30s29 12 29 30c0 15-12 24-29 24S37 89 37 74z" fill="#FFFDF8" stroke="#231F20" stroke-width="3.5"/>
      <!-- Baozi crown pleats -->
      <path d="M59 47c2.5 4.5 4.5 6.5 7 6.5s4.5-2 7-6.5M66 44v9" fill="none" stroke="#231F20" stroke-width="2.6" stroke-linecap="round"/>
      <!-- Rosy cheeks -->
      <ellipse cx="47" cy="81" rx="5.5" ry="3.2" fill="#FFB58A"/>
      <ellipse cx="85" cy="81" rx="5.5" ry="3.2" fill="#FFB58A"/>
      ${baoEyes}
      <ellipse cx="66" cy="79" rx="3.5" ry="2.4" fill="#231F20"/>
      ${baoMouth}
      <!-- Holding steamed baozi on counter -->
      <path d="M53 118c0-9 5.8-15 13-15s13 6 13 15z" fill="#FFF5C2" stroke="#231F20" stroke-width="3"/>
      <path d="M62 105c1.5 2.5 2.5 3.5 4 3.5s2.5-1 4-3.5" fill="none" stroke="#231F20" stroke-width="2" stroke-linecap="round"/>
      <ellipse cx="50" cy="113" rx="7" ry="6" fill="#FFFDF8" stroke="#231F20" stroke-width="3"/>
      <ellipse cx="82" cy="113" rx="7" ry="6" fill="#FFFDF8" stroke="#231F20" stroke-width="3"/>
    </g>

    <!-- RIGHT BUDDY: Tiểu Trà (Cheeky slate-blue tea cat!) -->
    <g>
      <!-- Pointed cat ears -->
      <path d="M132 54L129 26l22 15z" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M188 54L191 26l-22 15z" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5" stroke-linejoin="round"/>
      <!-- Body -->
      <path d="M133 94c0-14 11-22 27-22s27 8 27 22v24h-54V94z" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5"/>
      <!-- Head -->
      <ellipse cx="160" cy="69" rx="30" ry="24" fill="#7CA0C4" stroke="#231F20" stroke-width="3.5"/>
      ${traEyes}
      <!-- Whiskers -->
      <path d="M126 70h9M127 76h8M185 70h9M185 76h8" stroke="#231F20" stroke-width="2.6" stroke-linecap="round"/>
      <path d="M155 79c2.5 2.5 7.5 2.5 10 0" fill="none" stroke="#231F20" stroke-width="2.8" stroke-linecap="round"/>
      <!-- Green matcha cup in paws -->
      <path d="M148 98h24l-3 20h-18z" fill="#7ED39B" stroke="#231F20" stroke-width="3" stroke-linejoin="round"/>
      <path d="M150 98c4-4 16-4 20 0" fill="#FFFDF8" stroke="#231F20" stroke-width="2.5"/>
      <ellipse cx="145" cy="109" rx="6.5" ry="5.5" fill="#7CA0C4" stroke="#231F20" stroke-width="3"/>
      <ellipse cx="175" cy="109" rx="6.5" ry="5.5" fill="#7CA0C4" stroke="#231F20" stroke-width="3"/>
      <!-- Golden collar bell -->
      <circle cx="160" cy="94" r="4.5" fill="#FFE066" stroke="#231F20" stroke-width="2.4"/>
    </g>
  </svg>`;
}

function baoPose(mood = 'happy', size = 66) {
  return baoAvatar(mood === 'think' || mood === 'review' ? 'tra' : 'bao', size);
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
    <line x1="8" y1="14" x2="92" y2="14" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 3"/>
    <line x1="8" y1="30" x2="92" y2="30" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 3"/>
    <line x1="8" y1="46" x2="92" y2="46" stroke="currentColor" stroke-opacity="0.16" stroke-dasharray="3 3"/>
    <path d="${m.path}" fill="none" stroke="${m.color}" stroke-width="5.5" stroke-linecap="round"/>
    <circle cx="${m.dot[0]}" cy="${m.dot[1]}" r="5.5" fill="${m.color}" stroke="#231F20" stroke-width="2"/>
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

/* Cute decorative clouds background SVG for Hero */
function heroCloudsSvg() {
  return `<svg class="hero-clouds-bg" viewBox="0 0 800 300" preserveAspectRatio="none" aria-hidden="true">
    <path d="M50 70c0-14 14-24 28-20 8-14 30-14 38 0 14-4 28 6 28 20H50z" fill="#FFFDF8"/>
    <path d="M580 55c0-12 12-20 24-16 6-12 24-12 30 0 12-4 24 4 24 16h-78z" fill="#FFFDF8"/>
    <path d="M320 240c0-14 14-24 28-20 8-14 30-14 38 0 14-4 28 6 28 20h-94z" fill="#FFFDF8"/>
    <circle cx="440" cy="48" r="10" fill="#FFFDF8"/>
    <circle cx="710" cy="220" r="14" fill="#FFFDF8"/>
  </svg>`;
}

/* Hand-drawn compact radical pictograms */
function radicalPictogram(radId, glyph) {
  const pics = {
    9:   '<circle cx="24" cy="11" r="4.5" fill="#FFE066"/><path d="M24 17v13M24 22l-8 14M24 22l8 14"/>',
    30:  '<rect x="11" y="13" width="26" height="22" rx="6" fill="#FFE1DC"/>',
    31:  '<rect x="8" y="8" width="32" height="32" rx="5" fill="#FFF5C2"/><rect x="16" y="16" width="16" height="16" rx="3" fill="#FFFDF8"/>',
    38:  '<circle cx="24" cy="12" r="5" fill="#FFB58A"/><path d="M16 37c2-11 6-17 8-17s6 6 8 17M13 24h22"/>',
    61:  '<path d="M24 38C13 30 9 23 11 16c2-5 9-6 13 0 4-6 11-5 13 0 2 7-2 14-13 22z" fill="#EF5B4C"/>',
    64:  '<path d="M16 39V22m5 17V14m5 25V12m5 27V16m5 23V24" stroke-linecap="round"/><rect x="14" y="27" width="22" height="12" rx="5" fill="#FFE066"/>',
    72:  '<circle cx="24" cy="24" r="11" fill="#FFE066"/><path d="M24 6v4M24 38v4M6 24h4M38 24h4"/>',
    74:  '<path d="M31 11a14 14 0 1 0 0 26 11 11 0 1 1 0-26z" fill="#FFE066"/>',
    75:  '<path d="M24 41V24" stroke-width="3.5"/><circle cx="24" cy="18" r="11" fill="#7ED39B"/>',
    85:  '<path d="M24 9c7 11 12 17 12 22a12 12 0 1 1-24 0c0-5 5-11 12-22z" fill="#79C7E3"/>',
    86:  '<path d="M24 8c5 8 11 12 11 20a11 11 0 1 1-22 0c0-5 3-10 6-13 .5 3 2 5 4 5-1-4-1-8 1-12z" fill="#EF5B4C"/>',
    140: '<path d="M16 38c0-10-2-18-7-22 7 1 11 7 11 15M32 38c0-10 2-18 7-22-7 1-11 7-11 15M24 38V14" stroke="#2E9456"/>',
    149: '<path d="M9 12h30a4 4 0 0 1 4 4v14a4 4 0 0 1-4 4H20l-9 6v-6H9a4 4 0 0 1-4-4V16a4 4 0 0 1 4-4z" fill="#DCF3FB"/>'
  };
  if (pics[radId]) {
    return `<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="#231F20" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${pics[radId]}</svg>`;
  }
  return `<span class="zh" style="font-size:1.9rem">${esc(glyph || '字')}</span>`;
}
