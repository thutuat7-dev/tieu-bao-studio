/* ==========================================================================
   FLOW.JS — Zero-Scroll "Học Mượt" Guided Step-by-Step Learning Engine
   "Học đến đâu, bày ra đến đó" — Interleaves Discovery, Speed Match,
   Tone Rollercoaster, Hanzi Lego, Brush Trace, Comic Chat & Smart Retry!
   ========================================================================== */

let flow = null;

function isFlowActive() {
  return Boolean(flow && !flow.closed);
}

/* Smart Playlist Generator for ANY of the 90 days! */
function buildGuidedPlaylist(dayNum, focus = 'full') {
  const steps = [];
  const dayData = dayNum >= 2 && dayNum <= 73 ? DATA[dayNum - 2] : null;

  /* DAY 1: Pinyin Interactive Journey */
  if (dayNum === 1) {
    const sets = [
      { title: '4 Thanh điệu cốt lõi', note: 'Nghe sự khác biệt giữa ngang – leo – võng – trượt!', keys: ['ma1', 'ma2', 'ma3', 'ma4'] },
      { title: 'Thanh mẫu đầu tiên (b p m f)', note: 'Chú ý bật hơi nhẹ ở p so với b.', keys: ['ba1', 'pa1', 'ma1', 'fa1'] },
      { title: 'Nhóm âm đầu lưỡi (d t n l)', note: 'Đặt đầu lưỡi chạm lợi trên thật gọn.', keys: ['da1', 'ta1', 'na1', 'la1'] },
      { title: 'Nhóm âm mặt lưỡi (j q x)', note: 'Mỉm cười nhẹ khi đọc j, q, x!', keys: ['ji1', 'qi1', 'xi1', 'yu1'] }
    ];
    sets.forEach(s => {
      if (focus === 'full' || focus === 'vocab') {
        steps.push({ type: 'PINYIN_SOUND', ...s });
      }
      if (focus === 'full' || focus === 'game') {
        const pickKey = s.keys[Math.floor(Math.random() * s.keys.length)];
        steps.push({ type: 'PINYIN_TONE_QUIZ', key: pickKey, pool: s.keys });
      }
    });
    if (focus === 'full' || focus === 'write') {
      steps.push({ type: 'BRUSH_TRACE', chars: '一十人口', label: 'Làm quen 4 chữ nét cơ bản' });
    }
    steps.push({ type: 'CELEBRATION' });
    return steps;
  }

  /* DAYS 2–73: HSK 1–3 CORE INTERLEAVED MICRO-SESSION */
  if (dayData) {
    const words = dayData.words || [];
    const writeChars = dayData.write || words.map(w => w[0][0]).join('').slice(0, 3);

    if (focus === 'write') {
      steps.push({ type: 'BRUSH_TRACE', chars: writeChars, label: 'Luyện viết chữ trọng tâm hôm nay' });
      steps.push({ type: 'CELEBRATION' });
      return steps;
    }
    if (focus === 'chat') {
      steps.push({ type: 'COMIC_CHAT', dayData });
      steps.push({ type: 'GRAMMAR_QUIZ', dayData });
      steps.push({ type: 'CELEBRATION' });
      return steps;
    }
    if (focus === 'game') {
      if (words.length >= 4) steps.push({ type: 'SPEED_MATCH', words: words.slice(0, 4), title: 'Hấp Bánh Bao · Ghép cặp nhanh!' });
      const toneWord = pickToneWord(words);
      if (toneWord) steps.push({ type: 'TONE_COASTER', word: toneWord });
      const legoWord = pickLegoWord(words);
      if (legoWord) steps.push({ type: 'HANZI_LEGO', ...legoWord });
      if (words.length >= 4) steps.push({ type: 'SPEED_MATCH', words: words.slice(-4), title: 'Vòng 2 · Tốc độ sấm sét!' });
      steps.push({ type: 'CELEBRATION' });
      return steps;
    }

    /* FULL GUIDED INTERLEAVED FLOW (Discovery -> Instant Play -> Trace -> Comic Chat!) */
    const chunkA = words.slice(0, Math.min(4, words.length));
    const chunkB = words.slice(4, Math.min(8, words.length));
    const chunkC = words.slice(8);

    // Batch 1: Discover 3–4 words -> Immediate Speed Match!
    chunkA.forEach(w => steps.push({ type: 'DISCOVER', word: w }));
    if (chunkA.length >= 3) {
      steps.push({ type: 'SPEED_MATCH', words: chunkA, title: 'Hấp Bánh Bao · Nhớ ngay 4 từ vừa học!' });
    }

    // Batch 2: Discover next words -> Immediate Tone Rollercoaster + Hanzi Lego!
    chunkB.forEach(w => steps.push({ type: 'DISCOVER', word: w }));
    const toneTarget = pickToneWord(chunkB.length ? chunkB : chunkA);
    if (toneTarget) steps.push({ type: 'TONE_COASTER', word: toneTarget });

    const legoTarget = pickLegoWord(words);
    if (legoTarget) steps.push({ type: 'HANZI_LEGO', ...legoTarget });

    // Batch 3: Remaining words -> Speed Match round 2
    chunkC.forEach(w => steps.push({ type: 'DISCOVER', word: w }));
    if (chunkB.length + chunkC.length >= 3) {
      const pool2 = [...chunkB, ...chunkC].slice(-4);
      steps.push({ type: 'SPEED_MATCH', words: pool2, title: 'Ghép cặp chặng 2 · Tăng tốc Combo!' });
    }

    // Interactive Calligraphy Stroke Trace (1–2 core chars right on stage!)
    if (writeChars) {
      steps.push({ type: 'BRUSH_TRACE', chars: writeChars.slice(0, 3), label: 'Vẽ nét chuẩn Ô Mễ Tự' });
    }

    // Comic Chat + Sentence Builder (Contextual Dialogue + Grammar!)
    steps.push({ type: 'COMIC_CHAT', dayData });
    steps.push({ type: 'GRAMMAR_QUIZ', dayData });
    steps.push({ type: 'CELEBRATION' });
    return steps;
  }

  /* DAYS 74–84 (INTENSIVE) & DAYS 85–90 (MOCK EXAMS) */
  const pool = dayNum <= 84
    ? DATA.slice(Math.floor((dayNum - 74) * 72 / 11), Math.floor((dayNum - 73) * 72 / 11)).flatMap(x => x.words)
    : shuffle(all).slice(0, 16);

  const picked = shuffle(pool).slice(0, 12);
  if (picked.length >= 4) steps.push({ type: 'SPEED_MATCH', words: picked.slice(0, 4), title: 'Khởi động phản xạ · Ghép cặp nhanh!' });
  const t1 = pickToneWord(picked);
  if (t1) steps.push({ type: 'TONE_COASTER', word: t1 });
  const l1 = pickLegoWord(picked);
  if (l1) steps.push({ type: 'HANZI_LEGO', ...l1 });
  picked.slice(4, 8).forEach(w => steps.push({ type: 'QUICK_QUIZ', word: w, pool: picked }));
  if (picked.length >= 8) steps.push({ type: 'SPEED_MATCH', words: picked.slice(8, 12), title: 'Nước rút · Hấp Bánh Bao siêu tốc!' });
  steps.push({ type: 'CELEBRATION' });
  return steps;
}

function pickToneWord(words) {
  const singleOrClear = words.filter(w => detectTone(w[1].split(/\s+/)[0]) <= 4);
  if (!singleOrClear.length) return null;
  // Prefer 1-character words for crystal clear tone training
  const oneChar = singleOrClear.find(w => [...w[0]].length === 1);
  return oneChar || singleOrClear[0];
}

function pickLegoWord(words) {
  for (const w of words) {
    for (const c of [...w[0]]) {
      const info = HAN[c];
      if (!info) continue;
      const pieces = [...info[2]].filter(x => !/[⿰-⿿？]/.test(x));
      if (pieces.length === 2 && pieces[0] !== pieces[1]) {
        return { word: w, char: c, pieces, radicalId: info[0], pinyin: info[1] };
      }
    }
  }
  return null;
}

/* ==========================================================================
   LAUNCH & RENDER GUIDED FLOW
   ========================================================================== */
function startGuidedLesson(focus = 'full') {
  playSfx('pop');
  const steps = buildGuidedPlaylist(n, focus);
  flow = {
    dayNum: n,
    focus,
    steps,
    idx: 0,
    combo: 0,
    maxCombo: 0,
    xpEarned: 0,
    correctCount: 0,
    totalChecks: 0,
    missedQueue: [],
    retryInjected: false,
    autoSpeak: true,
    stepState: null,
    closed: false
  };
  $('pageView').hidden = true;
  $('lessonMain').hidden = false;
  activePage('hoc-bai');
  renderFlowStage();
}

function exitGuidedLesson() {
  if (flow) flow.closed = true;
  flow = null;
  currentSound?.pause();
  window.speechSynthesis?.cancel();
  renderLaunchpad();
}

function nextFlowStep() {
  if (!flow) return;
  playSfx('pop');
  // Before reaching Celebration, inject Smart Adaptive Retry for any missed words!
  if (!flow.retryInjected && flow.idx === flow.steps.length - 2 && flow.missedQueue.length) {
    flow.retryInjected = true;
    const retries = flow.missedQueue.slice(0, 2).map(w => ({
      type: 'QUICK_QUIZ',
      word: w,
      pool: d ? d.words : all.slice(0, 20),
      isRetry: true
    }));
    flow.steps.splice(flow.steps.length - 1, 0, ...retries);
  }
  flow.idx = Math.min(flow.steps.length - 1, flow.idx + 1);
  flow.stepState = null;
  renderFlowStage();
}

function registerFlowScore(ok, wordObj = null) {
  if (!flow) return;
  flow.totalChecks++;
  if (ok) {
    flow.correctCount++;
    flow.combo++;
    flow.maxCombo = Math.max(flow.maxCombo, flow.combo);
    const bonus = flow.combo >= 3 ? 15 : 10;
    flow.xpEarned += bonus;
    awardXp(bonus);
    playSfx(flow.combo >= 3 ? 'combo' : 'ok');
    if (wordObj) recordWordResult(wordObj[3], true);
  } else {
    flow.combo = 0;
    playSfx('err');
    if (wordObj) {
      recordWordResult(wordObj[3], false);
      if (!flow.missedQueue.some(x => x[3] === wordObj[3])) {
        flow.missedQueue.push(wordObj);
      }
    }
  }
  syncHud();
}

function syncHud() {
  if (!flow) return;
  const pct = Math.round(((flow.idx + 1) / flow.steps.length) * 100);
  const fill = $('flowFill');
  if (fill) fill.style.width = pct + '%';
  const counter = $('flowCounter');
  if (counter) counter.textContent = `${flow.idx + 1} / ${flow.steps.length}`;
  const combo = $('flowCombo');
  if (combo) {
    combo.className = 'combo-badge' + (flow.combo >= 2 ? ' is-hot' : '');
    combo.innerHTML = `${ic('flame', 15)} x${flow.combo}`;
  }
  const xp = $('flowXp');
  if (xp) xp.innerHTML = `${ic('bao', 16)} +${flow.xpEarned}`;
}

function renderFlowStage() {
  if (!flow) return;
  const cur = flow.steps[flow.idx];
  const pct = Math.round(((flow.idx + 1) / flow.steps.length) * 100);

  $('lessonMain').innerHTML = `
    <div class="flow-shell">
      <div class="flow-hud">
        <button type="button" class="flow-exit-btn" onclick="exitGuidedLesson()" title="Thoát về trang bài học" aria-label="Thoát">${ic('x', 18)}</button>
        <div class="chunky-progress"><div id="flowFill" class="chunky-progress-fill" style="width:${pct}%"></div></div>
        <span id="flowCounter" class="flow-step-counter">${flow.idx + 1} / ${flow.steps.length}</span>
        <span id="flowCombo" class="combo-badge${flow.combo >= 2 ? ' is-hot' : ''}">${ic('flame', 15)} x${flow.combo}</span>
        <span id="flowXp" class="combo-badge" style="background:var(--peach-soft)">${ic('bao', 16)} +${flow.xpEarned}</span>
      </div>
      <div id="stageHost" class="anim-stage"></div>
    </div>`;

  const host = $('stageHost');
  if (cur.type === 'DISCOVER') renderDiscoverStep(host, cur);
  else if (cur.type === 'SPEED_MATCH') renderSpeedMatchStep(host, cur);
  else if (cur.type === 'TONE_COASTER') renderToneCoasterStep(host, cur);
  else if (cur.type === 'HANZI_LEGO') renderHanziLegoStep(host, cur);
  else if (cur.type === 'BRUSH_TRACE') renderBrushTraceStep(host, cur);
  else if (cur.type === 'COMIC_CHAT') renderComicChatStep(host, cur);
  else if (cur.type === 'GRAMMAR_QUIZ') renderGrammarQuizStep(host, cur);
  else if (cur.type === 'QUICK_QUIZ') renderQuickQuizStep(host, cur);
  else if (cur.type === 'PINYIN_SOUND') renderPinyinSoundStep(host, cur);
  else if (cur.type === 'PINYIN_TONE_QUIZ') renderPinyinToneQuizStep(host, cur);
  else if (cur.type === 'CELEBRATION') renderCelebrationStep(host);
}

/* ==========================================================================
   STEP 1: WORD DISCOVERY CARD (Color-coded tones + Instant Hanzi Lego Peek!)
   ========================================================================== */
function renderDiscoverStep(host, cur) {
  const w = cur.word;
  const isHard = u.bad.includes(w[3]);
  const firstChar = [...w[0]].find(c => HAN[c]) || [...w[0]][0];
  const han = HAN[firstChar];
  const pieces = han ? [...han[2]].filter(x => !/[⿰-⿿？]/.test(x)) : [];

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-butter">${ic('spark', 15)} Khám phá từ mới</span>
        <div class="row">
          <button type="button" class="btn-sm${isHard ? ' btn-coral' : ''}" onclick="toggleHardWord(${w[3]}, this)">${isHard ? '★ Đã lưu ôn' : '☆ Lưu từ khó'}</button>
        </div>
      </div>

      <div class="discover-center">
        <div class="discover-hanzi-row">
          <span class="discover-hanzi">${esc(w[0])}</span>
          ${sound(w[0], true)}
        </div>
        <div class="discover-pinyin pinyin">${colorPinyin(w[1])}</div>
        <div class="discover-meaning">${esc(w[2])}</div>

        ${pieces.length ? `
          <div class="lego-peek-bar">
            <span class="small-cap">Mảnh ghép chữ ${firstChar}:</span>
            ${pieces.map((pc, idx) => {
              const info = describe(pc, firstChar);
              const isPhon = han[4] === pc;
              return `<span class="lego-chip${isPhon ? ' is-phonetic' : ''}">
                <span class="zh">${pc}</span>
                <span>${esc(info[1].split('·')[0].trim())}</span>
              </span>`;
            }).join('<span style="font-weight:900">+</span>')}
          </div>` : ''}

        <div class="discover-example-box" style="margin-top:8px">
          <div>
            <div class="small-cap" style="margin-bottom:2px">Câu giao tiếp thực tế</div>
            <div class="zh">${esc(w[4])}</div>
          </div>
          ${sound(w[4])}
        </div>
      </div>

      <div class="stage-action-footer">
        <div class="row">
          ${baoAvatar('bao', 40)}
          <span class="muted" style="font-size:0.9rem">Nhấn <b>Space</b> hoặc <b>Enter</b> để đi tiếp thật mượt!</span>
        </div>
        ${btn('Đã hiểu, tiếp tục! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg')}
      </div>
    </div>`;

  if (flow.autoSpeak) setTimeout(() => speak(w[0]), 220);
}

/* ==========================================================================
   STEP 2: SPEED MATCH ("🥟 Hấp Bánh Bao" — Tap Pairs to Pop!)
   ========================================================================== */
function renderSpeedMatchStep(host, cur) {
  const pairs = cur.words.slice(0, 4);
  flow.stepState = {
    pairs,
    left: shuffle(pairs),
    right: shuffle(pairs),
    selLeft: null,
    matched: new Set()
  };
  drawFlowMatch(host, cur);
}

function drawFlowMatch(host, cur) {
  const st = flow.stepState;
  const done = st.matched.size === st.pairs.length;

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-coral">${ic('bao', 16)} ${esc(cur.title || 'Hấp Bánh Bao · Ghép cặp siêu tốc')}</span>
        <span class="sticker-pill is-mint">${st.matched.size} / ${st.pairs.length} cặp</span>
      </div>

      ${done ? `
        <div class="discover-center anim-pop">
          ${storyArt('party', 'Tiểu Bao và Tiểu Trà chúc mừng hấp xong xửng bánh bao', 'celebration-art')}
          <h2 style="font-size:1.7rem">Nóng hổi vừa thổi vừa ăn! (+20 XP)</h2>
          <p class="muted">Bạn ghép sạch toàn bộ cặp từ rồi — mượt như lụa!</p>
        </div>
      ` : `
        <div class="stage-scene-banner">
          ${storyArt('kitchen', 'Bếp hấp bánh bao Tiểu Bao')}
          <div>
            <strong>Chạm 1 chữ Hán bên trái rồi chạm nghĩa đúng bên phải!</strong>
            <span>Mỗi cặp đúng sẽ hấp chín 1 chiếc bánh bao nóng hổi và cộng điểm Combo.</span>
          </div>
        </div>
        <div class="match-grid">
          <div class="match-column">
            ${st.left.map(w => {
              const m = st.matched.has(w[3]);
              const sel = st.selLeft === w[3];
              return `<button type="button" class="match-tile is-zh${m ? ' is-matched' : ''}${sel ? ' is-selected' : ''}" onclick="tapFlowMatch('L', ${w[3]})">${esc(w[0])}</button>`;
            }).join('')}
          </div>
          <div class="match-column">
            ${st.right.map(w => {
              const m = st.matched.has(w[3]);
              return `<button type="button" id="mr-${w[3]}" class="match-tile${m ? ' is-matched' : ''}" onclick="tapFlowMatch('R', ${w[3]})">${esc(w[2])}</button>`;
            }).join('')}
          </div>
        </div>
      `}

      <div class="stage-action-footer">
        <span class="muted">${done ? 'Sẵn sàng qua trò tiếp theo chưa?' : 'Mẹo: Bấm chữ Hán sẽ tự đọc âm luôn đó!'}</span>
        ${done ? btn('Đi tiếp ngay! ' + ic('next', 18), 'nextFlowStep()', 'btn-mint btn-lg') : btn('Bỏ qua vòng này', 'nextFlowStep()', 'btn-ghost btn-sm')}
      </div>
    </div>`;
}

function tapFlowMatch(side, id) {
  const st = flow?.stepState;
  if (!st || st.matched.has(id)) return;
  if (side === 'L') {
    st.selLeft = id;
    playSfx('pop');
    const w = st.pairs.find(x => x[3] === id);
    if (w) speak(w[0]);
    drawFlowMatch($('stageHost'), flow.steps[flow.idx]);
    return;
  }
  if (!st.selLeft) {
    toast('Chọn 1 chữ Hán bên trái trước nhé!');
    return;
  }
  const targetWord = st.pairs.find(x => x[3] === st.selLeft);
  if (st.selLeft === id) {
    st.matched.add(id);
    st.selLeft = null;
    registerFlowScore(true, targetWord);
    drawFlowMatch($('stageHost'), flow.steps[flow.idx]);
  } else {
    registerFlowScore(false, targetWord);
    const el = $('mr-' + id);
    if (el) {
      el.classList.add('is-wrong');
      setTimeout(() => el.classList.remove('is-wrong'), 380);
    }
  }
}

/* ==========================================================================
   STEP 3: TONE ROLLERCOASTER ("🎢 Tàu Lượn Thanh Điệu")
   ========================================================================== */
function renderToneCoasterStep(host, cur) {
  const w = cur.word;
  const firstSyl = w[1].split(/\s+/)[0];
  const correctTone = detectTone(firstSyl);
  const cleanSyl = stripToneMarks(firstSyl);

  flow.stepState = { answered: false, correctTone, word: w };

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-sky">${ic('spark', 15)} Tàu Lượn Thanh Điệu</span>
        <span class="sticker-pill">Luyện tai bắt thanh 1–4</span>
      </div>

      <div class="stage-scene-banner">
        ${storyArt('tones', 'Bay cùng chim giấy qua 4 ngọn đồi thanh điệu')}
        <div>
          <strong>Nghe phát âm và chọn đúng đường tàu lượn thanh 1–4!</strong>
          <span>Âm cần bắt thanh: <b style="color:var(--coral-deep)">${esc(cleanSyl)}</b> · Nghĩa: ${esc(w[2])}</span>
        </div>
      </div>

      <div class="discover-center">
        <div class="discover-hanzi-row">
          <span class="discover-hanzi" style="font-size:clamp(3rem,6vw,4.2rem)">${esc(w[0])}</span>
          ${sound(w[0], true)}
        </div>
      </div>

      <div class="tone-grid">
        ${[1, 2, 3, 4].map(t => `
          <button type="button" class="tone-card-btn t-opt-${t}" data-tone="${t}" onclick="gradeToneCoaster(${t}, this)">
            ${toneCurveSvg(t, 84)}
            <strong style="font-size:1rem">${TONE_META[t].name}</strong>
            <small class="muted">${TONE_META[t].desc}</small>
          </button>`).join('')}
      </div>

      <div id="stageFeedback"></div>

      <div class="stage-action-footer">
        <span class="muted">Bấm nút loa để nghe lại bao nhiêu lần cũng được!</span>
        <span id="stageNextSlot">${btn('Bỏ qua', 'nextFlowStep()', 'btn-ghost btn-sm')}</span>
      </div>
    </div>`;

  if (flow.autoSpeak) setTimeout(() => speak(w[0]), 220);
}

function gradeToneCoaster(chosen, el) {
  const st = flow?.stepState;
  if (!st || st.answered) return;
  st.answered = true;
  const ok = chosen === st.correctTone;
  registerFlowScore(ok, st.word);

  document.querySelectorAll('.tone-card-btn').forEach(b => {
    b.disabled = true;
    const t = +b.dataset.tone;
    if (t === st.correctTone) b.classList.add('is-correct');
    else if (t === chosen) b.classList.add('is-wrong');
  });

  $('stageFeedback').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <div class="row">
      ${baoAvatar(ok ? 'bao' : 'tra', 48)}
      <div>
        <strong>${ok ? 'Tai siêu nhạy! Chuẩn ' + TONE_META[st.correctTone].name + '!' : 'Gần đúng rồi! Đây là ' + TONE_META[st.correctTone].name + ' (' + TONE_META[st.correctTone].desc + ')'}</strong>
        <div class="pinyin" style="font-size:1.1rem">${esc(st.word[0])} · ${colorPinyin(st.word[1])} — ${esc(st.word[2])}</div>
      </div>
    </div>
  </div>`;
  $('stageNextSlot').innerHTML = btn('Tiếp tục! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg');
}

/* ==========================================================================
   STEP 4: HANZI LEGO BUILDER ("🧩 Xếp Khối Chữ Hán")
   ========================================================================== */
function renderHanziLegoStep(host, cur) {
  const distractors = ['口', '木', '氵', '亻', '女', '日', '月', '心', '火', '艹', '讠', '手']
    .filter(x => !cur.pieces.includes(x));
  const bank = shuffle([...cur.pieces, ...shuffle(distractors).slice(0, 3)]);

  flow.stepState = {
    slots: [null, null],
    bank,
    solved: false,
    cur
  };
  drawHanziLego(host);
}

function drawHanziLego(host) {
  const st = flow.stepState;
  const cur = st.cur;
  const ready = st.slots[0] && st.slots[1];

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-plum">${ic('lego', 16)} Xếp Khối Chữ Hán (Hanzi Lego)</span>
        <span class="sticker-pill is-butter">Lắp 2 mảnh tạo chữ chuẩn</span>
      </div>

      <div class="stage-scene-banner">
        ${storyArt('lego', 'Tiểu Bao và Tiểu Trà xếp khối gỗ chữ Hán')}
        <div>
          <strong>Lắp 2 mảnh bộ thủ tạo thành chữ có nghĩa “${esc(cur.word[2])}”</strong>
          <span>Đọc là <span class="pinyin">${colorPinyin(cur.pinyin)}</span> — chạm từng mảnh bên dưới để đặt vào ô!</span>
        </div>
      </div>

      <div class="discover-center">
        <div class="lego-blueprint">
          ${[0, 1].map(idx => `
            <div class="lego-slot${st.slots[idx] ? ' is-filled' : ''}" onclick="clearLegoSlot(${idx})" title="Bấm để tháo mảnh">
              ${st.slots[idx] || '<span style="font-size:1rem;opacity:0.45">Mảnh ' + (idx + 1) + '</span>'}
            </div>
          `).join('<span style="font-size:1.8rem;font-weight:900">+</span>')}
          <span style="font-size:1.8rem;font-weight:900">=</span>
          <div class="lego-result-box${st.solved ? ' anim-pop' : ''}">
            ${st.solved ? esc(cur.char) : '?'}
          </div>
        </div>
      </div>

      <div class="lego-bank">
        ${st.bank.map(pc => {
          const used = st.slots.includes(pc);
          const info = describe(pc, cur.char);
          return `<button type="button" class="lego-block-btn${used ? ' is-used' : ''}" onclick="pickLegoBlock('${pc}')">
            <span class="zh">${pc}</span>
            <small>${esc(info[1].split('·')[0].trim())}</small>
          </button>`;
        }).join('')}
      </div>

      <div id="stageFeedback">${st.feedback || ''}</div>

      <div class="stage-action-footer">
        <span class="muted">${st.solved ? 'Khớp cực mượt!' : 'Chạm vào 2 mảnh Lego bên trên để lắp vào khung.'}</span>
        ${st.solved
          ? btn('Đi tiếp! ' + ic('next', 18), 'nextFlowStep()', 'btn-mint btn-lg')
          : btn('Bỏ qua', 'nextFlowStep()', 'btn-ghost btn-sm')}
      </div>
    </div>`;
}

function pickLegoBlock(pc) {
  const st = flow?.stepState;
  if (!st || st.solved) return;
  const emptyIdx = st.slots.indexOf(null);
  if (emptyIdx === -1) return;
  playSfx('pop');
  st.slots[emptyIdx] = pc;

  if (st.slots[0] && st.slots[1]) {
    const chosenSet = new Set(st.slots);
    const targetSet = new Set(st.cur.pieces);
    const ok = st.cur.pieces.every(p => chosenSet.has(p));
    if (ok) {
      st.solved = true;
      registerFlowScore(true, st.cur.word);
      speak(st.cur.char);
      st.feedback = `<div class="stage-feedback-bar is-ok">
        <div class="row">${baoAvatar('bao', 46)}<div>
          <strong>Lắp chuẩn không cần chỉnh! ${st.cur.pieces.join(' + ')} = ${st.cur.char}</strong>
          <div class="muted">${esc(st.cur.word[0])} (${esc(st.cur.word[1])}) · ${esc(st.cur.word[2])}</div>
        </div></div>
      </div>`;
    } else {
      registerFlowScore(false, st.cur.word);
      st.feedback = `<div class="stage-feedback-bar is-err">
        <div class="row">${baoAvatar('tra', 46)}<div>
          <strong>Hai mảnh này chưa khớp chữ ${esc(st.cur.word[2])}!</strong>
          <div class="muted">Gợi ý: Mảnh đầu là bộ <b class="zh">${st.cur.pieces[0]}</b>. Thử lắp lại nhé!</div>
        </div></div>
      </div>`;
      setTimeout(() => {
        if (flow?.stepState === st && !st.solved) {
          st.slots = [null, null];
          drawHanziLego($('stageHost'));
        }
      }, 650);
    }
  }
  drawHanziLego($('stageHost'));
}

function clearLegoSlot(idx) {
  const st = flow?.stepState;
  if (!st || st.solved || !st.slots[idx]) return;
  st.slots[idx] = null;
  playSfx('pop');
  drawHanziLego($('stageHost'));
}

/* ==========================================================================
   STEP 5: INTERACTIVE BRUSH TRACE (Ô Mễ Tự Right on Stage!)
   ========================================================================== */
function renderBrushTraceStep(host, cur) {
  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-coral">${ic('brush', 16)} ${esc(cur.label || 'Xưởng Vẽ Bút Lông')}</span>
        <span class="sticker-pill is-butter">Tô nét trực tiếp bằng chuột/tay</span>
      </div>

      <div class="stage-scene-banner">
        ${storyArt('brush', 'Xưởng thư pháp Tiểu Bao và Tiểu Trà')}
        <div>
          <strong>Luyện nét chuẩn trong ô chữ Mễ (米字格)</strong>
          <span>Xem Tiểu Bao vẽ mẫu thứ tự nét rồi dùng chuột hoặc tay tô theo ngay nhé!</span>
        </div>
      </div>

      ${inkPane(cur.chars)}

      <div class="stage-action-footer">
        <span class="muted">Vẽ xong 1 chữ là có thể đi tiếp hoặc tập thêm chữ khác!</span>
        ${btn('Tiếp tục bài học ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg')}
      </div>
    </div>`;

  const first = [...cur.chars][0];
  setTimeout(() => draw(first), 80);
}

/* ==========================================================================
   STEP 6: COMIC CHAT DIALOGUE ("💬 Nhắn Tin Cùng Tiểu Bao")
   ========================================================================== */
function renderComicChatStep(host, cur) {
  const dayData = cur.dayData;
  const replyText = dayData.pair[3] || dayData.s;
  const segs = splitSentenceTiles(replyText);

  flow.stepState = {
    target: segs.join(''),
    bank: shuffle(segs.map((txt, idx) => ({ id: idx, txt }))),
    chosen: [],
    solved: false,
    dayData
  };
  drawComicChat(host);
  if (flow.autoSpeak) setTimeout(() => speak(dayData.pair[0]), 220);
}

function splitSentenceTiles(sentence) {
  const clean = sentence.replace(/[。？！?!.,，]/g, '').trim();
  const known = d ? d.words.map(w => w[0]).sort((a, b) => b.length - a.length) : [];
  const out = [];
  let rest = clean;
  while (rest.length) {
    const match = known.find(w => rest.startsWith(w));
    if (match) {
      out.push(match);
      rest = rest.slice(match.length);
    } else {
      out.push(rest.slice(0, rest.length > 5 ? 2 : 1));
      rest = rest.slice(rest.length > 5 ? 2 : 1);
    }
  }
  return out.length >= 2 ? out : [...clean];
}

function drawComicChat(host) {
  const st = flow.stepState;
  const dayData = st.dayData;

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-sky">${ic('chat', 16)} Nhắn Tin Cùng Tiểu Bao</span>
        <span class="sticker-pill is-butter">Ghép câu trả lời giao tiếp</span>
      </div>

      <div class="chat-thread">
        <div class="chat-row">
          ${baoAvatar('bao', 48)}
          <div class="chat-msg">
            <div class="row" style="justify-content:space-between">
              <span class="zh" style="font-size:1.35rem">${esc(dayData.pair[0])}</span>
              ${sound(dayData.pair[0])}
            </div>
            <div class="pinyin" style="font-size:0.95rem">${colorPinyin(dayData.pair[1])}</div>
            <div class="muted" style="font-size:0.9rem">${esc(dayData.pair[2])}</div>
          </div>
        </div>

        <div class="chat-row is-me">
          ${baoAvatar('tra', 44)}
          <div class="chat-msg" style="width:78%">
            <div class="small-cap" style="margin-bottom:4px">Trả lời bằng tiếng Trung: “${esc(dayData.pair[5] || 'Chọn từ ghép câu trả lời')}”</div>
            <div class="chat-tray">
              ${st.chosen.length
                ? st.chosen.map((item, idx) => `<button type="button" class="word-tile-btn is-picked" onclick="removeChatTile(${idx})">${esc(item.txt)}</button>`).join('')
                : '<span class="muted" style="font-size:0.9rem">Chạm các mảnh chữ bên dưới để ghép câu trả lời…</span>'}
            </div>
          </div>
        </div>
      </div>

      <div class="word-tile-bank">
        ${st.bank.map(item => {
          const used = st.chosen.some(c => c.id === item.id);
          return `<button type="button" class="word-tile-btn" ${used ? 'disabled style="opacity:0.3"' : ''} onclick="pickChatTile(${item.id})">${esc(item.txt)}</button>`;
        }).join('')}
      </div>

      <div id="stageFeedback">${st.feedback || ''}</div>

      <div class="stage-action-footer">
        <div class="row">
          ${!st.solved ? btn('Gợi ý nghe câu mẫu', `speak(${JSON.stringify(dayData.pair[3])})`, 'btn-soft btn-sm') : ''}
        </div>
        ${st.solved
          ? btn('Đi tiếp! ' + ic('next', 18), 'nextFlowStep()', 'btn-mint btn-lg')
          : btn('Gửi tin nhắn ' + ic('next', 16), 'checkComicChat()', 'btn-coral', st.chosen.length ? '' : 'disabled')}
      </div>
    </div>`;
}

function pickChatTile(id) {
  const st = flow?.stepState;
  if (!st || st.solved) return;
  const item = st.bank.find(x => x.id === id);
  if (!item || st.chosen.some(x => x.id === id)) return;
  playSfx('pop');
  st.chosen.push(item);
  drawComicChat($('stageHost'));
}
function removeChatTile(idx) {
  const st = flow?.stepState;
  if (!st || st.solved) return;
  playSfx('pop');
  st.chosen.splice(idx, 1);
  drawComicChat($('stageHost'));
}
function checkComicChat() {
  const st = flow?.stepState;
  if (!st || st.solved) return;
  const built = st.chosen.map(x => x.txt).join('');
  if (built === st.target) {
    st.solved = true;
    registerFlowScore(true);
    speak(st.dayData.pair[3]);
    st.feedback = `<div class="stage-feedback-bar is-ok">
      <div class="row">${baoAvatar('bao', 44)}<div>
        <strong>Phản xạ đỉnh quá!</strong>
        <div class="pinyin">${colorPinyin(st.dayData.pair[4])}</div>
      </div></div>
    </div>`;
  } else {
    registerFlowScore(false);
    st.feedback = `<div class="stage-feedback-bar is-err">
      <div class="row">${baoAvatar('tra', 44)}<div>
        <strong>Thứ tự hơi lệch xíu!</strong>
        <div class="muted">Mẫu đúng bắt đầu bằng <b class="zh">${esc(st.target.slice(0, 2))}</b>… Bấm vào mảnh chữ để xếp lại nhé!</div>
      </div></div>
    </div>`;
  }
  drawComicChat($('stageHost'));
}

/* ==========================================================================
   STEP 7: VISUAL GRAMMAR QUICK CHALLENGE
   ========================================================================== */
function renderGrammarQuizStep(host, cur) {
  const dayData = cur.dayData;
  const ans = dayData.challenge[0];
  const opts = shuffle(dayData.challenge.slice(0, 3));
  flow.stepState = { answered: false, ans, dayData };

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-butter">${ic('book', 16)} Mẹo Ngữ Pháp 10 Giây</span>
        <span class="sticker-pill is-sky">Điền vào chỗ trống</span>
      </div>

      <div class="comic-card comic-card-yellow" style="padding:14px 18px;box-shadow:var(--shadow-sm)">
        <div class="small-cap" style="margin-bottom:4px">Bí kíp hôm nay</div>
        <p style="font-size:1rem">${esc(dayData.g)}</p>
      </div>

      <div class="discover-center">
        <div class="discover-hanzi" style="font-size:clamp(1.8rem,4vw,2.6rem)">
          ${esc(dayData.s.replaceAll(ans, ' [ ___ ] '))}
        </div>
      </div>

      <div class="choice-grid" style="grid-template-columns:repeat(${opts.length},minmax(0,1fr))">
        ${opts.map((opt, idx) => `
          <button type="button" class="choice-btn" data-val="${esc(opt)}" onclick="gradeGrammarQuiz(this)">
            <span class="opt-num">${idx + 1}</span>
            <span class="zh" style="font-size:1.5rem">${esc(opt)}</span>
          </button>`).join('')}
      </div>

      <div id="stageFeedback"></div>

      <div class="stage-action-footer">
        <span class="muted">Áp dụng bí kíp bên trên chọn từ chuẩn nhất!</span>
        <span id="stageNextSlot">${btn('Bỏ qua', 'nextFlowStep()', 'btn-ghost btn-sm')}</span>
      </div>
    </div>`;
}

function gradeGrammarQuiz(el) {
  const st = flow?.stepState;
  if (!st || st.answered) return;
  st.answered = true;
  const ok = el.dataset.val === st.ans;
  registerFlowScore(ok);
  speak(st.dayData.s);

  document.querySelectorAll('#stageHost .choice-btn').forEach(b => {
    b.disabled = true;
    if (b.dataset.val === st.ans) b.classList.add('is-correct');
    else if (b === el) b.classList.add('is-wrong');
  });

  $('stageFeedback').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <div class="row">${baoAvatar(ok ? 'bao' : 'tra', 44)}<div>
      <strong>${ok ? 'Chính xác tuyệt đối!' : 'Đáp án đúng là: ' + esc(st.ans)}</strong>
      <div class="muted">${esc(st.dayData.challenge[3])}</div>
    </div></div>
  </div>`;
  $('stageNextSlot').innerHTML = btn('Về đích ngay! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg');
}

/* ==========================================================================
   STEP 8: SMART RETRY / QUICK QUIZ CARD
   ========================================================================== */
function renderQuickQuizStep(host, cur) {
  const w = cur.word;
  const pool = (cur.pool || all).filter(x => x[3] !== w[3]);
  const opts = shuffle([w, ...shuffle(pool).slice(0, 3)]);
  flow.stepState = { answered: false, word: w };

  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill ${cur.isRetry ? 'is-coral' : 'is-mint'}">${ic('spark', 15)} ${cur.isRetry ? 'Phục thù từ vừa nhầm!' : 'Thử thách phản xạ nhanh'}</span>
        ${sound(w[0])}
      </div>

      <div class="discover-center">
        <span class="discover-hanzi">${esc(w[0])}</span>
        <div class="pinyin" style="font-size:1.15rem">${colorPinyin(w[1])}</div>
      </div>

      <div class="choice-grid">
        ${opts.map((opt, idx) => `
          <button type="button" class="choice-btn" data-id="${opt[3]}" onclick="gradeQuickQuiz(${opt[3]}, this)">
            <span class="opt-num">${idx + 1}</span>
            <span>${esc(opt[2])}</span>
          </button>`).join('')}
      </div>

      <div id="stageFeedback"></div>

      <div class="stage-action-footer">
        <span class="muted">${cur.isRetry ? 'Làm đúng câu này để xóa dấu từ khó!' : 'Chọn nghĩa tiếng Việt đúng nhất.'}</span>
        <span id="stageNextSlot"></span>
      </div>
    </div>`;

  if (flow.autoSpeak) setTimeout(() => speak(w[0]), 180);
}

function gradeQuickQuiz(chosenId, el) {
  const st = flow?.stepState;
  if (!st || st.answered) return;
  st.answered = true;
  const ok = chosenId === st.word[3];
  registerFlowScore(ok, st.word);

  document.querySelectorAll('#stageHost .choice-btn').forEach(b => {
    b.disabled = true;
    if (+b.dataset.id === st.word[3]) b.classList.add('is-correct');
    else if (b === el) b.classList.add('is-wrong');
  });

  $('stageFeedback').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <div class="row">${baoAvatar(ok ? 'bao' : 'tra', 44)}<div>
      <strong>${ok ? 'Chuẩn không cần chỉnh!' : 'Ghi nhớ lại: ' + esc(st.word[0]) + ' = ' + esc(st.word[2])}</strong>
    </div></div>
  </div>`;
  $('stageNextSlot').innerHTML = btn('Tiếp tục! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg');
}

/* ==========================================================================
   DAY 1 SPECIAL STEPS: PINYIN SOUND BOARD & AUDIO TONE QUIZ
   ========================================================================== */
function renderPinyinSoundStep(host, cur) {
  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-butter">${ic('sound', 16)} Nghe & Chạm Pinyin</span>
        <span class="sticker-pill is-sky">Ngày 01 · Nhập môn</span>
      </div>
      <div class="discover-center">
        <h2 style="font-size:1.7rem">${esc(cur.title)}</h2>
        <p class="muted">${esc(cur.note)}</p>
        <div class="tabs" style="justify-content:center;margin-top:10px">
          ${cur.keys.map(k => `<button type="button" class="btn-lg btn-butter" onclick="play('${k}')">${ic('sound', 20)} ${esc(tone(k))}</button>`).join('')}
        </div>
      </div>
      <div class="stage-action-footer">
        <span class="muted">Bấm từng nút vàng để nghe giọng chuẩn bản xứ!</span>
        ${btn('Nghe xong, làm mini-game! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg')}
      </div>
    </div>`;
  setTimeout(() => play(cur.keys[0]), 240);
}

function renderPinyinToneQuizStep(host, cur) {
  flow.stepState = { answered: false, key: cur.key };
  host.innerHTML = `
    <div class="stage-card">
      <div class="stage-tag-row">
        <span class="sticker-pill is-coral">${ic('spark', 15)} Bắt Âm Pinyin</span>
        <span class="sticker-pill">Luyện tai siêu tốc</span>
      </div>
      <div class="discover-center">
        <p class="muted">Nghe âm thanh và chọn đúng chữ Pinyin vừa đọc!</p>
        ${btn(ic('sound', 24) + ' Bấm để nghe âm mẫu', `play('${cur.key}')`, 'btn-butter btn-lg')}
      </div>
      <div class="choice-grid">
        ${shuffle(cur.pool).map((k, idx) => `
          <button type="button" class="choice-btn" data-key="${k}" onclick="gradePinyinTone('${k}', this)">
            <span class="opt-num">${idx + 1}</span>
            <span class="pinyin" style="font-size:1.45rem">${esc(tone(k))}</span>
          </button>`).join('')}
      </div>
      <div id="stageFeedback"></div>
      <div class="stage-action-footer">
        <span class="muted">Nghe kỹ thanh điệu cao – thấp nhé!</span>
        <span id="stageNextSlot"></span>
      </div>
    </div>`;
  setTimeout(() => play(cur.key), 240);
}

function gradePinyinTone(k, el) {
  const st = flow?.stepState;
  if (!st || st.answered) return;
  st.answered = true;
  const ok = k === st.key;
  registerFlowScore(ok);
  document.querySelectorAll('#stageHost .choice-btn').forEach(b => {
    b.disabled = true;
    if (b.dataset.key === st.key) b.classList.add('is-correct');
    else if (b === el) b.classList.add('is-wrong');
  });
  $('stageFeedback').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <div class="row">${baoAvatar(ok ? 'bao' : 'tra', 44)}<div>
      <strong>${ok ? 'Chuẩn xác! ' + esc(tone(st.key)) : 'Âm vừa đọc là: ' + esc(tone(st.key))}</strong>
    </div></div>
  </div>`;
  $('stageNextSlot').innerHTML = btn('Tiếp tục! ' + ic('next', 18), 'nextFlowStep()', 'btn-coral btn-lg');
}

/* ==========================================================================
   STEP FINAL: CELEBRATION CONFETTI SCREEN + AUTO-MARK DAY DONE
   ========================================================================== */
function renderCelebrationStep(host) {
  playSfx('win');
  const dayNum = flow.dayNum;
  const totalSteps = dayNum === 1 ? 4 : dayNum <= 73 ? 4 : dayNum <= 84 ? 5 : 3;
  if (flow.focus === 'full') {
    for (let j = 0; j < totalSteps; j++) u.done[dayNum + '-' + j] = true;
    awardXp(40);
    flow.xpEarned += 40;
    save();
  }
  const acc = flow.totalChecks ? Math.round((flow.correctCount / flow.totalChecks) * 100) : 100;
  const colors = ['#EF5B4C', '#FFE066', '#7ED39B', '#79C7E3', '#FFB58A', '#C4A1FF'];
  const confetti = Array.from({ length: 24 }, (_, i) => {
    const left = (i * 4.2 + (i % 3) * 1.5).toFixed(1);
    const delay = ((i % 7) * 0.14).toFixed(2);
    return `<span class="confetti-piece" style="left:${left}%;background:${colors[i % colors.length]};animation-delay:${delay}s"></span>`;
  }).join('');

  host.innerHTML = `
    <div class="stage-card celebration-card anim-pop">
      <div class="confetti-layer" aria-hidden="true">${confetti}</div>
      <div class="sticker-pill is-mint" style="z-index:2">${ic('trophy', 16)} Hoàn thành xuất sắc Ngày ${String(dayNum).padStart(2, '0')}!</div>

      <div style="z-index:2;display:flex;flex-direction:column;align-items:center;gap:12px">
        ${storyArt('party', 'Tiểu Bao và Tiểu Trà ăn mừng hoàn thành bài học', 'celebration-art anim-bob')}
        <h2 style="font-size:2rem">Tuyệt vời ông mặt trời!</h2>
        <p class="muted">Tiểu Bao & Tiểu Trà đã đóng dấu hoàn thành cho bạn rồi!</p>
      </div>

      <div class="stat-trio" style="z-index:2">
        <div class="stat-box" style="background:var(--butter)">
          <span class="small-cap">Bánh bao XP</span>
          <strong>+${flow.xpEarned}</strong>
        </div>
        <div class="stat-box" style="background:var(--mint-soft)">
          <span class="small-cap">Độ chính xác</span>
          <strong>${acc}%</strong>
        </div>
        <div class="stat-box" style="background:var(--coral-soft)">
          <span class="small-cap">Combo đỉnh nhất</span>
          <strong>x${flow.maxCombo}</strong>
        </div>
      </div>

      <div class="row" style="z-index:2;justify-content:center">
        ${btn('Về trang bài học', 'exitGuidedLesson()', 'btn-soft')}
        ${dayNum < 90 ? btn('Học tiếp Ngày ' + String(dayNum + 1).padStart(2, '0') + ' ' + ic('next', 18), `go(${dayNum + 1});startGuidedLesson('full')`, 'btn-coral btn-lg') : btn('Xem bản đồ 90 ngày', 'pop("menu")', 'btn-coral btn-lg')}
      </div>
    </div>`;
}
