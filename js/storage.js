/* ==========================================================================
   STORAGE.JS — 100% Backward-Compatible State, LocalStorage, Audio & Helpers
   Preserves exact key `tieubao.v5.(local|share)` + v4 migration + export/import
   ========================================================================== */

const $ = id => document.getElementById(id);
const all = DATA.flatMap(d => d.words);
const byId = Object.fromEntries(all.map(w => [w[3], w]));
const storage = 'tieubao.v5.' + (LIB ? 'local' : 'share');
const themeKey = 'tieubao.theme.v1';

const esc = s => String(s ?? '')
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const blank = (name = 'Bạn học') => ({
  pace: 6,
  name,
  done: {},
  text: {},
  bad: [],
  scores: {},
  last: 1,
  step: 0
});

let db = { profiles: [blank()], index: 0 };
let old = null;
try {
  db = JSON.parse(localStorage.getItem(storage)) || db;
  if (LIB) old = JSON.parse(localStorage.getItem('hsk90.vi.3'));
} catch {}

let u = db.profiles[db.index] || db.profiles[0];
let n, d, f, level, step, parts, writer, currentSound, notice, waitB;

function toast(t) {
  clearTimeout(notice);
  const el = $('toast');
  if (!el) return;
  el.textContent = t;
  notice = setTimeout(() => { el.textContent = ''; }, 3800);
}

function save() {
  try {
    localStorage.setItem(storage, JSON.stringify(db));
  } catch {
    toast('Không lưu được vào trình duyệt. Hãy xuất tiến độ trong Hồ sơ.');
  }
}

/* Theme Persistence (Giấy Dó ↔ Đêm Trăng) */
function isMoonlit() {
  return document.documentElement.getAttribute('data-theme') === 'moonlit';
}
function applyTheme(mode) {
  if (mode === 'moonlit') document.documentElement.setAttribute('data-theme', 'moonlit');
  else document.documentElement.removeAttribute('data-theme');
  try { localStorage.setItem(themeKey, mode); } catch {}
  syncThemeButtons();
}
function toggleTheme() {
  applyTheme(isMoonlit() ? 'paper' : 'moonlit');
  toast(isMoonlit() ? 'Chế độ Đêm Trăng — dịu mắt khi học tối' : 'Chế độ Giấy Dó — ánh sáng ban ngày');
}
function syncThemeButtons() {
  const moon = isMoonlit();
  const navBtn = $('themeBtn');
  if (navBtn) {
    navBtn.innerHTML = themeGlyph(moon) + '<span>' + (moon ? 'Giấy dó' : 'Đêm trăng') + '</span>';
    navBtn.setAttribute('aria-label', moon ? 'Chuyển sang giao diện Giấy dó' : 'Chuyển sang giao diện Đêm trăng');
  }
  const skyBtn = $('heroSunBtn');
  if (skyBtn) {
    skyBtn.innerHTML = sunMoonDisc(moon);
    skyBtn.setAttribute('title', moon ? 'Đang ở Đêm Trăng — bấm đổi sang Giấy Dó' : 'Đang ở Giấy Dó — bấm đổi sang Đêm Trăng');
    skyBtn.setAttribute('aria-label', moon ? 'Đổi sang Giấy Dó' : 'Đổi sang Đêm Trăng');
  }
}

/* Restore saved theme on boot */
try {
  const savedTheme = localStorage.getItem(themeKey);
  if (savedTheme === 'moonlit') document.documentElement.setAttribute('data-theme', 'moonlit');
} catch {}

/* UI Helper Builders */
function btn(t, act, c = '', extra = '') {
  return `<button type="button" class="${c}" onclick="${esc(act)}" ${extra}>${t}</button>`;
}
function link(t, url) {
  return `<a target="_blank" rel="noopener noreferrer" href="${esc(url)}">${t}</a>`;
}
function drive(t, id, folder = false) {
  return link(t, 'https://drive.google.com/' + (folder ? 'drive/folders/' : 'file/d/') + id + (folder ? '' : '/view'));
}
function fileHref(id) {
  return 'https://drive.google.com/file/d/' + id + '/view';
}
function sound(s, label = '') {
  return `<button type="button" class="sound" onclick="${esc('speak(' + JSON.stringify(s) + ', 0.85, this)')}" aria-label="Nghe ${esc(s)}" title="Nghe phát âm">${ic('sound')}${label ? '<span>' + label + '</span>' : ''}</button>`;
}
function details(t, b, open = false) {
  return `<details class="fold"${open ? ' open' : ''}><summary>${t}</summary><div class="fold-body">${b}</div></details>`;
}
function field(k, h, rows = 3) {
  const a = n + ':' + k;
  return `<textarea rows="${rows}" aria-label="${esc(h)}" placeholder="${esc(h)}" oninput="u.text['${a}']=this.value;save()">${esc(u.text[a])}</textarea>`;
}

/* Speech & Pinyin Audio Engine */
function speak(t, speed = 0.84, el = null) {
  if (!window.speechSynthesis) return toast('Thiết bị chưa có giọng đọc tiếng Trung.');
  if (currentSound) currentSound.pause();
  speechSynthesis.cancel();
  const s = new SpeechSynthesisUtterance(t);
  s.lang = 'zh-CN';
  s.rate = speed;
  const v = speechSynthesis.getVoices().find(x => /^zh[-_]CN/i.test(x.lang));
  if (v) s.voice = v;
  if (el) {
    el.classList.add('speaking');
    s.onend = () => el.classList.remove('speaking');
  }
  s.onerror = e => {
    if (el) el.classList.remove('speaking');
    if (!['canceled', 'interrupted'].includes(e.error)) {
      toast('Hãy bật giọng Quan thoại (zh-CN) trên thiết bị hoặc dùng mẫu Pinyin.');
    }
  };
  speechSynthesis.speak(s);
}

const toneSet = 'āáǎà ēéěè īíǐì ōóǒò ūúǔù ǖǘǚǜ'.split(' ');
function tone(k) {
  const s = k.slice(0, -1).replace('v', 'ü');
  const m = +k.at(-1);
  const i = s.includes('a') ? s.indexOf('a')
    : s.includes('e') ? s.indexOf('e')
    : s.includes('ou') ? s.indexOf('o')
    : Math.max(...[...'iouü'].map(c => s.lastIndexOf(c)));
  return s.slice(0, i) + toneSet['aeiouü'.indexOf(s[i])][m - 1] + s.slice(i + 1);
}

function play(k) {
  if (currentSound) currentSound.pause();
  window.speechSynthesis?.cancel();
  if (!SOUNDS[k]) return toast('Không tìm thấy âm thanh mẫu.');
  currentSound = new Audio('data:audio/mpeg;base64,' + SOUNDS[k]);
  currentSound.play().catch(() => toast('Hãy bấm nghe lại.'));
}

function keys(ks) {
  return `<div class="listen-grid">${ks.map(k => btn(`<span class="pinyin">${tone(k)}</span> ${ic('sound')}`, `play('${k}')`)).join('')}</div>`;
}

function shuffle(a) {
  a = [...a];
  for (let j = a.length - 1; j > 0; j--) {
    const i = Math.floor(Math.random() * (j + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* External Learning Sources (Preserved 100% verbatim) */
const source = {
  yo: ['Yoyo Chinese · Pinyin 01', 'q2hrlAGewvY'],
  sw: ['Sweden · Khẩu hình', 'U_e5R3Czt1E'],
  retro: ['Yoyo Chinese · zh ch sh r', '-quzRI-ha6M'],
  yang: ['Yangdexin · Quy tắc phát âm', 'aLB3FWzZEO8'],
  rad: ['Yangdexin · Ôn bộ thủ', '_Ronch-okh4'],
  p1: ['Panda Studio · Một ngày', 'FjF8beCbN-E'],
  p2: ['Panda Studio · Cuối tuần', '9oR7gEIr-TA'],
  p3: ['Panda Studio · Dì của tôi', 'v24Yq-muNss'],
  exam: ['Panda Studio · Kiểm tra', '_0OIKKsKfWY'],
  pairs: ['Yoyo · Cặp thanh', 'https://yoyochinese.com/chinese-learning-tools/tone-pairs'],
  chart: ['Yoyo · Bảng Pinyin', 'https://yoyochinese.com/chinese-learning-tools/download/Free-Downloadable-Pinyin-Chart?type=Pronunciation'],
  grid: ['Hanzi Writer', 'https://hanziwriter.org/'],
  voc: ['Vocapy', 'https://vocapy.com/'],
  cti: ['CTI · Đề mẫu', 'https://www.chinesetest.cn/HSK/3'],
  oral: ['CTI · Thi nói', 'https://www.chinesetest.cn/HSKK/1'],
  mock: ['Đề luyện cấp 3', 'https://www.blcup.com/PInfo/index/14374']
};

function src(...ids) {
  return `<div class="links">${ids.map(i => link(source[i][0], source[i][1].startsWith('https') ? source[i][1] : 'https://www.youtube.com/watch?v=' + source[i][1])).join('')}</div>`;
}

/* Legacy v4 -> v5 Migration & Pace Regrouping (100% preserved) */
function transfer(p) {
  const q = blank(p.name);
  q.pace = 5;
  q.bad = p.bad || [];
  for (const [k, v] of Object.entries(p.text || {})) {
    const [day, key] = k.split(':');
    if (+day >= 13) q.text[(day <= 84 ? day - 11 : day) + ':' + key] = v;
    else q.text['1:old' + day + '_' + key] = v;
  }
  for (const [k, v] of Object.entries(p.done || {})) {
    const [day, j] = k.split('-');
    if (+day >= 13) q.done[day <= 84 ? (day - 11) + '-' + (+j + 1) : k] = v;
  }
  if (p.last >= 13) { q.last = p.last <= 84 ? p.last - 11 : p.last; q.step = 0; }
  if (p.last >= 13 || LIB) for (let i = 0; i < 4; i++) q.done['1-' + i] = true;
  if (LIB && q.last === 1) q.last = 2;
  return q;
}

function regroup(p) {
  if (p.pace === 6) return;
  for (let i = 2; i <= 73; i++) {
    const a = [2, 5, 3, 6].map(k => p.done[i + '-' + k]);
    for (let k = 0; k < 7; k++) delete p.done[i + '-' + k];
    a.forEach((x, j) => { if (x) p.done[i + '-' + j] = true; });
  }
  if (p.last >= 2 && p.last <= 73) p.step = [0, 0, 0, 2, 3, 1, 3][p.step] || 0;
  p.pace = 6;
}

let fresh = true;
try {
  fresh = !localStorage.getItem(storage);
  const prev = JSON.parse(localStorage.getItem(storage.replace('v5', 'v4')) || 'null');
  if (fresh && prev?.profiles?.length) {
    db.profiles = prev.profiles.map(transfer);
    db.index = prev.index;
    u = db.profiles[db.index];
    fresh = false;
  }
} catch {}
db.profiles.forEach(regroup);

/* Profile Management & JSON Backup */
function change(i) {
  db.index = i;
  u = db.profiles[i];
  save();
  go(u.last, u.step);
  toast('Đã chuyển sang hồ sơ ' + u.name);
}
function addProfile() {
  const input = $('username');
  const t = input?.value.trim();
  if (!t) return input?.focus();
  db.profiles.push(blank(t));
  change(db.profiles.length - 1);
}
function renameMe() {
  const input = $('username');
  const t = input?.value.trim();
  if (t) {
    u.name = t;
    save();
    go(n, step);
    toast('Đã đổi tên thành ' + t);
  }
}
function exportMe(legacy = false) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(legacy ? old : u, null, 2)], { type: 'application/json' }));
  a.download = legacy ? 'hsk-cu.json' : 'tieu-bao-ngay-' + n + '.json';
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  toast('Đã xuất tệp sao lưu tiến độ.');
}
async function importMe(el) {
  try {
    const p = JSON.parse(await el.files[0].text());
    if (!Number.isInteger(p.last) || p.last < 1 || p.last > 90 || typeof p.name !== 'string' || !p.text || !p.done || !Array.isArray(p.bad)) {
      throw Error();
    }
    const clean = blank(p.name.slice(0, 28));
    clean.last = p.last;
    clean.step = Number.isInteger(p.step) ? p.step : 0;
    clean.bad = p.bad.filter(v => Number.isInteger(v) && byId[v]);
    for (const [k, v] of Object.entries(p.text)) {
      if (/^\d+:\w+$/.test(k) && typeof v === 'string') clean.text[k] = v;
    }
    for (const [k, v] of Object.entries(p.done)) {
      if (/^\d+-\d+$/.test(k) && v === true) clean.done[k] = v;
    }
    for (const [k, v] of Object.entries(p.scores || {})) {
      if (/^\d+\w+$/.test(k) && Array.isArray(v) && v.every(Number.isInteger)) clean.scores[k] = v;
    }
    const next = p.pace >= 5 ? clean : transfer(clean);
    next.pace = p.pace;
    regroup(next);
    db.profiles.push(next);
    change(db.profiles.length - 1);
    toast('Đã nhập hồ sơ ' + next.name + ' thành công!');
  } catch {
    toast('Không đọc được tệp sao lưu Tiểu Bao.');
  }
}

/* Toggle Hard Word (adds/removes from u.bad for Spaced Repetition) */
function toggleHardWord(wordId, el) {
  const idx = u.bad.indexOf(wordId);
  if (idx >= 0) {
    u.bad.splice(idx, 1);
    toast('Đã bỏ đánh dấu từ khó.');
  } else {
    u.bad.push(wordId);
    toast('Đã thêm vào sổ Từ cần ôn.');
  }
  save();
  if (el) {
    const hard = u.bad.includes(wordId);
    el.classList.toggle('is-hard', hard);
    el.innerHTML = (hard ? '★ Đã lưu ôn' : '☆ Lưu từ khó');
  }
}
