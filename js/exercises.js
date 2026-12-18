/* ==========================================================================
   EXERCISES.JS — Interactive Exercise Arena
   Includes: 12-question Core & Extended Drills, Matching Pairs,
   Hanzi Component Assembly (using verified ATLAS/HAN data),
   Sentence Word-Order Builder, Recall, Exit Test, Pinyin Ear & Tone Lab
   Zero microphone requests. Expressive Tiểu Bao tutor feedback!
   ========================================================================== */

let rounds = [], index = 0, points = 0, wrong = [], quizType = '', dest = 'exam', locked = false;

function launch(kind, items, target = 'exam') {
  if (kind === 'ear' && items.length < 3) {
    items = items.concat(shuffle(Object.keys(SOUNDS).filter(x => !items.includes(x))).slice(0, 3 - items.length));
  }
  if (!items.length) {
    const t = $(target);
    if (t) t.innerHTML = `<div class="mascot-feedback is-ok">${baoPose('happy', 58)}<div><strong>Không còn thẻ nào cần ôn!</strong><p style="margin:2px 0 0" class="muted">Bạn đã hoàn tất sạch sẽ nhóm thẻ này.</p></div></div>`;
    return;
  }
  quizType = kind;
  dest = target;
  index = points = 0;
  wrong = [];
  rounds = shuffle(items);
  if (kind === 'ear') {
    while (rounds.length < 10) rounds.push(...shuffle(items));
    rounds = rounds.slice(0, 10);
  }
  question();
}

function question() {
  const e = $(dest);
  if (!e) return;
  locked = false;

  if (index === rounds.length) {
    u.scores[n + quizType] = [points, index];
    save();
    const pass = points >= index * 0.8;
    e.innerHTML = `<div class="arena-shell">
      <div class="mascot-feedback ${pass ? 'is-ok' : 'is-err'}" style="margin-top:0">
        ${baoPose(pass ? 'happy' : 'encourage', 72)}
        <div>
          <div class="row" style="gap:10px;margin-bottom:4px">
            <h3 style="font-family:var(--font-display);font-size:1.55rem">${points} / ${index} câu đúng</h3>
            ${pass ? sealHtml('成', 'Đạt mốc 80%', 'seal-willow seal-animate', 'seal-sm') : sealHtml('溫', 'Ôn lại nhé', 'seal-outline', 'seal-sm')}
          </div>
          <p style="margin:0">${pass ? 'Vượt mốc 80%! Trí nhớ của bạn đang rất vững.' : 'Đừng lo, làm lại riêng những mục còn nhầm để khắc sâu nhé!'}</p>
        </div>
      </div>
      ${wrong.length ? `<div style="margin-top:14px"><span class="mono-cap">Mục cần ôn lại:</span>
        ${quizType === 'ear'
          ? keys([...new Set(wrong)])
          : `<div class="tabs">${wrong.map(w => `<span class="hair-tag is-cinnabar"><b class="zh" style="font-size:1rem">${w[0]}</b> ${esc(w[1])}</span>`).join('')}</div>`}
      </div>` : ''}
      <div class="tabs" style="margin-top:16px">
        ${wrong.length ? btn('Ôn lại ' + wrong.length + ' mục sai →', 'launch(quizType, wrong, dest)', 'btn-primary') : ''}
        ${btn('Làm lại toàn bộ', 'launch(quizType, rounds, dest)', 'soft')}
      </div>
    </div>`;
    return;
  }

  const item = rounds[index];
  const ear = quizType === 'ear';
  const pool = ear
    ? [...new Set(rounds.concat(f ? f[4].split(' ') : []))]
    : all.filter(w => w[0] !== item[0] && w[2] !== item[2]);
  const opts = shuffle([item, ...shuffle(pool.filter(x => x !== item)).slice(0, 3)]);

  e.innerHTML = `<div class="arena-shell">
    ${bambooRuler(ear ? 'Luyện nghe phân biệt Pinyin' : 'Kiểm tra nhận diện từ vựng', index + 1, rounds.length, 'câu')}
    <div style="margin:18px 0 8px">
      ${ear
        ? `<div class="row">${btn(ic('sound') + ' Nghe âm thanh', `play('${item}')`, 'btn-indigo')}<span class="hand-note">Nghe kỹ thanh điệu nhé!</span></div>`
        : `<div class="row" style="gap:14px"><span class="arena-prompt-zh" style="margin:0">${item[0]}</span>${sound(item[0])}</div>`}
    </div>
    <div class="pick-grid">
      ${opts.map((x, j) => `<button type="button" class="pick-option" onclick="grade(${x === item}, this)">
        <span class="opt-key">${j + 1}</span>
        <span class="${ear ? 'pinyin' : ''}" style="${ear ? 'font-size:1.15rem' : ''}">${esc(ear ? tone(x) : x[2])}</span>
      </button>`).join('')}
    </div>
    <div id="feedback" aria-live="polite"></div>
  </div>`;

  if (ear) play(item);
}

function grade(ok, b) {
  if (locked) return;
  locked = true;
  const item = rounds[index];
  const ear = quizType === 'ear';
  if (ok) points++;
  else wrong.push(item);

  if (!ear) {
    u.bad = u.bad.filter(id => id !== item[3]);
    if (!ok) u.bad.push(item[3]);
    save();
  }

  b.classList.add(ok ? 'is-correct' : 'is-wrong');
  const fb = $('feedback');
  if (!fb) return;
  fb.innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
    ${baoPose(ok ? 'happy' : 'encourage', 64)}
    <div>
      <div class="row" style="gap:8px;margin-bottom:4px">
        <strong>${ok ? 'Chính xác! Rất tốt.' : 'Chưa đúng — xem lại đáp án nhé'}</strong>
        ${ok ? sealHtml('好', 'Tốt lắm', 'seal-willow seal-animate', 'seal-sm') : ''}
      </div>
      ${ear
        ? `<p style="margin:0">Âm đúng: <b class="pinyin" style="font-size:1.15rem">${tone(item)}</b></p>`
        : `<p style="margin:0 0 6px"><b class="zh" style="font-size:1.3rem">${item[0]}</b> · <span class="pinyin">${esc(item[1])}</span> · ${esc(item[2])}</p>
           <div class="row" style="gap:8px"><span class="zh">${esc(item[4])}</span>${sound(item[4])}</div>`}
    </div>
  </div>
  <div class="tabs" style="margin-top:12px">
    ${btn(index + 1 === rounds.length ? 'Xem tổng kết →' : 'Câu tiếp theo →', 'index++;question()', 'btn-primary')}
  </div>`;
}

/* ==========================================================================
   CORE & EXTENDED 12-QUESTION DRILLS (Lesson Step 4)
   ========================================================================== */
let pack = [], pos = 0, missed = [], mode = 'core', graded = false;

function buildDrills(more) {
  const a = shuffle(d.words);
  const q = [];
  const offset = more ? 6 : 0;
  for (let k = 0; k < 8; k++) {
    const w = a[(offset + k) % a.length];
    const type = k % 4;
    const fieldIdx = [2, 0, 1, 0][type];
    const ans = w[fieldIdx];
    const distract = [...new Set(
      shuffle(d.words.filter(x => x[0] !== w[0] && x[2] !== w[2] && x[1] !== w[1]))
        .map(x => x[fieldIdx])
        .filter(x => x !== ans)
    )].slice(0, 3);
    q.push([
      ['Chọn nghĩa tiếng Việt', 'Tìm chữ Hán tương ứng', 'Chọn Pinyin đúng', 'Nghe phát âm và chọn chữ'][type],
      [w[0], w[2], w[0], ''][type],
      ans,
      distract,
      `<b class="zh" style="font-size:1.25rem">${w[0]}</b> · <span class="pinyin">${esc(w[1])}</span> · ${esc(w[2])}<div class="row" style="margin-top:6px"><span class="zh">${esc(w[4])}</span>${sound(w[4])}</div>`,
      type === 3 ? w[0] : '',
      w[3]
    ]);
  }
  const ch = shuffle([...new Set(d.words.flatMap(w => [...w[0]]))]);
  for (const c of ch.slice(0, 2)) {
    const i = boKey(c);
    if (!i) continue;
    q.push([
      'Nhận diện bộ thủ tra từ điển',
      c,
      boLabel(i),
      shuffle([...new Set(ch.map(t => boKey(t)).concat(commonBo))].filter(y => y && y !== i)).slice(0, 3).map(boLabel),
      `<b class="zh" style="font-size:1.3rem">${c}</b> (<span class="pinyin">${esc(HAN[c][1])}</span>) thuộc bộ <b>${esc(boLabel(i))}</b> — ${esc(BOS[i - 1][3])}`
    ]);
  }
  if (more) {
    const uArr = unit();
    const t = uArr.slice(0, -2);
    const ix = Math.floor(t.length / 2);
    const ans = t[ix];
    q.push([
      'Điền đúng cụm từ theo nghĩa',
      t.map((x, k) => k === ix ? ' ___ ' : x).join('') + ' · ' + uArr.at(-2),
      ans,
      [...new Set(t.concat(d.words.map(w => w[0])))].filter(x => x !== ans).slice(0, 3),
      `<span class="zh">${t.join('')}</span> · ${esc(uArr.at(-1))}`
    ]);
  } else {
    q.push([
      'Hoàn thành câu mẫu ngữ pháp',
      d.s.replaceAll(d.challenge[0], ' ___ '),
      d.challenge[0],
      d.challenge.slice(1, 3),
      `<span class="zh">${esc(d.s)}</span> — ${esc(d.challenge[3])}`
    ]);
  }
  const j = more ? 3 : 0;
  q.push([
    'Đọc hiểu câu hội thoại',
    d.pair[j],
    d.pair[j + 2],
    shuffle(DATA.filter(x => x !== d).map(x => x.pair[j + 2]).filter(t => t !== d.pair[j + 2])).slice(0, 3),
    `<span class="pinyin">${esc(d.pair[j + 1])}</span> · ${esc(d.pair[j + 2])}`
  ]);
  return q;
}

function drillStart(more = false, retry = false) {
  pack = retry ? [...missed] : buildDrills(more);
  mode = retry ? 'fix' : more ? 'extra' : 'core';
  missed = [];
  pos = 0;
  drillAsk();
}

function drillAsk() {
  const box = $('workshop');
  if (!box) return;
  const x = pack[pos];
  graded = false;

  if (!x) {
    const score = pack.length - missed.length;
    u.scores[n + mode] = [score, pack.length];
    save();
    const perfect = missed.length === 0;
    box.innerHTML = `<div class="arena-shell">
      <div class="mascot-feedback ${perfect || score >= pack.length * 0.8 ? 'is-ok' : 'is-err'}" style="margin-top:0">
        ${baoPose(perfect || score >= pack.length * 0.8 ? 'happy' : 'encourage', 74)}
        <div>
          <div class="row" style="gap:10px;margin-bottom:4px">
            <h3 style="font-family:var(--font-display);font-size:1.65rem">Hoàn thành · ${score} / ${pack.length} đúng</h3>
            ${perfect ? sealHtml('滿', 'Tuyệt đối 100%', 'seal-willow seal-animate', 'seal-sm') : ''}
          </div>
          <p style="margin:0">${perfect ? 'Tuyệt vời! Bạn đã nắm chắc trọn vẹn bài học hôm nay.' : `Còn ${missed.length} câu cần xem lại — sửa ngay bây giờ để nhớ lâu gấp đôi nhé!`}</p>
        </div>
      </div>
      <div class="tabs" style="margin-top:16px">
        ${missed.length ? btn(`Sửa ${missed.length} câu sai ngay →`, 'drillStart(false, true)', 'btn-primary') : ''}
        ${btn('Lượt 12 câu mới', 'drillStart()', 'soft')}
        ${btn('Thử 12 câu mở rộng', 'drillStart(true)', 'soft')}
      </div>
    </div>`;
    return;
  }

  const [label, hint, ans, opts, , audio, wordId] = x;
  const isZhOpt = /[\u4e00-\u9fff]/.test(ans);
  box.innerHTML = `<div class="arena-shell">
    ${bambooRuler(label, pos + 1, pack.length, 'câu')}
    <div style="margin:18px 0 10px">
      ${hint ? `<div class="${/[\u4e00-\u9fff]/.test(hint) ? 'arena-prompt-zh' : ''}" style="${/[\u4e00-\u9fff]/.test(hint) ? '' : 'font-size:1.35rem;font-weight:600;margin:12px 0'}">${esc(hint)}</div>` : ''}
      ${audio ? `<div class="row" style="margin:14px 0">${btn(ic('sound') + ' Nghe phát âm mẫu', bAction('speak', audio), 'btn-indigo')}${details('Chưa nghe rõ? Xem gợi ý Pinyin', `<span class="pinyin" style="font-size:1.15rem">${esc(byId[wordId]?.[1] || '')}</span>`)}</div>` : ''}
    </div>
    <div class="pick-grid">
      ${shuffle([...new Set([ans, ...opts])]).map((t, idx) => `<button type="button" class="pick-option" data-val="${esc(t)}" onclick="drillGrade(this)">
        <span class="opt-key">${idx + 1}</span>
        <span class="${isZhOpt ? 'zh' : ''}" style="${isZhOpt ? 'font-size:1.35rem' : ''}">${esc(t)}</span>
      </button>`).join('')}
    </div>
    <div id="why" aria-live="polite"></div>
  </div>`;
  if (audio) speak(audio);
}

function drillGrade(b) {
  if (graded) return;
  graded = true;
  const x = pack[pos];
  const chosen = b.dataset.val;
  const ok = chosen === x[2];
  if (!ok) {
    missed.push(x);
    if (x[6] && !u.bad.includes(x[6])) u.bad.push(x[6]);
  }
  for (const el of document.querySelectorAll('#workshop .pick-option')) {
    el.disabled = true;
    if (el.dataset.val === x[2]) el.classList.add('is-correct');
    else if (b === el) el.classList.add('is-wrong');
  }
  $('why').innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
    ${baoPose(ok ? 'happy' : 'encourage', 64)}
    <div>
      <div class="row" style="gap:8px;margin-bottom:4px">
        <strong>${ok ? 'Đúng rồi!' : 'Đáp án đúng: ' + esc(x[2])}</strong>
        ${ok ? sealHtml('對', 'Chính xác', 'seal-willow seal-animate', 'seal-sm') : ''}
      </div>
      <div>${x[4]}</div>
    </div>
  </div>
  <div class="tabs" style="margin-top:12px">
    ${btn(pos === pack.length - 1 ? 'Xem bảng tổng kết →' : 'Câu tiếp theo →', 'pos++;drillAsk()', 'btn-primary')}
  </div>`;
  save();
}

/* ==========================================================================
   NEW INTERACTIVE MODE 1: MATCHING PAIRS (Nối cặp chữ Hán – Nghĩa)
   ========================================================================== */
let matchState = { pairs: [], leftSel: null, matched: new Set(), mistakes: 0 };

function startMatching() {
  const box = $('matchArena');
  if (!box || !d) return;
  const sample = shuffle(d.words).slice(0, Math.min(5, d.words.length));
  matchState = {
    pairs: sample,
    leftOrder: shuffle(sample),
    rightOrder: shuffle(sample),
    leftSel: null,
    matched: new Set(),
    mistakes: 0
  };
  renderMatching();
}

function renderMatching() {
  const box = $('matchArena');
  if (!box) return;
  const { pairs, leftOrder, rightOrder, leftSel, matched, mistakes } = matchState;
  if (matched.size === pairs.length) {
    box.innerHTML = `<div class="mascot-feedback is-ok">
      ${baoPose('happy', 66)}
      <div>
        <div class="row" style="gap:8px"><strong>Ghép cặp hoàn tất!</strong>${sealHtml('合', 'Khớp hoàn toàn', 'seal-willow seal-animate', 'seal-sm')}</div>
        <p style="margin:4px 0 8px">Bạn đã nối đúng cả ${pairs.length} cặp từ (${mistakes} lần thử nhầm).</p>
        ${btn('Chơi lượt ghép mới', 'startMatching()', 'soft')}
      </div>
    </div>`;
    return;
  }
  box.innerHTML = `
    <p class="muted" style="margin-bottom:10px">Chọn một chữ Hán bên trái, sau đó chọn nghĩa tương ứng bên phải:</p>
    <div class="match-board">
      <div class="match-col">
        ${leftOrder.map(w => {
          const isM = matched.has(w[3]);
          const isS = leftSel === w[3];
          return `<button type="button" class="match-card zh${isS ? ' is-selected' : ''}${isM ? ' is-matched' : ''}" ${isM ? 'disabled' : ''} onclick="pickMatchLeft(${w[3]})">${w[0]}</button>`;
        }).join('')}
      </div>
      <div class="match-col">
        ${rightOrder.map(w => {
          const isM = matched.has(w[3]);
          return `<button type="button" class="match-card${isM ? ' is-matched' : ''}" ${isM ? 'disabled' : ''} onclick="pickMatchRight(${w[3]}, this)">${esc(w[2])}</button>`;
        }).join('')}
      </div>
    </div>`;
}

function pickMatchLeft(id) {
  matchState.leftSel = id;
  speak(byId[id][0]);
  renderMatching();
}

function pickMatchRight(id, el) {
  if (matchState.leftSel === null) return toast('Hãy chọn chữ Hán bên trái trước nhé!');
  if (matchState.leftSel === id) {
    matchState.matched.add(id);
    matchState.leftSel = null;
    renderMatching();
  } else {
    matchState.mistakes++;
    el.classList.add('is-flash-err');
    setTimeout(() => el.classList.remove('is-flash-err'), 420);
    toast('Chưa khớp rồi, nghe lại và thử cặp khác nhé!');
  }
}

/* ==========================================================================
   NEW INTERACTIVE MODE 2: HANZI COMPONENT ASSEMBLY (Ghép thành phần chữ Hán)
   Dynamically built from verified ATLAS/HAN 2-part decompositions!
   ========================================================================== */
let asmQueue = [], asmIdx = 0, asmScore = 0;

function startAssembly() {
  const box = $('assemblyArena');
  if (!box || !d) return;
  const chars = [...new Set(d.words.flatMap(w => [...w[0]]))].filter(c => {
    const info = HAN[c];
    if (!info) return false;
    const pieces = [...info[2]].filter(x => !/[⿰-⿿？]/.test(x));
    return pieces.length === 2 && !info[2].includes('？');
  });
  if (!chars.length) {
    box.innerHTML = '<p class="muted">Bài học hôm nay chủ yếu là chữ độc thể — hãy luyện ở mục Tách chữ nhé!</p>';
    return;
  }
  asmQueue = shuffle(chars).slice(0, 5);
  asmIdx = 0;
  asmScore = 0;
  renderAssembly();
}

function renderAssembly() {
  const box = $('assemblyArena');
  if (!box) return;
  if (asmIdx >= asmQueue.length) {
    box.innerHTML = `<div class="mascot-feedback is-ok">
      ${baoPose('happy', 66)}
      <div>
        <strong>Hoàn thành ghép chữ · ${asmScore} / ${asmQueue.length} đúng!</strong>
        <div class="tabs" style="margin-top:8px">${btn('Chơi lại lượt mới', 'startAssembly()', 'soft')}</div>
      </div>
    </div>`;
    return;
  }
  const c = asmQueue[asmIdx];
  const info = HAN[c];
  const pieces = [...info[2]].filter(x => !/[⿰-⿿？]/.test(x));
  const w = all.find(t => t[0] === c) || all.find(t => t[0].includes(c));
  const decoys = shuffle(Object.keys(HAN).filter(x => x !== c && x !== pieces[0] && x !== pieces[1])).slice(0, 3);
  const opts = shuffle([c, ...decoys]);

  box.innerHTML = `<div class="arena-shell" style="margin:8px 0">
    <span class="mono-cap">Ghép thành phần · Câu ${asmIdx + 1} / ${asmQueue.length}</span>
    <p style="margin:8px 0">Hai thành phần dưới đây ghép lại tạo thành chữ Hán nào?</p>
    <div class="component-equation">
      <div class="comp-btn comp-0 sel"><span class="zh" style="color:var(--indigo)">${pieces[0]}</span><small>${esc(describe(pieces[0], c)[1])}</small></div>
      <span style="font-family:var(--font-mono);font-size:1.3rem">+</span>
      <div class="comp-btn comp-1 sel"><span class="zh" style="color:var(--cinnabar)">${pieces[1]}</span><small>${esc(describe(pieces[1], c)[1])}</small></div>
      <span style="font-family:var(--font-mono);font-size:1.3rem">=</span>
      <div class="comp-btn"><span class="zh" style="color:var(--ink-faint)">？</span><small class="pinyin">${esc(info[1])}</small></div>
    </div>
    ${w ? `<small class="muted">Gợi ý ngữ cảnh: xuất hiện trong từ nghĩa “${esc(w[2])}”</small>` : ''}
    <div class="pick-grid">
      ${opts.map((o, idx) => `<button type="button" class="pick-option" onclick="gradeAssembly('${o}','${c}',this)">
        <span class="opt-key">${idx + 1}</span>
        <span class="zh" style="font-size:1.75rem">${o}</span>
      </button>`).join('')}
    </div>
    <div id="asmFeedback"></div>
  </div>`;
}

function gradeAssembly(pick, ans, el) {
  const ok = pick === ans;
  if (ok) asmScore++;
  el.classList.add(ok ? 'is-correct' : 'is-wrong');
  document.querySelectorAll('#assemblyArena .pick-option').forEach(b => b.disabled = true);
  $('asmFeedback').innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
    ${baoPose(ok ? 'happy' : 'encourage', 56)}
    <div>
      <strong>${ok ? 'Ghép chuẩn xác!' : 'Đáp án đúng là ' + ans}</strong>
      <p style="margin:2px 0 6px"><b class="zh" style="font-size:1.35rem">${ans}</b> (<span class="pinyin">${esc(HAN[ans][1])}</span>) ${sound(ans)}</p>
      ${btn(asmIdx + 1 < asmQueue.length ? 'Câu tiếp theo →' : 'Xem kết quả', 'asmIdx++;renderAssembly()', 'btn-primary')}
    </div>
  </div>`;
}

/* ==========================================================================
   SENTENCE ORDER BUILDER, RECALL, EXIT TEST, PINYIN TASKS & RADICAL DRILL
   ========================================================================== */
let sorted = [], pool = [], expected = '';
function sortStart(x) {
  expected = x;
  sorted = [];
  const ws = [...x];
  pool = [];
  while (ws.length) {
    const y = all.filter(w => w[0].length > 1 && ws.join('').startsWith(w[0])).sort((a, b) => b[0].length - a[0].length)[0];
    pool.push(ws.splice(0, y ? y[0].length : 1).join(''));
  }
  if (pool.length < 2) pool = [...x];
  pool = shuffle(pool);
  if (pool.join('') === expected) pool.reverse();
  sortRender();
}

function sortRender() {
  const box = $('sort');
  if (!box) return;
  const line = (a, k) => a.map((w, i) => btn(`<span class="zh" style="font-size:1.25rem">${w}</span>`, `movePart(${k},${i})`, 'soft')).join('');
  const done = !pool.length;
  const ok = sorted.join('') === expected;
  box.innerHTML = `
    <div class="sort-tray">${line(sorted, 1) || '<span class="muted">Bấm từng cụm bên dưới theo đúng trật tự câu…</span>'}</div>
    <div class="tabs">${line(pool, 0)}</div>
    ${done ? `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
      ${baoPose(ok ? 'happy' : 'encourage', 54)}
      <div><strong>${ok ? 'Khớp hoàn toàn với câu mẫu!' : 'Khác trật tự mẫu — so sánh lại nhé.'}</strong>
      <div class="row" style="margin-top:4px"><span class="zh" style="font-size:1.2rem">${sorted.join('')}</span>${sound(sorted.join(''))}</div></div>
    </div>` : ''}
    <div class="tabs">
      ${btn('Trộn lại', 'sortStart(expected)', 'soft')}
      ${btn('Xem câu mẫu', "this.nextElementSibling.textContent=expected", 'soft')}
      <span class="zh" style="font-size:1.2rem;color:var(--indigo)"></span>
    </div>`;
}

function movePart(k, i) {
  const a = k ? sorted : pool;
  const b = k ? pool : sorted;
  b.push(a.splice(i, 1)[0]);
  sortRender();
}

function sentences() {
  return [...new Set([
    d.pair[0].replace(/[。？！]/g, ''),
    d.s.split(/[。？！，]/).sort((a, b) => b.length - a.length)[0],
    ...d.words.slice(0, 4).map(w => w[4].slice(0, -1))
  ])].filter(x => x.length >= 2);
}

function exitTest() {
  let words = d.words.filter(w => w[0].length > 1 && w[4].includes(w[0])).slice(0, 3);
  if (words.length < 3) words = d.words.slice(0, 3);
  return `<h4 style="font-family:var(--font-display);font-size:1.2rem;margin:16px 0 8px">Kiểm tra nhanh trước khi nghỉ</h4>` +
    words.map(w => `<div style="padding:12px 0;border-bottom:1px solid var(--paper-edge)">
      <div class="zh" style="font-size:1.25rem;margin-bottom:3px">${esc(w[4].replaceAll(w[0], ' ___ '))}</div>
      <small class="muted">Nghĩa từ cần điền: ${esc(w[2])}</small>
      <div class="tabs">${shuffle([w, ...shuffle(d.words.filter(y => y[0] !== w[0] && y[2] !== w[2])).slice(0, 2)]).map(v => btn(`<span class="zh">${v[0]}</span>`, `exitGrade(${w[3]},${v[3]},this)`, 'soft')).join('')}</div>
      <div></div>
    </div>`).join('') + `<div id="exitgrade" class="mono-cap" style="margin-top:10px"></div>`;
}

function exitGrade(id, v, b) {
  const w = byId[id];
  const yes = id === v;
  const name = n + ':cloze' + id;
  const p = b.parentNode;
  if (!u.text[name]) u.text[name] = yes ? '1' : '0';
  if (!yes && !u.bad.includes(id)) u.bad.push(id);
  save();
  p.nextElementSibling.innerHTML = yes
    ? `<div class="answer"><span class="zh">${esc(w[4])}</span> ${sound(w[4])}</div>`
    : `<div class="tip-box">Gợi ý phát âm: <b class="pinyin">${esc(w[1])}</b>. Đã tự động lưu vào sổ Ôn tập.</div>`;
  if (yes) p.querySelectorAll('button').forEach(x => x.disabled = true);
  const ks = Object.keys(u.text).filter(x => x.startsWith(n + ':cloze'));
  $('exitgrade').innerText = `Lần chọn đầu · ${ks.filter(k => u.text[k] === '1').length} đúng / ${ks.length} đã làm.`;
}

function recall() {
  const x = unit();
  return `<p style="margin-bottom:8px">Nghĩa cần diễn đạt: <strong>${esc(x.at(-2))}</strong></p>
    ${field('memory', 'Gõ lại câu mẫu bằng chữ Hán…', 2)}
    <div class="tabs">${btn('Đối chiếu với câu mẫu', 'recallCheck()', 'btn-indigo')}</div>
    <div id="compare"></div>`;
}

function recallCheck() {
  const value = (u.text[n + ':memory'] || '').replace(/[\s！。，？、,.!?]/g, '');
  const exp = unit().slice(0, -2).join('');
  const j = [...exp].findIndex((c, i) => c !== value[i]);
  $('compare').innerHTML = value
    ? `<div class="${value === exp ? 'answer' : 'tip-box'}">${value === exp ? 'Khớp hoàn toàn với câu mẫu!' : j < 0 ? 'Bạn viết dài hơn câu mẫu.' : 'Khác câu mẫu từ chữ thứ ' + (j + 1) + '. Đối chiếu lại cấu trúc bên dưới:'}</div>` + example()
    : '<p class="muted">Hãy viết câu trước khi bấm đối chiếu nhé.</p>';
}

/* Radical Mini-Drill inside Step 2 */
let rq = [], ri = 0, miss = [];
function groupRad(day) { const start = ((day - 2) % 10) * 5; return RAD.slice(start, start + 5); }
function radSet() { return [0, 1, 3, 7].filter(i => n - i >= 2).flatMap(i => i ? [groupRad(n - i)[(n + i) % 5]] : groupRad(n)); }
function radicalList(a) {
  return `<div style="border-top:1px solid var(--ink)">${a.map(([r, p, m, c]) => `<div class="bword-row" style="grid-template-columns:auto 54px 1fr auto auto">
    ${sound(c)}
    <span class="zh" style="font-size:1.45rem;color:var(--cinnabar)">${[...r].join(' ')}</span>
    <div><span class="pinyin">${esc(p)}</span> · ${esc(m.replaceAll('~', ' '))}</div>
    ${btn(`<span class="zh" style="font-size:1.25rem">${c}</span>`, `pop('rad','${c}')`, 'soft')}
    ${btn('Họ chữ →', `atlasStart(${boKey(c)})`, 'ghost-btn')}
  </div>`).join('')}</div>`;
}
function radStudy() {
  return `<div class="bar" style="margin-bottom:8px">
      <h4 style="font-family:var(--font-display);font-size:1.25rem">${n <= 11 ? '5 bộ thủ mới' : 'Ôn 5 bộ thủ'} · Nhóm ${(n - 2) % 10 + 1}</h4>
      <span class="hand-note">Bấm chữ cuối để luyện nét</span>
    </div>
    <div id="radtable">${radicalList(groupRad(n))}</div>
    <div id="radtest" style="margin-top:12px">${btn('Kiểm tra ' + radSet().length + ' chữ theo bộ', 'radStart()', 'btn-indigo')}</div>
    ${details('Nguyên tắc tra bộ thủ', INTRO[10][2])}`;
}
function radStart() { rq = shuffle(radSet()); ri = 0; miss = []; $('radtable').hidden = true; radAsk(); }
function radAsk() {
  const e = $('radtest');
  const a = rq[ri];
  if (!a) {
    $('radtable').hidden = false;
    u.scores[n + 'rad'] = [rq.length - miss.length, rq.length];
    save();
    e.innerHTML = `<div class="answer"><b>Đúng ${rq.length - miss.length} / ${rq.length}</b></div>` + (miss.length ? radicalList(miss) : '') + `<div class="tabs">${btn('Làm lại', 'radStart()', 'soft')}</div>`;
    return;
  }
  const opt = shuffle([a, ...shuffle(RAD.filter(x => x !== a && !x[0].includes('阝'))).slice(0, 3)]);
  e.innerHTML = `<div class="arena-shell" style="margin:10px 0">
    <span class="mono-cap">Câu ${ri + 1} / ${rq.length}</span>
    <p style="margin:8px 0">Chữ <b class="zh" style="font-size:2rem;margin:0 6px;color:var(--indigo)">${a[3]}</b> thuộc bộ thủ nào?</p>
    <div class="tabs">${opt.map(x => btn(`<span class="zh" style="font-size:1.45rem">${[...x[0]].join(' ')}</span>`, `radAnswer(${RAD.indexOf(x)})`, 'soft')).join('')}</div>
  </div>`;
}
function radAnswer(i) {
  const a = rq[ri++];
  const ok = RAD[i] === a;
  if (!ok) miss.push(a);
  $('radtest').innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">
    ${baoPose(ok ? 'happy' : 'encourage', 52)}
    <div><strong>${ok ? 'Đúng rồi!' : 'Ghi nhớ lại nhé'}</strong><p style="margin:2px 0 6px"><b class="zh">${a[3]}</b> → ${esc(a.slice(0, 3).join(' · ').replaceAll('~', ' '))}</p>${btn(ri === rq.length ? 'Xem điểm' : 'Tiếp theo →', 'radAsk()', 'btn-primary')}</div>
  </div>`;
}

/* Pinyin Tone-Placement Exercise */
function pinTask() {
  const t = [['ma1','mi1','mu1'],['ba1','pa1','ta1','ka1'],['ju1','qu1','xu1','nv3','lv4'],['liu2','shui3','gui4','xue2'],['hao3','liu2','gui4','xue2','shui3','zhong1'],['ma1','ma2','ma3','ma4'],['bu2','shi4','yi2','ci4'],['qi1','zhi1','shang4','jin1','jing1']][n - 1];
  if (!t) return '';
  return `<div class="arena-shell">
    <h4 style="font-family:var(--font-display);font-size:1.25rem;margin-bottom:6px">Đặt dấu thanh Pinyin</h4>
    <p>Cách viết nào đúng cho <b id="prompt" class="pinyin"></b>?</p>
    <div id="answers" class="pick-grid"></div>
    <div id="pinresult"></div>
    <div id="pinbuttons" class="tabs">${t.map((k, i) => btn('Bài ' + (i + 1), `pinAsk('${k}')`, 'soft', `data-syll="${k}"`)).join('')}</div>
  </div>`;
}
function pinAsk(k) {
  const label = k.slice(0, -1).replace('v', 'ü');
  const num = +k.at(-1);
  const right = tone(k);
  const options = [right, tone(k.slice(0, -1) + (num % 4 + 1)), tone(k.slice(0, -1) + ((num + 1) % 4 + 1))];
  const i = [...label].findIndex((c, j) => 'aeiouü'.includes(c) && c === right[j]);
  if (i >= 0) options[2] = label.slice(0, i) + toneSet['aeiouü'.indexOf(label[i])][num - 1] + label.slice(i + 1);
  $('prompt').textContent = label + ' · thanh ' + num;
  $('pinresult').innerHTML = '';
  $('answers').innerHTML = shuffle(options).map((o, idx) => `<button type="button" class="pick-option" onclick="pinGrade(${o === right})"><span class="opt-key">${idx + 1}</span><span class="pinyin" style="font-size:1.2rem">${o}</span></button>`).join('');
  document.querySelectorAll('[data-syll]').forEach(b => b.classList.toggle('picked', b.dataset.syll === k));
}
function pinGrade(ok) {
  $('pinresult').innerHTML = `<div class="mascot-feedback ${ok ? 'is-ok' : 'is-err'}">${baoPose(ok ? 'happy' : 'encourage', 50)}<div>${ok ? '<b>Chuẩn xác!</b> Đọc to âm vừa chọn để luyện khẩu hình nhé.' : '<b>Thử lại nhé:</b> Ưu tiên đặt dấu trên a, o, e. Với iu và ui, dấu đặt ở chữ sau.'}</div></div>`;
}
function earMix() {
  const pool = [...new Set(INTRO.slice(0, 8).flatMap(x => x[4].split(' ')))];
  launch('ear', pool, 'mix');
}
function earTest() { launch('ear', f[4].split(' ')); }
