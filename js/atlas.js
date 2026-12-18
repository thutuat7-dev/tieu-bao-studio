/* ==========================================================================
   ATLAS.JS — Bumpy-Pop 214 Kangxi Radicals, Hanzi DNA Stroke Anatomy,
   Visual Phonetic Family Mind-Map Bubbles, Dictionary & Resource Hub
   ========================================================================== */

const [BOS, HAN, BONUS] = ATLAS;
const [meaning, units, unitSounds] = DEEP;

const canon = t => String(t)
  .toLowerCase()
  .normalize('NFD')
  .replace(/[\u0300-\u036f\s]/g, '')
  .replaceAll('đ', 'd');

const families = BOS.map((r, i) => all.filter(w => [...w[0]].some(c => HAN[c]?.[0] === i + 1)));
const commonBo = RAD.map(a => HAN[a[3]][0]);

const boTips = {
  9: 'Nhìn 亻 như người đứng nghiêng bên trái 你, 他, 们.',
  30: 'Mở miệng để ăn 吃, uống 喝, gọi 叫. Khác khung 囗 bao quanh cả chữ 国.',
  31: 'Vẽ tường thành bao quanh phần trong của 国. Nét ngang đóng đáy viết sau cùng.',
  38: 'Trong 妈, 女 gợi nghĩa và 马 gợi âm. Đọc mā, khác thanh với mǎ.',
  61: 'Trái tim ở dưới 想; khi đứng bên trái trong 情 thu lại thành 忄.',
  64: 'Bàn tay 手 thu về bên trái thành 扌 trong 打 và 找.',
  72: 'Mặt trời 日 đứng cạnh trăng 月 tạo thành chữ 明 (sáng).',
  75: 'Một cây 木, hai cây 林 (rừng), ba cây 森 (rừng rậm).',
  85: 'Ba giọt nước 氵 đứng cạnh sông 河. So sánh họ chữ 清, 情, 请 cùng có 青!',
  86: 'Lửa 火 ở dưới biến thành 4 chấm 灬 như trong 热 (nóng).',
  140: 'Hai mầm cỏ 艹 trên đầu chữ 花 (hoa) và 草 (cỏ).',
  149: 'Lời nói 言 giản thể viết thành 讠 bên trái trong 说, 话, 语.'
};

let bo = 85, boFilter = 'all', boQ = '', boStroke = 0, boWord = '', boC = '', boHistory = [];
let atlasSubTab = 'radicals'; // 'radicals' | 'dict' | 'lib' | 'plan'

const boMark = i => u.text['0:bo' + i] === '1';
const boName = i => BOS[i - 1][1];
const boKey = c => HAN[c]?.[0];
const bAction = (func, v) => func + '(' + JSON.stringify(v) + ')';

function describe(x, c) {
  if (x === '阝') return HAN[c]?.[0] === 163 ? ['yì', 'ấp · ở bên phải', '', 163] : ['fù', 'gò · ở bên trái', '', 170];
  if ((x === '月' || x === '⺼') && HAN[c]?.[0] === 130) return ['ròu', 'thịt · cơ thể', '', 130];
  return meaning[x] || ['', 'thành phần chữ', '', 0];
}

function atlasStart(i = bo, w = '', tab = 'radicals') {
  atlasSubTab = tab;
  bo = i;
  boWord = w;
  boC = w ? ([...w].find(c => boKey(c) === i && HAN[c]) || [...w].find(c => HAN[c]) || '') : '';
  boHistory = [];
  renderAtlasHub();
}

function switchAtlasSubTab(tab) {
  atlasSubTab = tab;
  playSfx('pop');
  renderAtlasHub();
}

function renderAtlasHub() {
  showPage(
    'Bộ thủ & Kho tra cứu',
    '214 bộ thủ Khang Hy · Mạng lưới họ chữ · Từ điển 1.000 từ · 43 Slide PPTX & PDF',
    `
      <div class="atlas-subtabs">
        ${btn(ic('lantern', 16) + ' 214 Bộ thủ & Tách chữ', "switchAtlasSubTab('radicals')", atlasSubTab === 'radicals' ? 'picked' : 'btn-soft')}
        ${btn(ic('book', 16) + ' Từ điển 1.000 từ', "switchAtlasSubTab('dict')", atlasSubTab === 'dict' ? 'picked' : 'btn-soft')}
        ${btn(ic('folder', 16) + ' Kho 43 Slide & PDF', "switchAtlasSubTab('lib')", atlasSubTab === 'lib' ? 'picked' : 'btn-soft')}
        ${btn(ic('map', 16) + ' Giáo án 90 ngày', "switchAtlasSubTab('plan')", atlasSubTab === 'plan' ? 'picked' : 'btn-soft')}
      </div>
      <div id="atlasSubHost"></div>
    `,
    'bo-thu'
  );

  const host = $('atlasSubHost');
  if (atlasSubTab === 'dict') {
    host.innerHTML = `<div class="comic-card">
      <div class="bar" style="margin-bottom:14px">
        <input type="search" id="search" style="flex:1;max-width:460px" placeholder="Tìm chữ Hán, Pinyin hoặc nghĩa tiếng Việt…" oninput="lookup(this.value)">
        <span class="sticker-pill is-butter">1.000 từ HSK 1–3</span>
      </div>
      <div id="results"></div>
    </div>`;
    lookup('');
    return;
  }
  if (atlasSubTab === 'lib') {
    host.innerHTML = libraryHtml();
    return;
  }
  if (atlasSubTab === 'plan') {
    host.innerHTML = timetableHtml();
    return;
  }

  host.innerHTML = `<div class="atlas-grid">
    <aside class="atlas-sidebar">
      <div class="atlas-controls">
        <input type="search" value="${esc(boQ)}" placeholder="Tìm 水, thủy, 河, 清…" oninput="boQ=this.value.trim();boSearch()">
        <div class="row" style="gap:6px">
          <select style="flex:1;padding:7px 10px" onchange="boFilter=this.value;boSearch()">
            <option value="all"${boFilter === 'all' ? ' selected' : ''}>Tất cả 214</option>
            <option value="hsk"${boFilter === 'hsk' ? ' selected' : ''}>Có trong HSK</option>
            <option value="core"${boFilter === 'core' ? ' selected' : ''}>50 bộ cốt lõi</option>
            <option value="saved"${boFilter === 'saved' ? ' selected' : ''}>Đã thuộc</option>
          </select>
          <select style="flex:1;padding:7px 10px" onchange="boStroke=+this.value;boSearch()">
            <option value="0">Mọi nét</option>
            ${Array.from({ length: 17 }, (_, j) => `<option value="${j + 1}">${j + 1} nét</option>`).join('')}
          </select>
        </div>
        <div class="bar">
          <span id="bcount" class="small-cap">214 / 214 bộ</span>
          ${btn('Trắc nghiệm', 'boQuiz()', 'btn-butter btn-sm')}
        </div>
      </div>
      <div id="brows" class="atlas-list"></div>
    </aside>
    <section id="bd" class="atlas-desk"></section>
  </div>`;
  boSearch();
  boPage();
  centerBo();
}

function boList() {
  const q = canon(boQ);
  const hit = new Set();
  if (q) {
    for (const [i, v] of Object.entries(BONUS)) {
      if (v.some(a => canon(a).includes(q))) hit.add(+i);
    }
    for (const w of all) {
      if (w.slice(0, 3).some(v => canon(v).includes(q))) {
        for (const c of w[0]) hit.add(boKey(c));
      }
    }
  }
  const list = BOS.map((_, j) => j + 1).filter(i => {
    const r = BOS[i - 1];
    return (!boStroke || r[8] === boStroke) &&
      (boFilter === 'all' || (boFilter === 'saved' && boMark(i)) || (boFilter === 'hsk' && families[i - 1].length) || (boFilter === 'core' && commonBo.includes(i))) &&
      (!q || String(i) === q || r.slice(0, 8).some(v => canon(v).includes(q)) || hit.has(i) || [...boQ].some(c => boKey(c) === i));
  });
  return list;
}

function boSearch() {
  const list = boList();
  if ($('bcount')) $('bcount').textContent = list.length + ' / 214 bộ';
  const rowsEl = $('brows');
  if (!rowsEl) return;
  rowsEl.innerHTML = list.map(i => {
    const r = BOS[i - 1];
    return `<button type="button" class="rad-row${i === bo ? ' chosen' : ''}" data-bo="${i}" onclick="chooseBo(${i})">
      <span class="zh">${r[0][0]}</span>
      <span><strong>${esc(r[1])}</strong> <small class="muted">${esc(r[2])}</small><br><small class="muted">${esc(r[3])}</small></span>
      <span class="small-cap">${boMark(i) ? '✓' : String(i).padStart(3, '0')}</span>
    </button>`;
  }).join('') || '<p class="muted" style="padding:14px">Không tìm thấy bộ nào.</p>';
}

function centerBo() {
  const e = $('brows')?.querySelector('.chosen');
  const b = $('brows');
  if (e && b) b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientHeight / 2 + e.clientHeight / 2;
}

function chooseBo(i) {
  boHistory.push([bo, boWord, boC]);
  bo = i; boWord = boC = '';
  playSfx('pop');
  boPage();
}
function boBack() {
  if (!boHistory.length) return;
  [bo, boWord, boC] = boHistory.pop();
  boPage();
}
function boOpenWord(w) {
  if (!w) return;
  boHistory.push([bo, boWord, boC]);
  boWord = w;
  boC = [...w].find(c => boKey(c) === bo && HAN[c]) || [...w].find(c => HAN[c]) || [...w][0];
  playSfx('pop');
  boPage();
}
function toggleBo() {
  u.text['0:bo' + bo] = boMark(bo) ? '' : '1';
  save();
  playSfx('ok');
  boSearch();
  boPage();
}
function boInk(c) {
  const target = $('bcanvas');
  if (!target) return;
  target.innerHTML = `<div class="comic-card comic-card-yellow" style="margin:16px 0">${inkPane(c)}</div>`;
  draw(c);
}

function boPage() {
  const r = BOS[bo - 1];
  const [glyph, h, p, m, , word, py, vi, st] = r;
  const words = families[bo - 1];
  const learned = BOS.filter((_, j) => boMark(j + 1)).length;
  document.querySelectorAll('[data-bo]').forEach(el => el.classList.toggle('chosen', +el.dataset.bo === bo));

  const top = `<div class="bar" style="margin-bottom:16px;padding-bottom:12px;border-bottom:2px dashed var(--bg-dot)">
    <div class="row">
      ${boHistory.length ? btn(ic('left', 16) + ' Quay lại', 'boBack()', 'btn-soft btn-sm') : btn(ic('left', 16) + ' Bộ trước', `chooseBo(${bo === 1 ? 214 : bo - 1})`, 'btn-soft btn-sm')}
      ${btn('Bộ sau ' + ic('right', 16), `chooseBo(${bo % 214 + 1})`, 'btn-soft btn-sm')}
    </div>
    <span class="sticker-pill is-mint">${learned} / 214 bộ đã thuộc</span>
  </div>`;

  if (boWord && HAN[boC]) {
    $('bd').innerHTML = top + boBreak();
    const firstBit = $('bits')?.querySelector('button');
    if (firstBit) firstBit.click();
    return;
  }

  const chars = [...new Set(words.flatMap(w => [...w[0]].filter(c => boKey(c) === bo)))];
  $('bd').innerHTML = top + `
    <div class="bar" style="margin-bottom:14px">
      <div class="row" style="gap:16px">
        <div class="arcade-icon-badge" style="width:78px;height:78px;background:var(--butter-soft)">
          <span class="zh" style="font-size:3rem">${glyph[0]}</span>
        </div>
        <div>
          <div class="row" style="gap:8px;margin-bottom:4px">
            <span class="sticker-pill is-coral">Bộ #${String(bo).padStart(3, '0')}</span>
            <span class="sticker-pill is-sky">${st} nét</span>
          </div>
          <h2 style="font-size:1.85rem">${esc(h)} · <span class="pinyin">${colorPinyin(p)}</span></h2>
          <p class="muted" style="font-size:1.05rem">${esc(m)}</p>
        </div>
      </div>
      <div class="row">
        <div class="arcade-icon-badge" style="width:58px;height:58px;background:var(--sky-soft)">${radicalPictogram(bo, glyph[0])}</div>
        ${btn(boMark(bo) ? '✓ Đã thuộc' : 'Đánh dấu thuộc', 'toggleBo()', boMark(bo) ? 'btn-mint' : 'btn-butter')}
      </div>
    </div>

    ${boTips[bo] ? `<div class="comic-card comic-card-yellow" style="padding:14px 18px;margin-bottom:16px;box-shadow:var(--shadow-sm)"><b>Mẹo nhớ nhanh:</b> ${esc(boTips[bo])}</div>` : ''}

    <div class="row" style="margin-bottom:18px">
      ${sound(word)}
      <span class="zh" style="font-size:1.45rem">${esc(word)}</span>
      <span class="pinyin">${colorPinyin(py)}</span>
      <span class="muted">· ${esc(vi)}</span>
      ${INK[glyph[0]] ? btn(ic('brush', 16) + ' Tập viết bộ ' + glyph[0], bAction('boInk', glyph[0]), 'btn-sky btn-sm') : ''}
    </div>

    <div id="bcanvas"></div>

    ${chars.length ? `
      <div style="margin-bottom:18px">
        <div class="bar" style="margin-bottom:10px">
          <h3>Bấm vào chữ để giải phẫu màu nét (${chars.length} chữ)</h3>
        </div>
        <div class="tabs">
          ${chars.map(c => btn(`<span class="zh" style="font-size:1.5rem">${c}</span>`, bAction('boOpenWord', c), 'btn-soft')).join('')}
        </div>
      </div>
      <div>
        <h3 style="margin-bottom:10px">${words.length} từ vựng trong 90 ngày</h3>
        ${words.slice(0, 14).map(w => `<div class="word-pill-row">
          ${sound(w[0])}
          ${btn(`<span class="zh" style="font-size:1.35rem">${w[0]}</span>`, bAction('boOpenWord', w[0]), 'btn-butter btn-sm')}
          <span class="pinyin">${colorPinyin(w[1])}</span>
          <span class="wp-vi">${esc(w[2])}</span>
          <span></span>
        </div>`).join('')}
      </div>
    ` : '<p class="muted">Bộ thủ này ít gặp trong 1.000 từ HSK 1–3.</p>'}`;
}

function boBreak() {
  const c = boC;
  const [i, p, dec, sem, ph, mask] = HAN[c];
  const w = all.find(x => x[0] === boWord);
  const strokes = INK[c]?.strokes || [];
  const pieces = [...dec].filter(x => !/[⿰-⿿？]/.test(x));
  const split = pieces.length === 2 && !dec.includes('？') && mask.length === strokes.length && /^[01]+$/.test(mask);
  const colors = ['#2D7FA8', '#EF5B4C'];

  const structIcons = {
    '⿰': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="7" y1="1.5" x2="7" y2="12.5" stroke="currentColor" stroke-width="1.4"/>',
    '⿱': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"/><line x1="1.5" y1="7" x2="12.5" y2="7" stroke="currentColor" stroke-width="1.4"/>',
    '⿴': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="4.5" y="4.5" width="5" height="5" fill="none" stroke="currentColor" stroke-width="1.2"/>'
  };
  const sIcon = structIcons[dec[0]] ? `<svg viewBox="0 0 14 14" width="14" height="14" style="vertical-align:-2px;margin-right:4px" aria-hidden="true">${structIcons[dec[0]]}</svg>` : '';
  const structName = { '⿰': 'Trái – Phải', '⿱': 'Trên – Dưới', '⿴': 'Bao trọn', '⿵': 'Bao trên', '⿸': 'Bao góc trên trái', '⿺': 'Bao góc dưới trái' }[dec[0]] || 'Cấu trúc chữ';

  const art = strokes.length
    ? `<div class="dna-svg-box">
        <svg id="glyph" viewBox="0 0 1024 1024"><g transform="translate(0 900) scale(1 -1)">
          ${strokes.map((v, j) => `<path data-part="${split ? mask[j] : '-'}" fill="${colors[split ? +mask[j] : 0]}" d="${v}"/>`).join('')}
        </g></svg>
      </div>`
    : `<div class="dna-svg-box"><strong class="zh" style="font-size:5rem">${c}</strong></div>`;

  const kin = ph ? Object.keys(HAN).filter(x => HAN[x][4] === ph && x !== c) : [];

  return `
    <div class="bar" style="margin-bottom:12px">
      <div class="row" style="gap:12px">
        ${sound(boWord)}
        <h2 class="zh" style="font-size:2.1rem">${esc(boWord)}</h2>
        <span class="pinyin" style="font-size:1.2rem">${colorPinyin(w ? w[1] : p)}</span>
        <span class="muted">${esc(w ? '· ' + w[2] : '')}</span>
      </div>
      ${INK[c] ? btn(ic('brush', 16) + ' Tập viết ' + c, bAction('boInk', c), 'btn-coral btn-sm') : ''}
    </div>

    ${[...new Set(boWord)].length > 1 ? `<div class="tabs" style="margin-bottom:12px">
      <span class="small-cap">Chọn chữ:</span>
      ${[...new Set(boWord)].map(x => btn(`<span class="zh">${x}</span>`, `boC='${x}';boPage()`, x === c ? 'picked btn-sm' : 'btn-soft btn-sm')).join('')}
    </div>` : ''}

    <div class="dna-stage">
      ${art}
      <div>
        <div class="row" style="margin-bottom:8px">
          <span class="sticker-pill is-sky">${sIcon}${structName}</span>
          ${btn('Bộ tra: ' + BOS[i - 1][0][0] + ' · ' + boName(i), `chooseBo(${i})`, 'btn-butter btn-sm')}
        </div>
        ${pieces.length ? `<div id="bits" class="dna-parts-row">
          ${pieces.map((x, j) => {
            const info = describe(x, c);
            const role = sem === x ? 'Gợi nghĩa' : ph === x ? 'Gợi âm' : 'Thành phần';
            const clr = split ? colors[j] : colors[0];
            return `<button type="button" class="dna-part-btn" onclick="partView('${x}', ${j})">
              <span class="zh" style="color:${clr}">${x}</span>
              <small style="color:${clr};font-weight:800">${role}</small>
              <small class="muted">${esc(info[1].split('·')[0].trim())}</small>
            </button>`;
          }).join('<span style="font-size:1.4rem;font-weight:900">+</span>')}
        </div>` : `<p><b>Chữ độc thể:</b> ${esc(describe(c, c)[1])}</p>`}
      </div>
    </div>

    <div id="part"></div>
    <div id="bcanvas"></div>

    ${kin.length ? `<div class="mindmap-hub">
      <div class="row" style="gap:8px">
        <span class="sticker-pill is-coral">Mạng lưới họ chữ gợi âm <b class="zh">${ph}</b></span>
        <span class="muted" style="font-size:0.9rem">Nhớ 1 mảnh → Thuộc liền ${kin.length + 1} chữ!</span>
      </div>
      <div class="mindmap-bubbles">
        ${kin.slice(0, 10).map(x => {
          const kw = all.find(a => a[0].includes(x));
          return `<button type="button" class="mindmap-bubble" onclick="${esc(bAction('boOpenWord', kw ? kw[0] : x))}">
            <span class="zh">${x}</span>
            <span class="pinyin" style="font-size:0.86rem">${colorPinyin(HAN[x][1])}</span>
            <small class="muted">${esc(kw ? kw[2].slice(0, 14) : boName(HAN[x][0]))}</small>
          </button>`;
        }).join('')}
      </div>
    </div>` : ''}`;
}

function partView(x, j) {
  const host = $('part');
  if (!host) return;
  document.querySelectorAll('#bits button').forEach((b, k) => b.classList.toggle('is-active', k === j));
  document.querySelectorAll('#glyph path').forEach(p => {
    p.style.opacity = p.dataset.part === '-' || +p.dataset.part === j ? '1' : '0.18';
  });
  const info = describe(x, boC);
  host.innerHTML = `<div class="comic-card comic-card-yellow" style="padding:14px 18px;margin-bottom:14px;box-shadow:var(--shadow-sm)">
    <div class="bar">
      <div class="row" style="gap:12px">
        <span class="zh" style="font-size:2rem">${x}</span>
        <div>
          <strong class="pinyin">${colorPinyin(info[0])}</strong> · <b>${esc(info[1])}</b>
        </div>
      </div>
      <div class="row">
        ${info[3] ? btn('Mở bộ ' + BOS[info[3] - 1][0][0], `chooseBo(${info[3]})`, 'btn-soft btn-sm') : ''}
        ${HAN[x] ? btn('Giải phẫu sâu ' + x, bAction('boOpenWord', x), 'btn-sky btn-sm') : ''}
      </div>
    </div>
  </div>`;
}

/* Quick Radical Quiz inside Atlas */
let boQSet = [], boQPos = 0, boQScore = 0;
function boQuiz() {
  const pool = BOS.map((_, j) => j + 1).filter(i => families[i - 1].length);
  boQSet = shuffle(pool).slice(0, 8);
  boQPos = boQScore = 0;
  boQuizAsk();
}
function boQuizAsk() {
  const box = $('bd');
  if (!box) return;
  if (boQPos >= boQSet.length) {
    playSfx('win');
    awardXp(boQScore * 5);
    box.innerHTML = `<div class="discover-center anim-pop" style="padding:20px 0">
      ${baoDuo('party', 190)}
      <h2>Đúng ${boQScore} / ${boQSet.length} bộ thủ!</h2>
      <div class="row">${btn('Chơi lượt mới', 'boQuiz()', 'btn-coral')}${btn('Quay lại tra cứu', 'boPage()', 'btn-soft')}</div>
    </div>`;
    return;
  }
  const ans = boQSet[boQPos];
  const r = BOS[ans - 1];
  const opts = shuffle([ans, ...shuffle(BOS.map((_, j) => j + 1).filter(i => i !== ans)).slice(0, 3)]);
  box.innerHTML = `
    <div class="bar" style="margin-bottom:14px">
      <span class="sticker-pill is-coral">Trắc nghiệm bộ thủ · Câu ${boQPos + 1}/${boQSet.length}</span>
      ${btn('Thoát', 'boPage()', 'btn-soft btn-sm')}
    </div>
    <div class="discover-center" style="margin-bottom:16px">
      <span class="zh" style="font-size:4.5rem">${r[0][0]}</span>
      <p class="muted">Bộ thủ này có tên Hán-Việt và nghĩa là gì?</p>
    </div>
    <div class="choice-grid">
      ${opts.map((i, idx) => `<button type="button" class="choice-btn" onclick="gradeBoQ(${i},${ans},this)"><span class="opt-num">${idx + 1}</span><span><b>${esc(BOS[i - 1][1])}</b> · ${esc(BOS[i - 1][3])}</span></button>`).join('')}
    </div>
    <div id="boQMsg" style="margin-top:14px"></div>`;
}
function gradeBoQ(picked, ans, el) {
  const ok = picked === ans;
  if (ok) { boQScore++; playSfx('ok'); el.classList.add('is-correct'); }
  else { playSfx('err'); el.classList.add('is-wrong'); }
  document.querySelectorAll('#bd .choice-btn').forEach(b => b.disabled = true);
  $('boQMsg').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <strong>${ok ? 'Chuẩn xác!' : 'Đáp án đúng: ' + esc(BOS[ans - 1][1]) + ' · ' + esc(BOS[ans - 1][3])}</strong>
    ${btn('Tiếp ' + ic('next', 16), 'boQPos++;boQuizAsk()', 'btn-coral btn-sm')}
  </div>`;
}
