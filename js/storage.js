/* ==========================================================================
   STORAGE.JS — 100% Backward-Compatible State (`tieubao.v5.*`),
   Smart XP / Streak / Mastery Brain, Gentle Web-Audio Tactile SFX & Speech
   ========================================================================== */

const $ = id => document.getElementById(id);
const all = DATA.flatMap(d => d.words);
const byId = Object.fromEntries(all.map(w => [w[3], w]));
const storage = 'tieubao.v5.' + (LIB ? 'local' : 'share');
const themeKey = 'tieubao.theme.v1';
const sfxKey = 'tieubao.sfx.v1';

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
let n = 2, d, f, level, step, parts, writer, currentSound, notice, waitB;

function toast(t) {
  clearTimeout(notice);
  const el = $('toast');
  if (!el) return;
  el.textContent = t;
  notice = setTimeout(() => { el.textContent = ''; }, 3200);
}

function save() {
  try {
    localStorage.setItem(storage, JSON.stringify(db));
  } catch {
    toast('Không lưu được vào trình duyệt. Hãy xuất tiến độ trong Hồ sơ.');
  }
}

/* ==========================================================================
   SMART STATS & ADAPTIVE MASTERY ENGINE (Stored safely inside u.text!)
   ========================================================================== */
function getStats() {
  try {
    const raw = u.text['meta:stats'];
    if (raw) return Object.assign({ xp: 0, streak: 1, bestArcade: 0, lastDayStr: '', mastery: {} }, JSON.parse(raw));
  } catch {}
  return { xp: 0, streak: 1, bestArcade: 0, lastDayStr: '', mastery: {} };
}

function saveStats(st) {
  u.text['meta:stats'] = JSON.stringify(st);
  save();
  syncNavStats();
}

function awardXp(amount) {
  const st = getStats();
  st.xp = (st.xp || 0) + amount;
  const today = new Date().toISOString().slice(0, 10);
  if (st.lastDayStr && st.lastDayStr !== today) {
    const prev = new Date(st.lastDayStr);
    const diff = Math.round((new Date(today) - prev) / 86400000);
    st.streak = diff === 1 ? (st.streak || 1) + 1 : 1;
  }
  st.lastDayStr = today;
  saveStats(st);
  return st.xp;
}

function recordWordResult(wordId, isCorrect) {
  if (!wordId) return;
  const st = getStats();
  const cur = st.mastery[wordId] || 0;
  if (isCorrect) {
    st.mastery[wordId] = Math.min(3, cur + 1);
    if (st.mastery[wordId] >= 2) u.bad = u.bad.filter(x => x !== wordId);
  } else {
    st.mastery[wordId] = 0;
    if (!u.bad.includes(wordId)) u.bad.push(wordId);
  }
  saveStats(st);
}

function syncNavStats() {
  const st = getStats();
  const xpEl = $('navXp');
  if (xpEl) xpEl.innerHTML = `${ic('bao', 17)} <span>${st.xp || 0}</span>`;
  const prof = $('profile');
  if (prof) prof.innerHTML = `${baoAvatar('bao', 26)}<span>${esc(u.name)}</span>`;
}

/* ==========================================================================
   GENTLE TACTILE WEB-AUDIO SFX (Zero external audio files, 100% offline!)
   ========================================================================== */
let audioCtx = null;
let sfxMuted = false;
try { sfxMuted = localStorage.getItem(sfxKey) === 'off'; } catch {}

function toggleSfx() {
  sfxMuted = !sfxMuted;
  try { localStorage.setItem(sfxKey, sfxMuted ? 'off' : 'on'); } catch {}
  syncThemeButtons();
  if (!sfxMuted) playSfx('pop');
  toast(sfxMuted ? 'Đã tắt âm hiệu ứng' : 'Đã bật âm hiệu ứng vui nhộn');
}

function playSfx(type = 'pop') {
  if (sfxMuted) return;
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const tonePlay = (freq, dur, delay = 0, wave = 'sine', vol = 0.12) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + delay);
      gain.gain.setValueAtTime(0.001, now + delay);
      gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + delay);
      osc.stop(now + delay + dur + 0.02);
    };

    if (type === 'pop') {
      tonePlay(520, 0.08, 0, 'triangle', 0.1);
    } else if (type === 'ok') {
      tonePlay(523.25, 0.12, 0, 'triangle', 0.13);
      tonePlay(659.25, 0.16, 0.07, 'triangle', 0.13);
    } else if (type === 'combo') {
      tonePlay(587.33, 0.1, 0, 'triangle', 0.13);
      tonePlay(783.99, 0.12, 0.06, 'triangle', 0.13);
      tonePlay(1046.5, 0.2, 0.12, 'triangle', 0.14);
    } else if (type === 'err') {
      tonePlay(260, 0.14, 0, 'sawtooth', 0.06);
      tonePlay(210, 0.18, 0.08, 'sawtooth', 0.06);
    } else if (type === 'win') {
      [523.25, 659.25, 783.99, 1046.5].forEach((hz, i) => tonePlay(hz, 0.22, i * 0.08, 'triangle', 0.14));
    }
  } catch {}
}

/* ==========================================================================
   THEME TOGGLE (Ngày Nắng ↔ Đêm Đèn Lồng)
   ========================================================================== */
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
  playSfx('pop');
  toast(isMoonlit() ? 'Đêm Đèn Lồng — dịu mắt khi học tối' : 'Ngày Nắng — rực rỡ tươi vui');
}
function syncThemeButtons() {
  const moon = isMoonlit();
  const navBtn = $('themeBtn');
  if (navBtn) {
    navBtn.innerHTML = ic(moon ? 'sun' : 'moon', 18);
    navBtn.setAttribute('title', moon ? 'Đổi sang Ngày Nắng' : 'Đổi sang Đêm Đèn Lồng');
    navBtn.setAttribute('aria-label', moon ? 'Đổi sang Ngày Nắng' : 'Đổi sang Đêm Đèn Lồng');
  }
  const sfxBtn = $('sfxBtn');
  if (sfxBtn) {
    sfxBtn.innerHTML = ic(sfxMuted ? 'volOff' : 'volOn', 18);
    sfxBtn.setAttribute('title', sfxMuted ? 'Bật âm hiệu ứng' : 'Tắt âm hiệu ứng');
  }
}

try {
  if (localStorage.getItem(themeKey) === 'moonlit') {
    document.documentElement.setAttribute('data-theme', 'moonlit');
  }
} catch {}

/* ==========================================================================
   UI HELPER BUILDERS & SPEECH SYNTHESIS
   ========================================================================== */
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
function src(...ids) {
  return `<div class="links">${ids.map(k => link(SRC[k][0], SRC[k][1])).join('')}</div>`;
}
function sound(text, large = false) {
  return `<button type="button" class="sound-btn${large ? ' sound-lg' : ''}" onclick="event.stopPropagation();speak(${esc(JSON.stringify(text))})" aria-label="Nghe đọc ${esc(text)}" title="Nghe phát âm">${ic('sound', large ? 24 : 19)}</button>`;
}
function details(head, body, open = false) {
  return `<details${open ? ' open' : ''}><summary>${head}</summary><div class="fold-body">${body}</div></details>`;
}
function field(k, ph, rows = 3) {
  return `<textarea rows="${rows}" placeholder="${esc(ph)}" oninput="u.text['${n}:${k}']=this.value;save()">${esc(u.text[n + ':' + k] || '')}</textarea>`;
}
function shuffle(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [b[i], b[j]] = [b[j], b[i]];
  }
  return b;
}

const TONE_MARKS = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', v: 'ǖǘǚǜ' };
function tone(s) {
  const m = +s.slice(-1);
  let t = s.slice(0, -1);
  const v = ['a', 'e', 'o'].find(x => t.includes(x)) || (t.includes('iu') ? 'u' : [...t].reverse().find(x => 'iuv'.includes(x)));
  if (v && m > 0 && m < 5) t = t.replace(v, TONE_MARKS[v][m - 1]);
  return t.replaceAll('v', 'ü');
}

function play(k) {
  currentSound?.pause();
  window.speechSynthesis?.cancel();
  if (!SOUNDS[k]) return;
  currentSound = new Audio('data:audio/mpeg;base64,' + SOUNDS[k]);
  currentSound.play().catch(() => {});
}

function speak(text) {
  if (!window.speechSynthesis) return toast('Trình duyệt chưa hỗ trợ đọc tiếng Trung.');
  currentSound?.pause();
  speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = 0.88;
  const v = speechSynthesis.getVoices().find(x => /^zh/i.test(x.lang));
  if (v) utter.voice = v;
  speechSynthesis.speak(utter);
}

function toggleHardWord(id, el) {
  if (u.bad.includes(id)) u.bad = u.bad.filter(x => x !== id);
  else u.bad.push(id);
  save();
  playSfx('pop');
  const active = u.bad.includes(id);
  if (el) {
    el.classList.toggle('is-coral', active);
    el.textContent = active ? '★ Đã lưu ôn' : '☆ Lưu từ khó';
  }
  toast(active ? 'Đã lưu vào kho từ cần ôn thông minh' : 'Đã gỡ khỏi danh sách từ khó');
}

/* Profile Management + JSON Export/Import */
function change(i) {
  db.index = i;
  u = db.profiles[i];
  save();
  go(u.last || 1);
  pop('me');
}
function addProfile() {
  const name = $('username')?.value.trim();
  if (!name) return toast('Hãy nhập tên cho hồ sơ mới.');
  db.profiles.push(blank(name));
  change(db.profiles.length - 1);
}
function renameMe() {
  const name = $('username')?.value.trim();
  if (!name) return toast('Hãy nhập tên mới.');
  u.name = name;
  save();
  syncNavStats();
  pop('me');
}
function exportMe(isLegacy = false) {
  const payload = isLegacy ? old : { v: 5, profile: u };
  const a = document.createElement('a');
  a.download = isLegacy ? 'tieu-bao-so-cu.json' : 'tieu-bao-' + u.name.replace(/\s+/g, '-') + '.json';
  a.href = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' }));
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4500);
  toast('Đã xuất tệp sao lưu JSON.');
}
function importMe(input) {
  const file = input.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = () => {
    try {
      const parsed = JSON.parse(r.result);
      const p = parsed.profile || parsed;
      if (!p.done || !p.text) throw 0;
      db.profiles.push(Object.assign(blank(), p));
      change(db.profiles.length - 1);
      toast('Đã khôi phục hồ sơ thành công!');
    } catch {
      toast('Tệp JSON không đúng định dạng sao lưu của Tiểu Bao.');
    }
  };
  r.readAsText(file);
}
