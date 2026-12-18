/* ==========================================================================
   INK-ART.JS — Custom Hand-Drawn Ink Icons, Tiểu Bao 8-Pose Character System,
   Architectural Dividers, BambooRuler, Carved Seals & Zero-Emoji Radical Art
   ========================================================================== */

const INK_PATHS = {
  book: 'M12 6.5C8 4 4 4.5 2.5 5.5V19.5C5 18.2 9 18.5 12 20.5C15 18.5 19 18.2 21.5 19.5V5.5C20 4.5 16 4 12 6.5ZM12 6.5V20.5',
  scroll: 'M6 5H18V19H6ZM4 4.5H20M4 19.5H20M9.5 9V15M14.5 9V14',
  cal: 'M4 6H20V20H4ZM8 3.5V7.5M16 3.5V7.5M4 10.5H20M8 14.5H9.5M12 14.5H13.5M16 14.5H17.5M8 17.5H9.5M12 17.5H13.5',
  radical: 'M4 5H20M12 5V20M7 10.5H17M8 10.5L6.5 17M16 10.5L17.5 17',
  cards: 'M6 7H4V20H16V18M8 4H20V16H8ZM11 8.5H17M11 12H15',
  folder: 'M3 6.5H10L12 9H21V19.5H3ZM3 11H21',
  pen: 'M4 19.5L6 14.5L16.5 4C17.8 2.8 19.5 4.5 18.3 5.8L7.8 16.3L4 19.5ZM14.5 6L17.5 9M12.5 20H20.5',
  sound: 'M3.5 9.5H7.5L12.5 5.5V18.5L7.5 14.5H3.5ZM16 9.2C17.8 10.8 17.8 13.2 16 14.8M18.8 6.5C22.2 9.5 22.2 14.5 18.8 17.5',
  right: 'M5 12H19M13.5 6.5L19 12L13.5 17.5',
  left: 'M15.5 6.5L9.5 12L15.5 17.5',
  next: 'M9 6.5L15 12L9 17.5',
  down: 'M6.5 9L12 15L17.5 9',
  close: 'M5.5 5.5L18.5 18.5M18.5 5.5L5.5 18.5',
  star: 'M12 3.2L14.5 9L20.8 9.6L16 13.8L17.4 20L12 16.7L6.6 20L8 13.8L3.2 9.6L9.5 9Z',
  download: 'M12 4V15M7.5 11L12 15.5L16.5 11M4.5 19.5H19.5',
  flip: 'M4.5 11A7.5 7.5 0 0 1 18.2 7M19.5 4.5V8H16M19.5 13A7.5 7.5 0 0 1 5.8 17M4.5 19.5V16H8',
  search: 'M10.5 17A6.5 6.5 0 1 0 10.5 4A6.5 6.5 0 0 0 10.5 17ZM15.5 15.5L20 20',
  check: 'M5 12.5L9.5 17L19 7',
  spark: 'M12 3V21M3 12H21M6.5 6.5L17.5 17.5M17.5 6.5L6.5 17.5'
};

function ic(k, cls = '') {
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${INK_PATHS[k] || INK_PATHS.book}"/></svg>`;
}

function themeGlyph(isMoonlit) {
  if (isMoonlit) {
    return `<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.8" fill="var(--ochre)" fill-opacity="0.55" stroke="currentColor" stroke-width="1.35"/>
      <path d="M12 3V5.5M12 18.5V21M3 12H5.5M18.5 12H21M5.6 5.6L7.4 7.4M16.6 16.6L18.4 18.4M18.4 5.6L16.6 7.4M7.4 16.6L5.6 18.4" stroke="currentColor" stroke-width="1.25" stroke-linecap="round"/>
    </svg>`;
  }
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M18.5 14.5A7 7 0 0 1 9.5 5.5A7.2 7.2 0 1 0 18.5 14.5Z" fill="var(--indigo)" fill-opacity="0.28" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/>
  </svg>`;
}

/* Interactive Sun / Moon Sky Disc (inspired by design-watercolor-scroll) */
function sunMoonDisc(isMoonlit) {
  if (isMoonlit) {
    return `<svg width="46" height="46" viewBox="0 0 56 56" fill="none" aria-hidden="true">
      <circle cx="28" cy="28" r="21" fill="var(--indigo)" fill-opacity="0.16" stroke="var(--mist)" stroke-width="1" stroke-dasharray="3 3"/>
      <path d="M35 33A12 12 0 0 1 21 17A12.5 12.5 0 1 0 35 33Z" fill="var(--ochre)" fill-opacity="0.82" stroke="var(--ink)" stroke-width="1.3" stroke-linejoin="round"/>
      <circle cx="38" cy="16" r="1.4" fill="var(--ochre)"/>
      <circle cx="42" cy="22" r="1" fill="var(--mist)"/>
    </svg>`;
  }
  return `<svg width="46" height="46" viewBox="0 0 56 56" fill="none" aria-hidden="true">
    <circle cx="28" cy="28" r="18" fill="var(--ochre)" fill-opacity="0.58" style="filter:url(#ink-bleed)"/>
    <circle cx="28" cy="28" r="14.5" fill="var(--ochre)" fill-opacity="0.72" stroke="var(--cinnabar)" stroke-opacity="0.45" stroke-width="1"/>
  </svg>`;
}

/* ==========================================================================
   TIỂU BAO (小包) — 8-POSE HAND-DRAWN INK-AND-WATERCOLOR CHARACTER SYSTEM
   Cohesive panda-dumpling scholar matching tieubao-hero.webp!
   Moods: 'read' | 'brush' | 'happy' | 'encourage' | 'think' | 'listen' | 'review' | 'sleep'
   ========================================================================== */
function baoPose(mood = 'read', size = 68) {
  const ears = `
    <circle cx="24" cy="26" r="9.5" fill="var(--ink)" fill-opacity="0.88" stroke="var(--ink)" stroke-width="2"/>
    <circle cx="76" cy="26" r="9.5" fill="var(--ink)" fill-opacity="0.88" stroke="var(--ink)" stroke-width="2"/>`;
  const head = `
    <path d="M16 56C14 34 31 23 41 21L46 15C48 13 50 16 51 14C53 12 56 16 58 21C71 23 86 35 84 57C82 81 18 82 16 56Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.3" stroke-linejoin="round"/>
    <path d="M44 21L47 26M51 17V25M57 21L54 26" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/>
    <ellipse cx="29" cy="59" rx="6.5" ry="3.8" fill="var(--lotus)" fill-opacity="0.65"/>
    <ellipse cx="71" cy="59" rx="6.5" ry="3.8" fill="var(--lotus)" fill-opacity="0.65"/>`;

  let eyes = `
    <ellipse cx="36" cy="49" rx="8.5" ry="10" transform="rotate(20 36 49)" fill="var(--ink)" fill-opacity="0.85"/>
    <ellipse cx="64" cy="49" rx="8.5" ry="10" transform="rotate(-20 64 49)" fill="var(--ink)" fill-opacity="0.85"/>
    <circle cx="38" cy="47" r="2.2" fill="var(--paper)"/>
    <circle cx="62" cy="47" r="2.2" fill="var(--paper)"/>
    <path d="M47 54H53M45 58Q50 63 55 58" stroke="var(--ink)" stroke-width="1.9" stroke-linecap="round" fill="none"/>`;

  let prop = '';

  if (mood === 'happy') {
    eyes = `
      <ellipse cx="36" cy="49" rx="8.5" ry="9.5" transform="rotate(20 36 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <ellipse cx="64" cy="49" rx="8.5" ry="9.5" transform="rotate(-20 64 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <path d="M32 49Q36 44 40 49M60 49Q64 44 68 49" stroke="var(--paper)" stroke-width="2.1" stroke-linecap="round" fill="none"/>
      <path d="M44 56Q50 65 56 56Z" fill="var(--cinnabar)" fill-opacity="0.8" stroke="var(--ink)" stroke-width="1.6"/>`;
    prop = `
      <rect x="76" y="64" width="15" height="15" rx="1" fill="var(--cinnabar)" stroke="var(--ink)" stroke-width="1.7" transform="rotate(10 83 71)"/>
      <path d="M80 71H87M83.5 67.5V74.5" stroke="var(--paper)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M12 18L14 13L16 18L21 20L16 22L14 27L12 22L7 20Z" fill="var(--ochre)" stroke="var(--ink)" stroke-width="1.1"/>
      <circle cx="88" cy="18" r="3" fill="var(--lotus)" stroke="var(--ink)" stroke-width="1.1"/>`;
  } else if (mood === 'encourage') {
    eyes = `
      <ellipse cx="36" cy="49" rx="8.5" ry="9.5" transform="rotate(18 36 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <ellipse cx="64" cy="49" rx="8.5" ry="9.5" transform="rotate(-18 64 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <circle cx="38" cy="47" r="2.3" fill="var(--paper)"/>
      <circle cx="62" cy="47" r="2.3" fill="var(--paper)"/>
      <path d="M47 58Q50 55 53 58" stroke="var(--ink)" stroke-width="1.9" stroke-linecap="round" fill="none"/>`;
    prop = `
      <ellipse cx="78" cy="74" rx="13" ry="9.5" fill="var(--paper-deep)" stroke="var(--ink)" stroke-width="1.8"/>
      <path d="M74 66Q78 70 82 66" stroke="var(--ink)" stroke-width="1.4" fill="none"/>
      <path d="M14 28Q18 22 22 28" stroke="var(--ochre)" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  } else if (mood === 'brush') {
    prop = `
      <path d="M64 78L88 52" stroke="var(--ochre)" stroke-width="4.2" stroke-linecap="round"/>
      <path d="M64 78L88 52" stroke="var(--ink)" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M88 52C92 47 95 49 91 55Z" fill="var(--ink)"/>
      <ellipse cx="26" cy="80" rx="12" ry="5" fill="var(--indigo)" fill-opacity="0.35" stroke="var(--ink)" stroke-width="1.6"/>`;
  } else if (mood === 'think') {
    eyes = `
      <ellipse cx="36" cy="49" rx="8.5" ry="9.5" transform="rotate(20 36 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <ellipse cx="64" cy="49" rx="8.5" ry="9.5" transform="rotate(-20 64 49)" fill="var(--ink)" fill-opacity="0.85"/>
      <circle cx="39" cy="46" r="2.2" fill="var(--paper)"/>
      <circle cx="65" cy="46" r="2.2" fill="var(--paper)"/>
      <circle cx="50" cy="58" r="2.6" fill="none" stroke="var(--ink)" stroke-width="1.8"/>`;
    prop = `
      <circle cx="77" cy="67" r="11" fill="var(--mist)" fill-opacity="0.35" stroke="var(--indigo)" stroke-width="2.2"/>
      <path d="M85 75L93 84" stroke="var(--ink)" stroke-width="3" stroke-linecap="round"/>`;
  } else if (mood === 'listen') {
    prop = `
      <path d="M15 47C15 16 85 16 85 47" stroke="var(--indigo)" stroke-width="3.2" fill="none" stroke-linecap="round"/>
      <rect x="9" y="42" width="9" height="17" rx="3" fill="var(--willow)" stroke="var(--ink)" stroke-width="1.8"/>
      <rect x="82" y="42" width="9" height="17" rx="3" fill="var(--willow)" stroke="var(--ink)" stroke-width="1.8"/>`;
  } else if (mood === 'sleep') {
    eyes = `
      <ellipse cx="36" cy="50" rx="8.5" ry="9" transform="rotate(20 36 50)" fill="var(--ink)" fill-opacity="0.8"/>
      <ellipse cx="64" cy="50" rx="8.5" ry="9" transform="rotate(-20 64 50)" fill="var(--ink)" fill-opacity="0.8"/>
      <path d="M31 50Q36 54 41 50M59 50Q64 54 69 50" stroke="var(--paper)" stroke-width="1.9" stroke-linecap="round" fill="none"/>
      <path d="M47 59H53" stroke="var(--ink)" stroke-width="1.6" stroke-linecap="round"/>`;
    prop = `
      <path d="M77 20H84L77 27H84" stroke="var(--indigo)" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`;
  } else if (mood === 'review') {
    prop = `
      <rect x="24" y="70" width="52" height="14" rx="1" fill="var(--indigo)" fill-opacity="0.28" stroke="var(--ink)" stroke-width="1.8"/>
      <path d="M50 70V84" stroke="var(--ink)" stroke-width="1.5"/>`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 100 94" fill="none" aria-hidden="true" style="flex-shrink:0">
    <g style="filter:url(#hand-wobble)">${ears}${head}${eyes}${prop}</g>
  </svg>`;
}

/* ==========================================================================
   DESIGN-WATERCOLOR-SCROLL STRUCTURAL PRIMITIVES
   ========================================================================== */
function sealHtml(hanzi, title = '', variant = '', size = '') {
  const cls = ['seal', variant, size].filter(Boolean).join(' ');
  return `<span class="${cls}" title="${esc(title)}" aria-label="${esc(title || hanzi)}">${hanzi}</span>`;
}

function bambooRuler(label, current, total, unitLabel = '') {
  const pct = total > 0 ? Math.min(100, Math.round((current / total) * 100)) : 0;
  const ticks = Array.from({ length: 21 }, () => '<span></span>').join('');
  return `<div class="bamboo-ruler">
    <div class="bamboo-ruler-head">
      <span class="mono-cap">${esc(label)}</span>
      <span class="mono-cap tabular-nums" style="color:var(--ink)">${current} / ${total}${unitLabel ? ' ' + esc(unitLabel) : ''} (${pct}%)</span>
    </div>
    <div class="bamboo-ruler-track" role="progressbar" aria-valuenow="${current}" aria-valuemin="0" aria-valuemax="${total}">
      <div class="bamboo-ruler-fill" style="width:${pct}%"></div>
      <div class="bamboo-ruler-ticks">${ticks}</div>
    </div>
  </div>`;
}

function pagodaDivider(hanzi = '學', tip = 'Học tập') {
  return `<div class="pagoda-divider" aria-hidden="true">
    <svg viewBox="0 0 300 14" preserveAspectRatio="none" fill="none">
      <path d="M0 10H240L256 4H300" stroke="currentColor" stroke-width="1"/>
    </svg>
    ${sealHtml(hanzi, tip, 'seal-outline', 'seal-sm')}
    <svg viewBox="0 0 300 14" preserveAspectRatio="none" fill="none">
      <path d="M0 4H44L60 10H300" stroke="currentColor" stroke-width="1"/>
    </svg>
  </div>`;
}

function engravedFooterSvg() {
  return `<svg aria-hidden="true" viewBox="0 0 1160 54" fill="none" preserveAspectRatio="none" style="width:100%;height:42px;display:block;color:var(--paper-edge);margin-bottom:10px">
    <path d="M0 46 Q110 14 220 34 T460 22 T710 34 T940 16 T1160 40" stroke="currentColor" stroke-width="1"/>
    <path d="M30 49 Q135 24 245 40 T485 30 T735 40 T965 25 T1145 45" stroke="currentColor" stroke-width="0.7" stroke-opacity="0.75"/>
    <path d="M0 51 H1160" stroke="var(--indigo)" stroke-opacity="0.28" stroke-width="1.4"/>
  </svg>`;
}

/* ==========================================================================
   ZERO-EMOJI RADICAL INK PICTOGRAMS
   Replaces jarring OS emojis in 214 Radicals with hand-drawn mineral-pigment
   ink illustrations for core radicals, and a calligraphic seal emblem for others!
   ========================================================================== */
function radicalPictogram(radicalId, fallbackGlyph = '') {
  const scenes = {
    9:  '<circle cx="48" cy="24" r="13" fill="var(--lotus)" fill-opacity="0.55" stroke="var(--ink)" stroke-width="2.2"/><path d="M35 42C39 36 57 36 61 42L68 62L60 66L55 54L58 84H49L48 64L47 84H38L41 54L36 66L28 62Z" fill="var(--indigo)" fill-opacity="0.28" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>',
    30: '<path d="M16 46Q48 18 80 46Q48 80 16 46Z" fill="var(--cinnabar)" fill-opacity="0.26" stroke="var(--ink)" stroke-width="2.2"/><path d="M24 46Q48 40 72 46Q48 58 24 46Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.6"/>',
    31: '<rect x="18" y="18" width="60" height="60" fill="var(--ochre)" fill-opacity="0.18" stroke="var(--ink)" stroke-width="2.4"/><rect x="30" y="30" width="36" height="36" fill="none" stroke="var(--indigo)" stroke-width="1.5" stroke-dasharray="4 3"/>',
    32: '<path d="M14 74H82M48 22V74M28 48H68" stroke="var(--ink)" stroke-width="2.6" stroke-linecap="round"/><path d="M20 74Q34 60 48 66Q62 60 76 74Z" fill="var(--ochre)" fill-opacity="0.45"/>',
    38: '<circle cx="48" cy="26" r="12" fill="var(--lotus)" fill-opacity="0.55" stroke="var(--ink)" stroke-width="2.1"/><path d="M40 16C43 9 53 9 56 16" stroke="var(--ink)" stroke-width="2" fill="none"/><path d="M32 78L40 42H56L64 78Z" fill="var(--cinnabar)" fill-opacity="0.25" stroke="var(--ink)" stroke-width="2.1" stroke-linejoin="round"/>',
    39: '<circle cx="48" cy="28" r="13" fill="var(--lotus)" fill-opacity="0.45" stroke="var(--ink)" stroke-width="2.1"/><path d="M32 50H64M48 41V78Q48 84 40 82" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/>',
    40: '<path d="M14 44L48 16L82 44" stroke="var(--cinnabar)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M24 44V78H72V44" fill="var(--ochre)" fill-opacity="0.22" stroke="var(--ink)" stroke-width="2.1"/><rect x="41" y="54" width="14" height="24" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.8"/>',
    46: '<path d="M10 78L34 32L48 54L64 18L86 78Z" fill="var(--willow)" fill-opacity="0.34" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M56 36L64 18L72 36L64 31Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="1.4"/>',
    61: '<path d="M48 78C18 58 14 32 30 22C40 16 48 27 48 33C48 27 56 16 66 22C82 32 78 58 48 78Z" fill="var(--cinnabar)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>',
    64: '<path d="M32 78V44C32 38 38 38 38 44V32C38 26 44 26 44 32V28C44 22 50 22 50 28V32C50 26 56 26 56 32V44C56 38 64 40 64 48V64C64 74 56 78 48 78Z" fill="var(--ochre)" fill-opacity="0.35" stroke="var(--ink)" stroke-width="2.1" stroke-linejoin="round"/>',
    72: '<circle cx="48" cy="48" r="22" fill="var(--ochre)" fill-opacity="0.58" stroke="var(--ink)" stroke-width="2.2"/><path d="M48 12V20M48 76V84M12 48H20M76 48H84M22 22L28 28M68 68L74 74M74 22L68 28M28 68L22 74" stroke="var(--cinnabar)" stroke-width="2" stroke-linecap="round"/>',
    74: '<path d="M62 16A32 32 0 1 0 80 68A25 25 0 0 1 62 16Z" fill="var(--ochre)" fill-opacity="0.52" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/>',
    75: '<path d="M43 84L45 48H51L53 84Z" fill="var(--ochre)" fill-opacity="0.55" stroke="var(--ink)" stroke-width="2"/><path d="M48 14C30 16 20 32 24 48C28 60 68 60 72 48C76 32 66 16 48 14Z" fill="var(--willow)" fill-opacity="0.45" stroke="var(--ink)" stroke-width="2.2"/>',
    85: '<path d="M48 12C40 28 22 44 22 60A26 26 0 0 0 74 60C74 44 56 28 48 12Z" fill="var(--indigo)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="2.2"/><path d="M34 56Q35 46 43 38" stroke="var(--paper)" stroke-width="2.5" stroke-linecap="round"/>',
    86: '<path d="M48 12C58 28 74 40 70 62C68 74 58 82 48 82C36 82 26 72 26 58C26 42 38 30 48 12Z" fill="var(--cinnabar)" fill-opacity="0.38" stroke="var(--ink)" stroke-width="2.2"/><path d="M48 44C54 54 56 66 48 74C40 66 42 54 48 44Z" fill="var(--ochre)" fill-opacity="0.72"/>',
    109:'<path d="M10 48Q48 16 86 48Q48 80 10 48Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="2.2"/><circle cx="48" cy="48" r="14" fill="var(--indigo)" fill-opacity="0.38" stroke="var(--ink)" stroke-width="2"/><circle cx="48" cy="48" r="6" fill="var(--ink)"/>',
    118:'<path d="M36 16V80M60 16V80M32 36H40M32 58H40M56 32H64M56 54H64" stroke="var(--willow)" stroke-width="3.2" stroke-linecap="round"/><path d="M36 30L20 20M60 28L76 18M60 48L78 42" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>',
    130:'<path d="M28 20H68V76H28Z" fill="var(--lotus)" fill-opacity="0.38" stroke="var(--ink)" stroke-width="2.2"/><path d="M30 40H66M30 58H66" stroke="var(--cinnabar)" stroke-width="1.8"/>',
    140:'<path d="M48 46V80M18 80Q48 72 78 80" stroke="var(--ink)" stroke-width="2.2" stroke-linecap="round"/><path d="M46 54Q46 24 18 28Q18 54 46 54ZM50 46Q50 18 78 22Q78 48 50 46Z" fill="var(--willow)" fill-opacity="0.48" stroke="var(--ink)" stroke-width="2"/>',
    149:'<path d="M18 20H78V62H44L26 78V62H18Z" fill="var(--mist)" fill-opacity="0.35" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M30 35H66M30 48H54" stroke="var(--indigo)" stroke-width="2.2" stroke-linecap="round"/>',
    162:'<path d="M18 74C30 70 40 54 52 50C64 46 72 34 78 22" stroke="var(--indigo)" stroke-width="2.4" stroke-dasharray="5 4" stroke-linecap="round"/><circle cx="78" cy="22" r="5" fill="var(--cinnabar)"/>',
    167:'<path d="M22 68L32 34H64L74 68Z" fill="var(--ochre)" fill-opacity="0.5" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><path d="M36 48H60" stroke="var(--ink)" stroke-width="1.8"/>',
    184:'<path d="M20 48H76C74 68 62 76 48 76C34 76 22 68 20 48Z" fill="var(--willow)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="2.2"/><path d="M34 38Q32 28 38 22M48 36Q46 26 52 20M62 38Q60 28 66 22" stroke="var(--ink-soft)" stroke-width="1.8" stroke-linecap="round"/>',
    187:'<path d="M26 76V46C26 32 38 22 52 22L66 16L64 28L76 40L64 46V76" fill="var(--ochre)" fill-opacity="0.32" stroke="var(--ink)" stroke-width="2.2" stroke-linejoin="round"/><circle cx="58" cy="31" r="2.2" fill="var(--ink)"/>'
  };

  if (scenes[radicalId]) {
    return `<svg viewBox="0 0 96 96" width="84" height="84" fill="none" aria-hidden="true" style="display:block"><g style="filter:url(#hand-wobble)">${scenes[radicalId]}</g></svg>`;
  }

  /* Calligraphic specimen stamp for all other Kangxi radicals (100% authentic, zero OS emojis!) */
  const glyph = fallbackGlyph || (typeof BOS !== 'undefined' && BOS[radicalId - 1] ? BOS[radicalId - 1][0][0] : '字');
  return `<svg viewBox="0 0 96 96" width="84" height="84" fill="none" aria-hidden="true" style="display:block">
    <rect x="10" y="10" width="76" height="76" fill="var(--paper)" stroke="var(--paper-edge)" stroke-width="1.4"/>
    <line x1="48" y1="10" x2="48" y2="86" stroke="var(--paper-edge)" stroke-width="0.9" stroke-dasharray="3 3"/>
    <line x1="10" y1="48" x2="86" y2="48" stroke="var(--paper-edge)" stroke-width="0.9" stroke-dasharray="3 3"/>
    <text x="48" y="61" text-anchor="middle" font-family="var(--font-zh)" font-size="42" fill="var(--ink)">${esc(glyph)}</text>
    ${radicalId ? `<text x="78" y="23" text-anchor="end" font-family="var(--font-mono)" font-size="9" fill="var(--cinnabar)">#${radicalId}</text>` : ''}
  </svg>`;
}
