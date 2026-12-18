/* ==========================================================================
   ATLAS.JS — 214 Kangxi Radicals & Interactive Hanzi Anatomy Workbench
   Color-coded stroke highlighting (--indigo vs --cinnabar), role badges,
   zero-emoji ink pictograms, phonetic family comparator (清 情 请 晴 睛),
   inline Ô Mễ Tự writing, and 10-question radical mastery quiz.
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
  30: 'Mở miệng để ăn 吃, uống 喝, gọi 叫. Phân biệt với khung 囗 bao quanh cả chữ 国.',
  31: 'Vẽ tường thành bao quanh phần trong của 国. Viết nét ngang đóng đáy sau cùng.',
  38: 'Trong 妈, 女 gợi nghĩa và 马 gợi âm. Đọc mā, khác thanh với mǎ.',
  61: 'Nhớ trái tim ở dưới 想. Khi đứng bên trái trong 情, nó thu lại thành 忄.',
  64: 'Xòe bàn tay 手 rồi thu về bên trái thành 扌 trong 打 và 找.',
  72: 'Hình dung mặt trời 日 ở bên trái chữ 明, bên phải là trăng 月.',
  74: 'Trong 月亮 là trăng. Trong 腿, phần trông giống 月 lại thuộc bộ Nhục 肉.',
  75: 'Một cây 木, hai cây 林, ba cây 森. Đọc liền 森林 sēnlín.',
  85: 'Ba giọt 氵 đứng cạnh dòng sông 河. So sánh 清, 情, 请 cùng có 青 nhưng khác bộ.',
  86: 'Lửa 火 khi ở dưới có thể thành bốn chấm 灬 như trong 热.',
  130: 'Nhìn phần bên trái của 脸, 腿 và 胖. Hình giống 月 nhưng gợi cơ thể.',
  140: 'Nhìn 艹 như hai mầm cây trên đầu 花 và 草.',
  149: 'Trong chữ giản thể, 言 thường viết 讠 bên trái. Nhìn 说, 话, 语 và nghĩ đến lời nói.',
  163: 'Trong 都, 阝 ở bên phải là Ấp. Đối chiếu với 院 có 阝 bên trái.',
  170: '阝 đứng bên trái trong 院 là Phụ. Đừng lẫn với Ấp bên phải trong 都.'
};

const hanziImages = {
  不: 'Hình dung một thanh chắn 一 phía trên ba nét xòe ra như bàn tay ra hiệu dừng. Đọc bù; trước thanh 4 đọc bú (不是 bú shì).',
  好: 'Người phụ nữ 女 bên cạnh em bé 子 — hình ảnh sum vầy gợi nghĩa “tốt”.',
  妈: 'Bên trái là 女 (gợi nghĩa người nữ), bên phải là 马 (gợi âm mǎ → mā).',
  河: 'Ba giọt nước 氵 (gợi nghĩa sông nước) đứng cạnh 可 (gợi âm kě → hé).',
  明: 'Mặt trời 日 và mặt trăng 月 cùng đứng cạnh nhau tỏa sáng.',
  你: 'Người 亻 đứng bên 尔 — đại từ chỉ người đối diện (bạn).',
  休: 'Người 亻 tựa vào thân cây 木 để nghỉ ngơi.',
  想: 'Đặt hình ảnh 相 lên trên trái tim 心 mỗi khi nhớ hay suy nghĩ.',
  清: 'Ba giọt nước 氵 trong veo kết hợp phần gợi âm 青 (qīng).',
  请: 'Lời nói 讠 đi cùng phần gợi âm 青 — mở lời mời hoặc nhờ.',
  情: 'Trái tim 忄 kết hợp phần gợi âm 青 — gợi tình cảm, cảm xúc.',
  她: 'Bộ 女 bên trái gợi đại từ nữ giới “cô ấy” (đối chiếu 他 có 亻).',
  家: 'Mái nhà 宀 che chở sinh hoạt ấm cúng bên dưới.',
  林: 'Hai cây 木 đứng cạnh nhau tạo thành rừng cây.',
  喝: 'Thấy bộ miệng 口 nghĩ đến động tác uống (khác 渴 có 氵 là khát).',
  问: 'Cái miệng 口 ở khung cửa 门 đang cất tiếng hỏi.'
};

let bo = 85, boFilter = 'all', boQ = '', boStroke = 0, boWord = '', boC = '', boHistory = [];
const boMark = i => u.text['0:bo' + i] === '1';
const boName = i => BOS[i - 1][1];
const boKey = c => HAN[c]?.[0];
const boLabel = i => BOS[i - 1][0][0] + ' · ' + boName(i);
const bAction = (func, v) => func + '(' + JSON.stringify(v) + ')';

function describe(x, c) {
  if (x === '阝') return HAN[c][0] === 163 ? ['yì', 'ấp · ở bên phải', '', 163] : ['fù', 'gò · ở bên trái', '', 170];
  if ((x === '月' || x === '⺼') && HAN[c][0] === 130) return ['ròu', 'thịt · phần cơ thể', '', 130];
  return meaning[x] || ['', 'thành phần cấu tạo', '', 0];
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
  const list = BOS.map((r, j) => j + 1).filter(i => {
    const r = BOS[i - 1];
    return (!boStroke || r[8] === boStroke) &&
      (boFilter === 'all' || (boFilter === 'saved' && boMark(i)) || (boFilter === 'hsk' && families[i - 1].length) || (boFilter === 'core' && commonBo.includes(i))) &&
      (!q || String(i) === q || r.slice(0, 8).some(v => canon(v).includes(q)) || hit.has(i) || [...boQ].some(c => boKey(c) === i));
  });
  list.sort((a, b) => Number(BOS[b - 1][0].includes(boQ) || boKey(boQ) === b) - Number(BOS[a - 1][0].includes(boQ) || boKey(boQ) === a));
  return list;
}

function boSearch() {
  const list = boList();
  if ($('bcount')) $('bcount').textContent = list.length + ' / 214 bộ';
  const query = canon(boQ);
  const find = query
    ? all.filter(w => w.slice(0, 3).some(x => canon(x) === query) || w[0].includes(boQ))
        .sort((a, b) => (b[0] === boQ) - (a[0] === boQ))
        .slice(0, 6)
    : [];
  const exactChar = boQ && [...boQ].every(ch => HAN[ch]) && !find.some(w => w[0] === boQ) ? boQ : '';

  $('brows').innerHTML =
    (exactChar ? `<div style="padding:10px 14px;border-bottom:1px solid var(--paper-edge);background:var(--ochre-wash)">
      <div class="mono-cap" style="margin-bottom:6px">Tách chữ trực tiếp</div>
      ${btn(`<span class="zh">${esc(exactChar)}</span> · Phân tích cấu tạo →`, bAction('boOpenWord', exactChar), 'btn-indigo')}
    </div>` : '') +
    (find.length ? `<div style="padding:10px 14px;border-bottom:1px solid var(--paper-edge);background:var(--paper)">
      <div class="mono-cap" style="margin-bottom:6px">Từ vựng khớp</div>
      <div class="tabs" style="margin:0">${find.map(w => btn(`<span class="zh">${w[0]}</span> <small>${w[1]}</small>`, bAction('boOpenWord', w[0]), 'soft')).join('')}</div>
    </div>` : '') +
    list.map(i => {
      const [r, h, p, m] = BOS[i - 1];
      return `<button type="button" class="radical-row-btn${i === bo ? ' chosen' : ''}" data-bo="${i}" onclick="chooseBo(${i})">
        <span class="rad-glyph">${r[0]}</span>
        <span class="rad-meta"><b>${esc(h)} <small class="pinyin">${esc(p)}</small></b><small>${esc(m)}</small></span>
        <span class="rad-num">${boMark(i) ? '<span style="color:var(--willow)">✓</span> ' : ''}${String(i).padStart(3, '0')}</span>
      </button>`;
    }).join('') +
    (list.length ? '' : '<p style="padding:18px 14px" class="muted">Chưa có bộ thủ khớp bộ lọc. Thử xóa từ khóa hoặc chọn “Tất cả 214”.</p>');

  $('brows').scrollTop = 0;
}

function atlasStart(i = 85, word = '') {
  bo = i || 85;
  boQ = '';
  boFilter = 'all';
  boStroke = 0;
  boWord = word || '';
  boC = word ? [...word][0] : '';
  boHistory = [];

  showPage(
    'Bộ thủ & Giải phẫu chữ Hán',
    '214 Bộ thủ Khang Hy · Tách nét gợi nghĩa & gợi âm',
    `<div class="atlas-grid">
      <aside class="atlas-sidebar" aria-label="Danh mục 214 bộ thủ">
        <div class="atlas-search-head">
          <input type="search" id="bfind" placeholder="Tìm 水, thủy, shuǐ, 河, 清…" aria-label="Tra bộ thủ hoặc chữ Hán" oninput="boQ=this.value.trim();boSearch()">
          <div class="atlas-filters">
            <select aria-label="Lọc nhóm bộ thủ" onchange="boFilter=this.value;boSearch()">
              <option value="all">Tất cả 214</option>
              <option value="core">50 bộ trọng tâm</option>
              <option value="hsk">Có từ HSK 1–3</option>
              <option value="saved">Đã thuộc</option>
            </select>
            <select aria-label="Lọc theo số nét" onchange="boStroke=+this.value;boSearch()">
              <option value="0">Mọi số nét</option>
              ${Array.from({ length: 17 }, (_, j) => `<option value="${j + 1}">${j + 1} nét</option>`).join('')}
            </select>
          </div>
          <div class="bar" style="padding-top:2px">
            <span id="bcount" class="mono-cap">214 / 214 bộ</span>
            ${btn('Tự kiểm tra', 'boQuiz()', 'soft')}
          </div>
        </div>
        <div id="brows" class="atlas-list"></div>
      </aside>
      <section id="bd" class="atlas-desk"></section>
    </div>`,
    'bo-thu',
    'assets/art/lotus-blossom.webp'
  );
  boSearch();
  boPage();
  centerBo();
}

function centerBo() {
  const e = $('brows')?.querySelector('.chosen');
  const b = $('brows');
  if (e && b) b.scrollTop += e.getBoundingClientRect().top - b.getBoundingClientRect().top - b.clientHeight / 2 + e.clientHeight / 2;
}

function chooseBo(i) {
  boHistory.push([bo, boWord, boC]);
  bo = i;
  boWord = boC = '';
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
  boPage();
}

function toggleBo() {
  const k = '0:bo' + bo;
  u.text[k] = boMark(bo) ? '' : '1';
  save();
  boSearch();
  boPage();
}

function boInk(c) {
  const target = $('bcanvas');
  if (!target) return;
  target.innerHTML = `<div class="ink-frame" style="margin:16px 0">${inkPane(c)}</div>`;
  draw(c);
  target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function boWords(a) {
  return `<div style="border-top:1px solid var(--ink)">${a.map(w => {
    const dayIdx = DATA.findIndex(t => t.words.includes(w));
    return `<div class="bword-row">
      ${sound(w[0])}
      ${btn(`<span class="zh" style="font-size:1.35rem">${w[0]}</span>`, bAction('boOpenWord', w[0]), 'ghost-btn')}
      <div><span class="pinyin">${esc(w[1])}</span> · ${esc(w[2])}</div>
      <span class="mono-cap">${dayIdx >= 0 ? 'Ngày ' + String(dayIdx + 2).padStart(2, '0') : ''}</span>
    </div>`;
  }).join('')}</div>`;
}

function boPage() {
  if (location.hash === '#bo-thu') {
    try { history.replaceState({ radical: bo, word: boWord, char: boC }, ''); } catch {}
  }
  const r = BOS[bo - 1];
  const [glyph, h, p, m, , word, py, vi, st] = r;
  const words = families[bo - 1];
  const learnedCount = BOS.filter((_, j) => boMark(j + 1)).length;

  document.querySelectorAll('[data-bo]').forEach(el => el.classList.toggle('chosen', +el.dataset.bo === bo));

  const top = `<div class="atlas-topbar">
    <div class="row">
      ${boHistory.length
        ? btn(ic('left') + ' Quay lại bước trước', 'boBack()', 'soft')
        : btn(ic('left') + ' Bộ trước', `chooseBo(${bo === 1 ? 214 : bo - 1})`, 'soft')}
      ${btn('Bộ kế tiếp ' + ic('next'), `chooseBo(${bo % 214 + 1})`, 'soft')}
    </div>
    <div class="row" style="gap:14px">
      <span class="mono-cap">${learnedCount} / 214 bộ đã thuộc</span>
      ${btn(ic('spark') + ' Trắc nghiệm bộ thủ', 'boQuiz()', 'btn-indigo')}
    </div>
  </div>`;

  if (boWord && HAN[boC]) {
    $('bd').innerHTML = top + boBreak();
    const firstBit = $('bits')?.querySelector('button');
    if (firstBit) firstBit.click();
  } else {
    const chars = [...new Set(words.flatMap(w => [...w[0]].filter(c => boKey(c) === bo)))];
    const extra = BONUS[bo];
    const sampleMatch = [...word].some(c => boKey(c) === bo);

    const content = `
      <div class="radical-hero-box">
        <div class="pictogram-frame">${radicalPictogram(bo, glyph[0])}</div>
        <div>
          <div class="row" style="gap:8px;margin-bottom:6px">
            <span class="hair-tag is-cinnabar">Bộ #${bo}</span>
            <span class="hair-tag">${st} nét</span>
            ${glyph.length > 1 ? `<span class="hair-tag is-ochre">Biến thể: ${[...glyph.slice(1)].join(' · ')}</span>` : ''}
          </div>
          <h2 style="font-family:var(--font-display);font-size:1.9rem;margin-bottom:4px">
            <span class="zh" style="font-size:2.3rem;margin-right:8px">${glyph[0]}</span>
            ${esc(h)} <span class="pinyin" style="font-size:1.25rem;margin-left:6px">${esc(p)}</span>
          </h2>
          <p style="margin:0;font-size:1.05rem;color:var(--ink)"><strong>${esc(m)}</strong></p>
        </div>
        <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end">
          ${btn(boMark(bo) ? ic('check') + ' Đã thuộc bộ này' : 'Đánh dấu đã thuộc', 'toggleBo()', boMark(bo) ? 'btn-primary' : 'soft')}
          <div class="row" style="gap:6px">
            ${INK[glyph[0]] ? btn(ic('pen') + ' Tập viết', bAction('boInk', glyph[0]), 'soft') : ''}
            ${HAN[glyph[0]] ? btn('Tách ' + glyph[0], bAction('boOpenWord', glyph[0]), 'soft') : ''}
          </div>
        </div>
      </div>

      ${boTips[bo] ? `<div class="memo-slip" style="margin-bottom:20px;display:flex;gap:14px;align-items:center">
        ${baoPose('think', 54)}
        <div><span class="mono-cap" style="color:var(--cinnabar)">Mẹo ghi nhớ của Tiểu Bao</span><p style="margin:3px 0 0">${esc(boTips[bo])}</p></div>
      </div>` : ''}

      <div id="bcanvas"></div>

      <div class="ink-frame" style="margin-bottom:22px">
        <div class="mono-cap" style="margin-bottom:8px">${sampleMatch ? 'Từ ví dụ tiêu biểu có bộ ' + esc(h) : 'Từ liên tưởng gợi nhớ'}</div>
        <div class="row" style="gap:12px">
          ${sound(word)}
          ${btn(`<span class="zh" style="font-size:1.65rem">${esc(word)}</span>`, bAction('boOpenWord', word), 'soft')}
          <div><b class="pinyin" style="font-size:1.1rem">${esc(py)}</b> · ${esc(vi)}</div>
        </div>
        ${extra ? `<div style="margin-top:14px;padding-top:12px;border-top:1px dashed var(--paper-edge)">
          <div class="mono-cap" style="margin-bottom:6px">Đọc thêm ngoài giáo trình</div>
          <div class="row" style="gap:12px">
            ${sound(extra[0])}
            ${btn(`<span class="zh" style="font-size:1.45rem">${esc(extra[0])}</span>`, bAction('boOpenWord', extra[0]), 'soft')}
            <div><b class="pinyin">${esc(extra[1])}</b> · ${esc(extra[2])}</div>
          </div>
        </div>` : ''}
      </div>

      ${chars.length ? `
        <div style="margin-bottom:24px">
          <div class="bar" style="margin-bottom:10px">
            <h3 style="font-family:var(--font-display);font-size:1.35rem">Họ chữ cùng bộ ${glyph[0]} (${chars.length} chữ)</h3>
            <span class="hand-note">Bấm từng chữ để mổ xẻ nét vẽ →</span>
          </div>
          <div class="char-selector-strip">
            ${chars.map(c => btn(c, bAction('boOpenWord', c), 'char-tile')).join('')}
          </div>
        </div>
        <div style="margin-bottom:24px">
          <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:10px">${words.length} từ vựng trong lộ trình 90 ngày</h3>
          ${boWords(words)}
        </div>
      ` : '<div class="tip-box">Bộ thủ này chưa xuất hiện trong 1.000 từ cốt lõi HSK 1–3. Ưu tiên nhận mặt dạng chữ khi gặp trong văn bản.</div>'}

      ${details('Nguồn dữ liệu học thuật & cách đọc',
        'Bộ tra chuẩn theo mục đầu kRSUnicode của Unicode Unihan. Số nét tính theo dạng Khang Hy. Phân tách hình tự hiện đại giúp ghi nhớ trực quan, không thay thế tự nguyên học lịch sử. Âm đọc của thành phần gợi âm có thể khác thanh hoặc vần trong tiếng Phổ thông hiện đại. ' +
        `<div class="links">${link('Unicode · Unihan', 'https://www.unicode.org/reports/tr38/')}${link('Make Me a Hanzi', 'https://github.com/skishore/makemeahanzi')}</div>`
      )}`;

    $('bd').innerHTML = top + content;
  }

  $('bd').scrollTop = 0;
  if (boHistory.length) {
    centerBo();
    if (window.innerWidth < 960) $('bd').scrollIntoView({ block: 'start' });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* Interactive Hanzi Decomposition & Phonetic Family Comparator */
function boBreak() {
  const c = boC;
  const [i, p, dec, sem, ph, mask] = HAN[c];
  const w = all.find(x => x[0] === boWord);
  const ex = BOS.find(x => x[5] === boWord);
  const bonus = Object.values(BONUS).find(a => a[0] === boWord);

  const strokes = INK[c]?.strokes || [];
  const pieces = [...dec].filter(x => !/[⿰-⿿？]/.test(x));
  const split = pieces.length === 2 && !dec.includes('？') && mask.length === strokes.length && /^[01]+$/.test(mask);
  const colors = ['var(--indigo)', 'var(--cinnabar)'];

  const art = strokes.length
    ? `<div class="anatomy-svg-box">
        <svg id="glyph" viewBox="0 0 1024 1024" role="img" aria-label="Cấu tạo nét chữ ${c}">
          <g transform="translate(0 900) scale(1 -1)">
            ${strokes.map((v, j) => `<path data-part="${split ? mask[j] : '-'}" fill="${colors[split ? +mask[j] : 0]}" d="${v}"/>`).join('')}
          </g>
        </svg>
      </div>`
    : `<div class="anatomy-svg-box"><strong class="zh" style="font-size:5.2rem">${c}</strong></div>`;

  const structIcons = {
    '⿰': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="7" y1="1.5" x2="7" y2="12.5" stroke="currentColor" stroke-width="1.2"/>',
    '⿱': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.2"/><line x1="1.5" y1="7" x2="12.5" y2="7" stroke="currentColor" stroke-width="1.2"/>',
    '⿴': '<rect x="1.5" y="1.5" width="11" height="11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="4.5" y="4.5" width="5" height="5" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿵': '<path d="M1.5 12.5V1.5h11v11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="4.5" y="5" width="5" height="6" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿶': '<path d="M1.5 1.5v11h11v-11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="4.5" y="3" width="5" height="6" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿷': '<path d="M12.5 1.5H1.5v11h11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="5" y="4.5" width="6" height="5" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿸': '<path d="M1.5 12.5V1.5h11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="5" y="5" width="6.5" height="6.5" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿹': '<path d="M1.5 1.5h11v11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="2.5" y="5" width="6.5" height="6.5" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿺': '<path d="M1.5 1.5v11h11" fill="none" stroke="currentColor" stroke-width="1.2"/><rect x="5" y="2.5" width="6.5" height="6.5" fill="none" stroke="currentColor" stroke-width="1"/>',
    '⿻': '<rect x="1.5" y="1.5" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.1"/><rect x="4.5" y="4.5" width="8" height="8" fill="none" stroke="currentColor" stroke-width="1.1"/>'
  };
  const structGlyph = structIcons[dec[0]]
    ? `<svg viewBox="0 0 14 14" width="13" height="13" style="vertical-align:-2px;margin-right:5px;color:var(--cinnabar)" aria-hidden="true">${structIcons[dec[0]]}</svg>`
    : '';
  const structLabel = structGlyph + ({
    '⿰': 'Cấu trúc Trái – Phải',
    '⿱': 'Cấu trúc Trên – Dưới',
    '⿴': 'Bao trọn Ngoài – Trong',
    '⿵': 'Bao từ phía trên',
    '⿶': 'Bao từ phía dưới',
    '⿷': 'Bao từ bên trái',
    '⿸': 'Bao góc trên trái',
    '⿹': 'Bao góc trên phải',
    '⿺': 'Bao góc dưới trái',
    '⿻': 'Cấu trúc Đan nét'
  }[dec[0]] || 'Chữ độc thể / Thành phần');

  const partsHtml = pieces.length
    ? `<div class="mono-cap" style="margin-bottom:4px">${dec.includes('？') ? 'Thành phần nhận diện được' : structLabel}</div>
       <div id="bits" class="component-equation">
         ${pieces.map((x, j) => {
           const info = describe(x, c);
           const roleTag = sem === x ? 'Gợi nghĩa' : ph === x ? 'Gợi âm' : i === info[3] ? 'Bộ tra' : 'Thành phần';
           const clr = split ? colors[j] : colors[0];
           return `<button type="button" class="comp-btn comp-${j}" onclick="partView('${x}', ${j})">
             <span class="zh" style="color:${clr}">${x}</span>
             <small class="pinyin">${esc(info[0])}</small>
             <span class="mono-cap" style="font-size:9px;color:${clr}">${roleTag}</span>
           </button>`;
         }).join('<span style="font-family:var(--font-mono);color:var(--ink-soft);font-size:1.2rem">+</span>')}
       </div>`
    : `<div class="row" style="margin:10px 0">
        <div class="pictogram-frame" style="width:68px;height:68px">${radicalPictogram(i, c)}</div>
        <div><span class="hair-tag is-indigo">Chữ độc thể</span><p style="margin:4px 0 0"><strong>${esc(describe(c, c)[1])}</strong></p></div>
      </div>`;

  const same = all.filter(x => x[0] !== boWord && x[0].includes(c));
  const kin = ph ? Object.keys(HAN).filter(x => HAN[x][4] === ph && x !== c) : [];

  return `
    <div style="margin-bottom:16px">
      <div class="row" style="gap:12px;margin-bottom:6px">
        ${sound(boWord)}
        <h2 class="zh" style="font-size:2.2rem;line-height:1.1">${esc(boWord)}</h2>
        <span class="pinyin" style="font-size:1.2rem">${esc(w ? w[1] : ex ? ex[6] : bonus ? bonus[1] : boWord.length === 1 ? p : '')}</span>
        <span style="font-size:1.05rem;color:var(--ink-soft)">${esc(w ? '· ' + w[2] : ex ? '· ' + ex[7] : bonus ? '· ' + bonus[2] : '')}</span>
      </div>
      ${w ? `<div class="row" style="gap:8px;padding-left:48px"><span class="zh" style="font-size:1.15rem">${esc(w[4])}</span>${sound(w[4])}</div>` : ''}
    </div>

    ${[...new Set(boWord)].length > 1 ? `
      <div class="tabs" style="margin-bottom:14px">
        <span class="mono-cap">Chọn từng chữ để mổ xẻ:</span>
        ${[...new Set(boWord)].map(x => btn(x, `boC='${x}';boPage()`, x === c ? 'char-tile picked' : 'char-tile')).join('')}
      </div>` : ''}

    <div class="anatomy-stage">
      ${art}
      <div>
        <div class="row" style="gap:10px;margin-bottom:8px">
          <strong class="zh" style="font-size:1.8rem">${c}</strong>
          <span class="pinyin" style="font-size:1.15rem">${esc(p)}</span>
          ${btn('Bộ tra: ' + boLabel(i), `chooseBo(${i})`, 'soft')}
          ${strokes.length ? btn(ic('pen') + ' Luyện viết ' + c, bAction('boInk', c), 'btn-indigo') : ''}
        </div>
        ${partsHtml}
        ${sem ? `<div class="row" style="margin-top:8px;gap:10px">
          <span class="hair-tag is-indigo"><b class="zh" style="font-size:1rem">${sem}</b> gợi nghĩa${BOS[i - 1][0].includes(sem) ? ' (' + esc(BOS[i - 1][3]) + ')' : ''}</span>
          ${ph ? `<span class="hair-tag is-cinnabar"><b class="zh" style="font-size:1rem">${ph}</b> gợi âm${HAN[ph] ? ' (' + esc(HAN[ph][1]) + ')' : ''}</span>` : ''}
        </div>` : ''}
      </div>
    </div>

    <div id="piece"></div>

    ${hanziImages[c] ? `<div class="memo-slip" style="margin-bottom:20px;display:flex;gap:14px;align-items:center">
      ${baoPose('read', 52)}
      <div><span class="mono-cap" style="color:var(--cinnabar)">Liên tưởng ghi nhớ mặt chữ</span><p style="margin:3px 0 0">${esc(hanziImages[c])}</p></div>
    </div>` : ''}

    <div id="bcanvas"></div>

    ${kin.length ? `
      <div style="margin:24px 0">
        <div class="bar" style="margin-bottom:8px">
          <h3 style="font-family:var(--font-display);font-size:1.35rem">Họ chữ cùng phần gợi âm <span class="zh" style="color:var(--cinnabar)">${ph}</span></h3>
          <span class="hand-note">Đổi bộ gợi nghĩa → đổi nghĩa hoàn toàn!</span>
        </div>
        <p class="muted" style="margin-bottom:10px">So sánh các chữ dưới đây để thấy phần chung <b class="zh" style="color:var(--cinnabar)">${ph}</b> (${HAN[ph] ? esc(HAN[ph][1]) : 'gợi âm'}) và phần bộ thủ khác nhau:</p>
        <div class="kin-family-grid">
          ${[c, ...kin].slice(0, 10).map(x => {
            const xRad = HAN[x][0];
            const xSem = HAN[x][3] || BOS[xRad - 1][0][0];
            const xWord = all.find(t => t[0] === x);
            return `<button type="button" class="kin-card${x === c ? ' picked' : ''}" onclick="${esc(bAction('boOpenWord', x))}">
              <span class="zh">${x}</span>
              <span class="pinyin" style="font-size:0.9rem">${esc(HAN[x][1])}</span>
              <span class="mono-cap" style="font-size:9.5px">Bộ ${esc(xSem)} · ${esc(BOS[xRad - 1][3])}</span>
              ${xWord ? `<small style="color:var(--ink)">${esc(xWord[2])}</small>` : ''}
            </button>`;
          }).join('')}
        </div>
      </div>` : ''}

    ${same.length ? `
      <div style="margin-top:22px">
        <h3 style="font-family:var(--font-display);font-size:1.35rem;margin-bottom:10px">Gặp lại <span class="zh">${c}</span> trong ${same.length} từ vựng HSK</h3>
        ${boWords(same)}
      </div>` : ''}`;
}

function partView(x, j) {
  const [p, m, , i] = describe(x, boC);
  const [id, , , se, ph] = HAN[boC];
  const role = se === x ? 'Thành phần gợi nghĩa' : ph === x ? 'Thành phần gợi âm' : id === i ? 'Bộ thủ tra từ điển' : 'Thành phần cấu tạo';
  const roleCls = se === x ? 'is-indigo' : ph === x ? 'is-cinnabar' : 'is-ochre';
  const label = '⺀⺈⺊⺍龶乛'.includes(x) ? 'Tên gọi · ' : '';
  const others = Object.keys(HAN).filter(a => a !== boC && HAN[a][2].includes(x) && (!'阝月'.includes(x) || HAN[a][0] === i)).slice(0, 10);
  const related = all.find(w => w[0] === x);

  document.querySelectorAll('#bits button').forEach((b, k) => b.classList.toggle('sel', k === j));
  document.querySelectorAll('#glyph path').forEach(el => {
    el.style.opacity = (el.dataset.part === '-' || +el.dataset.part === j) ? '1' : '0.18';
  });

  const inspector = $('piece');
  if (!inspector) return;
  inspector.innerHTML = `<div class="piece-inspector" style="border-left-color:${j === 1 ? 'var(--cinnabar)' : 'var(--indigo)'}">
    <div class="piece-head">
      <div class="pictogram-frame" style="width:76px;height:76px">${radicalPictogram(i, x)}</div>
      <div style="flex:1">
        <span class="hair-tag ${roleCls}" style="margin-bottom:5px">${role}</span>
        <div class="row" style="gap:10px">
          <h3 class="zh" style="font-size:1.9rem">${x}</h3>
          <span class="pinyin" style="font-size:1.1rem">${label}${esc(p)}</span>
          ${related ? sound(x) : ''}
        </div>
        <p style="margin:3px 0 0"><strong>${esc(m)}</strong></p>
      </div>
    </div>
    ${ph === x ? `<p class="muted" style="margin-bottom:10px">Đối chiếu âm đọc: <b class="zh">${x}</b> (<span class="pinyin">${esc(p)}</span>) → <b class="zh">${boC}</b> (<span class="pinyin">${esc(HAN[boC][1])}</span>). Lưu ý thành phần gợi âm trong chữ Hán hiện đại có thể lệch thanh hoặc vần.</p>` : ''}
    <div class="tabs">
      ${i ? btn('Mở hồ sơ bộ ' + boLabel(i), `chooseBo(${i})`, 'soft') : ''}
      ${HAN[x] && x !== boC ? btn('Phân tích sâu ' + x + ' →', bAction('boOpenWord', x), 'soft') : ''}
      ${INK[x] ? btn(ic('pen') + ' Tập viết ' + x, bAction('boInk', x), 'soft') : ''}
    </div>
    ${others.length ? `<div style="margin-top:12px;padding-top:12px;border-top:1px dashed var(--paper-edge)">
      <div class="mono-cap" style="margin-bottom:8px">Các chữ khác dùng chung thành phần ${x}</div>
      <div class="tabs" style="margin:0">${others.map(a => btn(`<span class="zh" style="font-size:1.25rem">${a}</span> <small class="pinyin">${HAN[a][1]}</small>`, bAction('boOpenWord', a), 'soft')).join('')}</div>
    </div>` : ''}
  </div>`;

  if ($('bcanvas')) $('bcanvas').replaceChildren();
}

/* 10-Question Radical Mastery Quiz */
let boRound = [], boIndex = 0, boWrong = [];
function boQuiz() {
  const ids = boList();
  if (!ids.length) return toast('Hãy bỏ bộ lọc để có bộ thủ ôn tập.');
  boRound = shuffle(ids).slice(0, 10);
  boIndex = 0;
  boWrong = [];
  boAsk();
}

function boAsk() {
  const i = boRound[boIndex];
  const b = $('bd');
  if (!b) return;
  b.scrollTop = 0;
  if (!i) {
    const score = boIndex - boWrong.length;
    b.innerHTML = `<div class="ink-frame">
      <div class="row" style="gap:16px;margin-bottom:14px">
        ${baoPose(score >= boIndex * 0.8 ? 'happy' : 'encourage', 72)}
        <div>
          <span class="mono-cap">Hoàn thành lượt tự kiểm tra</span>
          <h2 style="font-family:var(--font-display);font-size:1.85rem">Đúng ${score} / ${boIndex} bộ thủ</h2>
        </div>
      </div>
      ${boWrong.length ? `<p>Các bộ cần xem lại:</p><div class="tabs">${boWrong.map(v => btn(boLabel(v), `chooseBo(${v})`, 'soft')).join('')}</div>` : '<p>Xuất sắc! Bạn nhận diện chuẩn xác toàn bộ lượt kiểm tra này.</p>'}
      <div class="tabs">${btn('Làm lượt mới', 'boQuiz()', 'btn-indigo')}${btn('Quay về sổ bộ thủ', 'boPage()', 'soft')}</div>
    </div>`;
    return;
  }

  const chars = families[i - 1].flatMap(w => [...w[0]].filter(c => boKey(c) === i));
  const c = shuffle(chars)[0] || [...(BONUS[i]?.[0] || '')].find(ch => boKey(ch) === i);
  const options = shuffle([i, ...shuffle(BOS.map((_, j) => j + 1).filter(j => j !== i)).slice(0, 3)]);

  b.innerHTML = `<div class="arena-shell">
    <div class="bar" style="margin-bottom:14px">
      <span class="mono-cap">Câu ${boIndex + 1} / ${boRound.length}</span>
      ${btn('Dừng & về sổ bộ thủ', 'boPage()', 'soft')}
    </div>
    ${bambooRuler('Tiến độ kiểm tra', boIndex, boRound.length, 'câu')}
    <h2 style="font-family:var(--font-display);font-size:1.6rem;margin:20px 0 8px">
      ${c ? `Chữ <span class="zh" style="font-size:2.4rem;color:var(--indigo);margin:0 6px">${c}</span> tra theo bộ thủ nào?` : `Bộ <b>${esc(boName(i))}</b> (${esc(BOS[i - 1][3])}) viết thế nào?`}
    </h2>
    <div class="pick-grid">
      ${options.map((j, idx) => `<button type="button" class="pick-option" onclick="boCheck(${j})">
        <span class="opt-key">${idx + 1}</span>
        <span class="zh" style="font-size:1.75rem">${BOS[j - 1][0][0]}</span>
        <span class="muted">${esc(BOS[j - 1][1])}</span>
      </button>`).join('')}
    </div>
  </div>`;
}

function boCheck(j) {
  const i = boRound[boIndex++];
  const ok = i === j;
  if (!ok) boWrong.push(i);
  $('bd').innerHTML = `<div class="arena-shell">
    <div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}" style="margin-top:0">
      ${baoPose(ok ? 'happy' : 'encourage', 66)}
      <div>
        <div class="row" style="gap:8px;margin-bottom:4px">
          <strong>${ok ? 'Chính xác!' : 'Cần ôn lại bộ này nhé'}</strong>
          ${ok ? sealHtml('中', 'Đúng rồi', 'seal-willow seal-animate', 'seal-sm') : ''}
        </div>
        <p style="margin:0"><b class="zh" style="font-size:1.4rem">${BOS[i - 1][0][0]}</b> · <b>${esc(BOS[i - 1][1])}</b> (<span class="pinyin">${esc(BOS[i - 1][2])}</span>) — ${esc(BOS[i - 1][3])}</p>
      </div>
    </div>
    <div class="tabs" style="margin-top:16px">
      ${btn(boRound[boIndex] ? 'Câu tiếp theo →' : 'Xem kết quả', 'boAsk()', 'btn-primary')}
      ${btn('Xem chi tiết bộ này', `chooseBo(${i})`, 'soft')}
    </div>
  </div>`;
}
