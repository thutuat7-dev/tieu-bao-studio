/* ==========================================================================
   GAMES.JS — Smart Interactive Playground ("Sân chơi thông minh")
   1. Smart Adaptive SRS Trainer (targets weak & low-mastery words!)
   2. 60s Hấp Bánh Bao Speed Arcade (timed combo blitz + high score!)
   3. Tone Rollercoaster Lab (visual 4-tone contour ear trainer!)
   4. Hanzi Lego Lab (build real HSK characters from verified radicals!)
   ========================================================================== */

let arcadeTimer = null;
let gameState = null;

function stopArcadeTimer() {
  if (arcadeTimer) {
    clearInterval(arcadeTimer);
    arcadeTimer = null;
  }
}

function getLearnedPool() {
  const maxDay = Math.max(n, ...Object.keys(u.done).map(k => parseInt(k, 10) || 0), 5);
  const slice = DATA.slice(0, Math.min(DATA.length, Math.max(5, maxDay))).flatMap(x => x.words);
  return slice.length ? slice : all.slice(0, 60);
}

function renderPlaygroundPage() {
  stopArcadeTimer();
  const st = getStats();
  const weakCount = u.bad.length;
  const masteredCount = Object.values(st.mastery || {}).filter(v => v >= 2).length;

  showPage(
    'Sân chơi thông minh',
    'Học mà chơi — luyện phản xạ nhanh, bắt thanh điệu, lắp ghép chữ Hán & ôn thông minh',
    `
      <div class="arcade-grid">
        <div class="arcade-card card-mint">
          <div class="arcade-cover">
            ${storyArt('party', 'Tiểu Bao và Tiểu Trà cổ vũ ôn tập thông minh')}
            <span class="sticker-pill arcade-cover-pill">${weakCount ? weakCount + ' từ cần cứu' : 'Đang rất vững'}</span>
          </div>
          <div class="arcade-body">
            <div>
              <h3>Ôn Thông Minh (Smart SRS)</h3>
              <p class="muted" style="font-size:0.9rem;margin-top:4px">Tự lọc các từ bạn hay quên & từ sắp rơi trí nhớ để lật thẻ ôn nhanh trong 2 phút.</p>
            </div>
            ${btn(ic('play', 16) + ' Bắt đầu ôn ngay', 'launchSmartSrs()', 'btn-mint')}
          </div>
        </div>

        <div class="arcade-card card-coral">
          <div class="arcade-cover">
            ${storyArt('kitchen', 'Tiểu Bao và Tiểu Trà hấp bánh bao siêu tốc')}
            <span class="sticker-pill arcade-cover-pill">Kỷ lục: ${st.bestArcade || 0} điểm</span>
          </div>
          <div class="arcade-body">
            <div>
              <h3>Hấp Bánh Bao 60 Giây</h3>
              <p class="muted" style="font-size:0.9rem;margin-top:4px">Đấu trường nối cặp chữ Hán – nghĩa siêu tốc! Tạo chuỗi Combo x2, x3, x5 cực cuốn.</p>
            </div>
            ${btn(ic('play', 16) + ' Chơi 60 giây!', 'launchBaoziArcade()', 'btn-coral')}
          </div>
        </div>

        <div class="arcade-card card-sky">
          <div class="arcade-cover">
            ${storyArt('tones', 'Tiểu Bao và Tiểu Trà cưỡi chim giấy qua 4 ngọn đồi thanh điệu')}
            <span class="sticker-pill arcade-cover-pill">4 Thanh điệu</span>
          </div>
          <div class="arcade-body">
            <div>
              <h3>Tàu Lượn Thanh Điệu</h3>
              <p class="muted" style="font-size:0.9rem;margin-top:4px">Nghe âm và chọn đúng đường cong thanh 1–2–3–4. Chữa dứt điểm bệnh đọc sai thanh!</p>
            </div>
            ${btn(ic('play', 16) + ' Luyện tai ngay', 'launchToneLab()', 'btn-sky')}
          </div>
        </div>

        <div class="arcade-card card-plum">
          <div class="arcade-cover">
            ${storyArt('lego', 'Tiểu Bao và Tiểu Trà xếp khối gỗ Hanzi Lego')}
            <span class="sticker-pill arcade-cover-pill">Xếp khối Hán tự</span>
          </div>
          <div class="arcade-body">
            <div>
              <h3>Xưởng Hanzi Lego</h3>
              <p class="muted" style="font-size:0.9rem;margin-top:4px">Lắp ghép các bộ thủ gợi nghĩa + gợi âm thành chữ Hán hoàn chỉnh siêu dễ nhớ.</p>
            </div>
            ${btn(ic('play', 16) + ' Xếp chữ ngay', 'launchLegoLab()', 'btn-butter')}
          </div>
        </div>
      </div>

      <div id="arcadeStage" class="arcade-live-stage">
        <div class="comic-card comic-card-yellow">
          <div class="bar">
            <div class="row" style="gap:14px">
              <div class="row" style="gap:0">
                ${baoAvatar('bao', 56)}
                <span style="margin-left:-12px">${baoAvatar('tra', 56)}</span>
              </div>
              <div>
                <h3>Trạng thái trí nhớ của ${esc(u.name)}</h3>
                <div class="tabs" style="margin-top:8px">
                  <span class="sticker-pill is-butter">${ic('bao', 15)} ${st.xp || 0} XP</span>
                  <span class="sticker-pill is-mint">${ic('check', 15)} ${masteredCount} từ thành thạo</span>
                  <span class="sticker-pill is-coral">${ic('flame', 15)} ${weakCount} từ cần ôn</span>
                </div>
              </div>
            </div>
            ${btn('Chơi ngay Hấp Bánh Bao 60s →', 'launchBaoziArcade()', 'btn-coral')}
          </div>
        </div>
      </div>
    `,
    'san-choi'
  );
}

/* ==========================================================================
   GAME 1: SMART ADAPTIVE SRS TRAINER
   ========================================================================== */
function launchSmartSrs() {
  stopArcadeTimer();
  playSfx('pop');
  const st = getStats();
  const pool = getLearnedPool();
  // Smart priority: weak words first -> lowest mastery -> random fresh learned words
  const weak = u.bad.map(id => byId[id]).filter(Boolean);
  const rest = shuffle(pool.filter(w => !u.bad.includes(w[3])))
    .sort((a, b) => (st.mastery[a[3]] || 0) - (st.mastery[b[3]] || 0));
  const deck = [...weak, ...rest].slice(0, 12);

  gameState = { mode: 'srs', deck, idx: 0, flipped: false, reviewed: 0 };
  drawSmartSrs();
  $('arcadeStage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function drawSmartSrs() {
  const box = $('arcadeStage');
  if (!box || !gameState) return;
  if (gameState.idx >= gameState.deck.length) {
    playSfx('win');
    box.innerHTML = `<div class="stage-card celebration-card anim-pop" style="min-height:360px">
      ${baoDuo('party', 200)}
      <h2>Đã ôn xong ${gameState.reviewed} thẻ thông minh!</h2>
      <p class="muted">Bộ não của bạn vừa củng cố trí nhớ dài hạn thêm một nấc nữa!</p>
      <div class="row">${btn('Ôn thêm lượt mới', 'launchSmartSrs()', 'btn-mint btn-lg')}${btn('Chơi Hấp Bánh Bao 60s', 'launchBaoziArcade()', 'btn-coral')}</div>
    </div>`;
    return;
  }

  const w = gameState.deck[gameState.idx];
  const st = getStats();
  const lv = st.mastery[w[3]] || 0;
  const lvLabel = lv >= 2 ? 'Thành thạo' : lv === 1 ? 'Đang nhớ' : 'Cần củng cố';
  const lvClass = lv >= 2 ? 'is-mint' : lv === 1 ? 'is-butter' : 'is-coral';

  box.innerHTML = `<div class="stage-card anim-stage" style="min-height:400px">
    <div class="stage-tag-row">
      <span class="sticker-pill is-mint">${ic('spark', 15)} Ôn Thông Minh · Thẻ ${gameState.idx + 1}/${gameState.deck.length}</span>
      <span class="sticker-pill ${lvClass}">${lvLabel}</span>
    </div>

    <div class="discover-center" style="cursor:pointer" onclick="flipSmartSrs()">
      <div class="discover-hanzi-row">
        <span class="discover-hanzi">${esc(w[0])}</span>
        ${sound(w[0], true)}
      </div>
      ${gameState.flipped ? `
        <div class="discover-pinyin pinyin anim-pop">${colorPinyin(w[1])}</div>
        <div class="discover-meaning anim-pop">${esc(w[2])}</div>
        <div class="discover-example-box" style="margin-top:6px" onclick="event.stopPropagation()">
          <span class="zh">${esc(w[4])}</span>
          ${sound(w[4])}
        </div>
      ` : `
        <button type="button" class="btn-butter" style="margin-top:8px">Chạm để lật xem nghĩa & Pinyin</button>
      `}
    </div>

    <div class="stage-action-footer" style="justify-content:center">
      ${gameState.flipped ? `
        <div class="row" style="justify-content:center">
          ${btn('Quên rồi (Học lại)', 'rateSmartSrs(0)', 'btn-coral')}
          ${btn('Hơi nhớ (+5 XP)', 'rateSmartSrs(1)', 'btn-butter')}
          ${btn('Thuộc làu! (+15 XP)', 'rateSmartSrs(2)', 'btn-mint')}
        </div>
      ` : `<span class="muted">Thử nhớ lại nghĩa trước khi lật thẻ nhé!</span>`}
    </div>
  </div>`;
}

function flipSmartSrs() {
  if (!gameState || gameState.mode !== 'srs') return;
  gameState.flipped = !gameState.flipped;
  playSfx('pop');
  if (gameState.flipped) speak(gameState.deck[gameState.idx][0]);
  drawSmartSrs();
}

function rateSmartSrs(score) {
  if (!gameState || gameState.mode !== 'srs') return;
  const w = gameState.deck[gameState.idx];
  if (score === 0) {
    recordWordResult(w[3], false);
    gameState.deck.push(w); // Re-queue intelligently!
    playSfx('err');
  } else {
    recordWordResult(w[3], true);
    awardXp(score === 2 ? 15 : 5);
    playSfx(score === 2 ? 'combo' : 'ok');
  }
  gameState.reviewed++;
  gameState.idx++;
  gameState.flipped = false;
  drawSmartSrs();
}

/* ==========================================================================
   GAME 2: 60-SECOND HẤP BÁNH BAO SPEED ARCADE
   ========================================================================== */
function launchBaoziArcade() {
  stopArcadeTimer();
  playSfx('pop');
  const pool = getLearnedPool();
  gameState = {
    mode: 'arcade',
    pool,
    timeLeft: 60,
    score: 0,
    combo: 0,
    maxCombo: 0,
    clearedBoards: 0,
    selLeft: null,
    matched: new Set(),
    pairs: [],
    left: [],
    right: []
  };
  nextArcadeBoard();
  drawBaoziArcade();
  $('arcadeStage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  arcadeTimer = setInterval(() => {
    if (!gameState || gameState.mode !== 'arcade') return stopArcadeTimer();
    gameState.timeLeft--;
    const tEl = $('arcadeClock');
    if (tEl) tEl.textContent = gameState.timeLeft + 's';
    if (gameState.timeLeft <= 0) {
      stopArcadeTimer();
      finishBaoziArcade();
    }
  }, 1000);
}

function nextArcadeBoard() {
  const sample = shuffle(gameState.pool).slice(0, 4);
  gameState.pairs = sample;
  gameState.left = shuffle(sample);
  gameState.right = shuffle(sample);
  gameState.selLeft = null;
  gameState.matched = new Set();
}

function drawBaoziArcade() {
  const box = $('arcadeStage');
  if (!box || !gameState) return;
  const mult = gameState.combo >= 6 ? 3 : gameState.combo >= 3 ? 2 : 1;

  box.innerHTML = `<div class="stage-card" style="min-height:420px">
    <div class="stage-tag-row">
      <div class="row">
        <span class="timer-pill" id="arcadeClock">${gameState.timeLeft}s</span>
        <span class="sticker-pill is-butter">${ic('bao', 16)} ${gameState.score} điểm</span>
        <span class="combo-badge${gameState.combo >= 3 ? ' is-hot' : ''}">${ic('flame', 15)} x${mult} (Chuỗi ${gameState.combo})</span>
      </div>
      ${btn('Dừng', 'stopArcadeTimer();renderPlaygroundPage()', 'btn-soft btn-sm')}
    </div>

    <div class="match-grid">
      <div class="match-column">
        ${gameState.left.map(w => {
          const m = gameState.matched.has(w[3]);
          const sel = gameState.selLeft === w[3];
          return `<button type="button" class="match-tile is-zh${m ? ' is-matched' : ''}${sel ? ' is-selected' : ''}" onclick="tapArcadeMatch('L', ${w[3]})">${esc(w[0])}</button>`;
        }).join('')}
      </div>
      <div class="match-column">
        ${gameState.right.map(w => {
          const m = gameState.matched.has(w[3]);
          return `<button type="button" id="ar-${w[3]}" class="match-tile${m ? ' is-matched' : ''}" onclick="tapArcadeMatch('R', ${w[3]})">${esc(w[2])}</button>`;
        }).join('')}
      </div>
    </div>

    <div class="stage-action-footer">
      <span class="muted">Đã dọn sạch ${gameState.clearedBoards} xửng bánh bao · Ghép liên tiếp để kích hoạt điểm x2, x3!</span>
    </div>
  </div>`;
}

function tapArcadeMatch(side, id) {
  if (!gameState || gameState.mode !== 'arcade' || gameState.matched.has(id)) return;
  if (side === 'L') {
    gameState.selLeft = id;
    playSfx('pop');
    drawBaoziArcade();
    return;
  }
  if (!gameState.selLeft) return;
  if (gameState.selLeft === id) {
    gameState.matched.add(id);
    gameState.selLeft = null;
    gameState.combo++;
    gameState.maxCombo = Math.max(gameState.maxCombo, gameState.combo);
    const mult = gameState.combo >= 6 ? 3 : gameState.combo >= 3 ? 2 : 1;
    gameState.score += 10 * mult;
    playSfx(mult > 1 ? 'combo' : 'ok');
    if (gameState.matched.size === gameState.pairs.length) {
      gameState.clearedBoards++;
      gameState.score += 20;
      nextArcadeBoard();
    }
    drawBaoziArcade();
  } else {
    gameState.combo = 0;
    playSfx('err');
    const el = $('ar-' + id);
    if (el) {
      el.classList.add('is-wrong');
      setTimeout(() => el.classList.remove('is-wrong'), 340);
    }
  }
}

function finishBaoziArcade() {
  playSfx('win');
  const st = getStats();
  const isNewRecord = gameState.score > (st.bestArcade || 0);
  if (isNewRecord) st.bestArcade = gameState.score;
  const earnedXp = Math.max(10, Math.round(gameState.score / 5));
  st.xp = (st.xp || 0) + earnedXp;
  saveStats(st);

  const box = $('arcadeStage');
  if (!box) return;
  box.innerHTML = `<div class="stage-card celebration-card anim-pop" style="min-height:380px">
    <span class="sticker-pill ${isNewRecord ? 'is-coral' : 'is-butter'}">${isNewRecord ? '🏆 KỶ LỤC MỚI!' : 'Hết giờ 60 giây!'}</span>
    ${baoDuo('party', 200)}
    <h2 style="font-size:2rem">${gameState.score} điểm!</h2>
    <div class="stat-trio">
      <div class="stat-box"><span class="small-cap">Xửng hoàn thành</span><strong>${gameState.clearedBoards}</strong></div>
      <div class="stat-box"><span class="small-cap">Chuỗi đỉnh nhất</span><strong>x${gameState.maxCombo}</strong></div>
      <div class="stat-box" style="background:var(--butter)"><span class="small-cap">Thưởng XP</span><strong>+${earnedXp}</strong></div>
    </div>
    <div class="row">${btn('Chơi lại phá kỷ lục!', 'launchBaoziArcade()', 'btn-coral btn-lg')}${btn('Đổi trò khác', 'renderPlaygroundPage()', 'btn-soft')}</div>
  </div>`;
}

/* ==========================================================================
   GAME 3: TONE ROLLERCOASTER LAB
   ========================================================================== */
function launchToneLab() {
  stopArcadeTimer();
  playSfx('pop');
  const pool = getLearnedPool().filter(w => detectTone(w[1].split(/\s+/)[0]) <= 4);
  gameState = { mode: 'tone', pool: shuffle(pool), idx: 0, streak: 0, answered: false };
  drawToneLab();
  $('arcadeStage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function drawToneLab() {
  const box = $('arcadeStage');
  if (!box || !gameState) return;
  const w = gameState.pool[gameState.idx % gameState.pool.length];
  const syl = w[1].split(/\s+/)[0];
  const correctTone = detectTone(syl);
  gameState.correctTone = correctTone;
  gameState.word = w;
  gameState.answered = false;

  box.innerHTML = `<div class="stage-card anim-stage" style="min-height:420px">
    <div class="stage-tag-row">
      <span class="sticker-pill is-sky">${ic('sound', 16)} Tàu Lượn Thanh Điệu</span>
      <span class="combo-badge${gameState.streak >= 3 ? ' is-hot' : ''}">${ic('flame', 15)} Chuỗi ${gameState.streak}</span>
    </div>
    <div class="discover-center">
      <div class="discover-hanzi-row">
        <span class="discover-hanzi" style="font-size:3.8rem">${esc(w[0])}</span>
        ${sound(w[0], true)}
      </div>
      <div class="sticker-pill is-butter">Đoán thanh điệu của âm <b>${esc(stripToneMarks(syl))}</b> (${esc(w[2])})</div>
    </div>
    <div class="tone-grid">
      ${[1, 2, 3, 4].map(t => `<button type="button" class="tone-card-btn t-opt-${t}" data-t="${t}" onclick="gradeToneLab(${t}, this)">
        ${toneCurveSvg(t, 82)}
        <strong>${TONE_META[t].name}</strong>
        <small class="muted">${TONE_META[t].desc}</small>
      </button>`).join('')}
    </div>
    <div id="labFeedback"></div>
    <div class="stage-action-footer">
      <span class="muted">Bấm loa nghe lại thoải mái nhé!</span>
      <span id="labNext"></span>
    </div>
  </div>`;
  setTimeout(() => speak(w[0]), 180);
}

function gradeToneLab(t, el) {
  if (!gameState || gameState.answered) return;
  gameState.answered = true;
  const ok = t === gameState.correctTone;
  if (ok) {
    gameState.streak++;
    awardXp(10);
    playSfx(gameState.streak >= 3 ? 'combo' : 'ok');
  } else {
    gameState.streak = 0;
    playSfx('err');
  }
  document.querySelectorAll('#arcadeStage .tone-card-btn').forEach(b => {
    b.disabled = true;
    if (+b.dataset.t === gameState.correctTone) b.classList.add('is-correct');
    else if (b === el) b.classList.add('is-wrong');
  });
  $('labFeedback').innerHTML = `<div class="stage-feedback-bar ${ok ? 'is-ok' : 'is-err'}">
    <div class="row">${baoAvatar(ok ? 'bao' : 'tra', 44)}<div>
      <strong>${ok ? 'Chuẩn đét! ' + TONE_META[gameState.correctTone].name : 'Đáp án đúng: ' + TONE_META[gameState.correctTone].name}</strong>
      <div class="pinyin">${esc(gameState.word[0])} · ${colorPinyin(gameState.word[1])}</div>
    </div></div>
  </div>`;
  $('labNext').innerHTML = btn('Câu tiếp theo ' + ic('next', 16), 'gameState.idx++;drawToneLab()', 'btn-coral');
}

/* ==========================================================================
   GAME 4: HANZI LEGO SANDBOX
   ========================================================================== */
function launchLegoLab() {
  stopArcadeTimer();
  playSfx('pop');
  const candidates = [];
  for (const w of shuffle(getLearnedPool())) {
    for (const c of [...w[0]]) {
      const info = HAN[c];
      if (!info) continue;
      const pieces = [...info[2]].filter(x => !/[⿰-⿿？]/.test(x));
      if (pieces.length === 2 && pieces[0] !== pieces[1] && !candidates.some(x => x.char === c)) {
        candidates.push({ word: w, char: c, pieces, pinyin: info[1] });
        break;
      }
    }
    if (candidates.length >= 20) break;
  }
  gameState = { mode: 'lego', list: candidates, idx: 0, streak: 0 };
  prepLegoLabCard();
  $('arcadeStage')?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function prepLegoLabCard() {
  const cur = gameState.list[gameState.idx % gameState.list.length];
  const distractors = ['口', '木', '氵', '亻', '女', '日', '月', '心', '火', '艹', '讠', '手']
    .filter(x => !cur.pieces.includes(x));
  gameState.cur = cur;
  gameState.slots = [null, null];
  gameState.bank = shuffle([...cur.pieces, ...shuffle(distractors).slice(0, 3)]);
  gameState.solved = false;
  gameState.feedback = '';
  drawLegoLab();
}

function drawLegoLab() {
  const box = $('arcadeStage');
  if (!box || !gameState) return;
  const cur = gameState.cur;
  box.innerHTML = `<div class="stage-card anim-stage" style="min-height:420px">
    <div class="stage-tag-row">
      <span class="sticker-pill is-plum">${ic('lego', 16)} Xưởng Hanzi Lego</span>
      <span class="combo-badge${gameState.streak >= 2 ? ' is-hot' : ''}">${ic('flame', 15)} Chuỗi ${gameState.streak}</span>
    </div>
    <div class="discover-center">
      <p class="muted">Lắp 2 mảnh bộ thủ tạo thành chữ có nghĩa <b>${esc(cur.word[2])}</b> (${colorPinyin(cur.pinyin)})</p>
      <div class="lego-blueprint">
        ${[0, 1].map(i => `<div class="lego-slot${gameState.slots[i] ? ' is-filled' : ''}" onclick="if(!gameState.solved){gameState.slots[${i}]=null;drawLegoLab()}">${gameState.slots[i] || '?'}</div>`).join('<span style="font-size:1.7rem;font-weight:900">+</span>')}
        <span style="font-size:1.7rem;font-weight:900">=</span>
        <div class="lego-result-box">${gameState.solved ? esc(cur.char) : '?'}</div>
      </div>
    </div>
    <div class="lego-bank">
      ${gameState.bank.map(pc => `<button type="button" class="lego-block-btn${gameState.slots.includes(pc) ? ' is-used' : ''}" onclick="tapLegoLab('${pc}')"><span class="zh">${pc}</span><small>${esc(describe(pc, cur.char)[1].split('·')[0].trim())}</small></button>`).join('')}
    </div>
    <div>${gameState.feedback}</div>
    <div class="stage-action-footer">
      <span class="muted">Bấm vào 2 khối Lego để ghép!</span>
      ${gameState.solved ? btn('Chữ tiếp theo ' + ic('next', 16), 'gameState.idx++;prepLegoLabCard()', 'btn-mint') : btn('Đổi chữ khác', 'gameState.idx++;prepLegoLabCard()', 'btn-soft btn-sm')}
    </div>
  </div>`;
}

function tapLegoLab(pc) {
  if (!gameState || gameState.solved) return;
  const idx = gameState.slots.indexOf(null);
  if (idx === -1) return;
  playSfx('pop');
  gameState.slots[idx] = pc;
  if (gameState.slots[0] && gameState.slots[1]) {
    const ok = gameState.cur.pieces.every(p => gameState.slots.includes(p));
    if (ok) {
      gameState.solved = true;
      gameState.streak++;
      awardXp(15);
      playSfx('combo');
      speak(gameState.cur.char);
      gameState.feedback = `<div class="stage-feedback-bar is-ok"><div class="row">${baoAvatar('bao', 44)}<div><strong>Đỉnh quá! ${gameState.cur.pieces.join(' + ')} = ${gameState.cur.char} (+15 XP)</strong></div></div></div>`;
    } else {
      gameState.streak = 0;
      playSfx('err');
      gameState.feedback = `<div class="stage-feedback-bar is-err"><div class="row">${baoAvatar('tra', 44)}<div><strong>Chưa khớp rồi!</strong> Gợi ý mảnh đầu là <b class="zh">${gameState.cur.pieces[0]}</b>.</div></div></div>`;
      setTimeout(() => {
        if (gameState && !gameState.solved) { gameState.slots = [null, null]; drawLegoLab(); }
      }, 600);
    }
  }
  drawLegoLab();
}
